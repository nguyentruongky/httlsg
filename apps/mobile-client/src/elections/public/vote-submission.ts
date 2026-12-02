import type { PublicElectionSession } from "@org/core";
import {
  PublicElectionError,
  isRetryablePublicError,
  publicElectionRequest,
} from "./api";
import { publicVoteRequestId } from "./draft";
import { currentElectionLocation, positionInput } from "./location";
import { publicChallengeIsFresh } from "./location-verification";

/** Reuse one request ID, recover uncertain receipts, and never queue offline votes. */
export async function submitPublicElectionVote(
  session: PublicElectionSession,
  candidateIds: number[],
  signal: AbortSignal,
) {
  const requestId = publicVoteRequestId(session.id, candidateIds);
  let current = session;
  for (let attempt = 0; ; attempt++) {
    if (attempt || !publicChallengeIsFresh(current))
      current = await publicElectionRequest<PublicElectionSession>(
        session.id,
        undefined,
        signal,
      );
    if (current.receipt) return current;
    const position = await currentElectionLocation();
    if (signal.aborted) throw new DOMException("Đã hủy yêu cầu.", "AbortError");
    try {
      const response = await publicElectionRequest<PublicElectionSession>(
        `${session.id}/votes`,
        {
          requestId,
          candidateIds,
          location: positionInput(position, current.challenge.nonce),
        },
        signal,
      );
      if (response.id !== session.id || !response.receipt)
        throw new PublicElectionError(
          "Chưa nhận được xác nhận phiếu. Vui lòng thử lại.",
          503,
          "INVALID_RESPONSE",
        );
      return response;
    } catch (error) {
      if (signal.aborted) throw error;
      if (
        error instanceof PublicElectionError &&
        error.code === "LOCATION_CHALLENGE_EXPIRED" &&
        attempt < 1
      )
        continue;
      if (
        isRetryablePublicError(error) ||
        (error instanceof PublicElectionError &&
          [
            "ALREADY_VOTED",
            "DUPLICATE_REQUEST",
            "SESSION_CLOSED",
            "SESSION_CHECKING",
            "SESSION_CANCELLED",
          ].includes(error.code ?? ""))
      ) {
        const recovered = await publicElectionRequest<PublicElectionSession>(
          session.id,
          undefined,
          signal,
        ).catch(() => null);
        if (recovered?.receipt) return recovered;
      }
      throw error;
    }
  }
}
