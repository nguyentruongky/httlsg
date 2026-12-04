import { randomInt } from "node:crypto";
import { ELECTION_OTP_ALPHABET, ELECTION_OTP_LENGTH } from "@org/core";
import { DEVELOPMENT_ELECTION_PIN } from "./development-pin";

export function generateElectionOtp(): string {
  let code: string;
  do {
    code = Array.from(
      { length: ELECTION_OTP_LENGTH },
      () => ELECTION_OTP_ALPHABET[randomInt(ELECTION_OTP_ALPHABET.length)],
    ).join("");
  } while (code === DEVELOPMENT_ELECTION_PIN);
  return code;
}
