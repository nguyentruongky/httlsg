import type { PublicElectionSession } from "@org/core";
import {
  isRetryablePublicError,
  PublicElectionError,
  publicElectionRequest,
  publicRetryDelay,
  waitForPublicRetry,
} from "./api";

export function publicChallengeIsFresh(session: PublicElectionSession) {
  return Date.parse(session.challenge.expiresAt) > Date.now() + 5000;
}

/** A lost location response must refresh its rotated nonce before retrying. */
export async function verifyPublicElectionLocation(
  session: PublicElectionSession,
  signal?: AbortSignal,
  locationOverrideSecret?: string,
) {
  let current = session;
  const deadline = Date.now() + 30000;
  let challengeRefreshes = 0;
  for (let attempt = 0; ; attempt++) {
    if (attempt || !publicChallengeIsFresh(current))
      current = await publicElectionRequest<PublicElectionSession>(
        current.id,
        undefined,
        signal,
      );
    if (signal?.aborted)
      throw new DOMException("Đã hủy yêu cầu.", "AbortError");
    try {
      const verified = await publicElectionRequest<PublicElectionSession>(
        `${current.id}/location`,
        { nonce: current.challenge.nonce, locationOverrideSecret },
        signal,
      );
      return { session: verified };
    } catch (error) {
      if (signal?.aborted || attempt >= 7) throw error;
      if (
        error instanceof PublicElectionError &&
        error.code === "LOCATION_CHALLENGE_EXPIRED" &&
        challengeRefreshes++ < 1
      )
        continue;
      // Secret submissions have a separate small quota; retry them explicitly.
      if (locationOverrideSecret !== undefined) throw error;
      if (!isRetryablePublicError(error)) throw error;
      const delay = publicRetryDelay(error, attempt);
      if (Date.now() + delay >= deadline) throw error;
      await waitForPublicRetry(delay, signal);
    }
  }
}
