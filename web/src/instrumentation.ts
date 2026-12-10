// Runs once when a server starts: refuse to run in production with a missing or weak SESSION_SECRET.
import { checkSessionSecret } from "./lib/secret";

export function register() {
  checkSessionSecret();
}
