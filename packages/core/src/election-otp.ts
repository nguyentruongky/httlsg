import { z } from "zod";

export const ELECTION_OTP_LENGTH = 8;
export const ELECTION_OTP_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const ELECTION_OTP_PATTERN = new RegExp(
  `^[A-Z]{${ELECTION_OTP_LENGTH}}$`,
);
export const ElectionOtpSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(ELECTION_OTP_PATTERN, "Nhập đủ 8 chữ cái OTP (A–Z).");

/** Format editable input; server boundaries still validate the complete value. */
export function formatElectionOtpInput(value: string): string {
  return value
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .slice(0, ELECTION_OTP_LENGTH);
}
