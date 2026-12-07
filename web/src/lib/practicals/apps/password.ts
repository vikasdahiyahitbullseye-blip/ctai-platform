// Make a strong password for a made-up student. Only the checks are reported, never stored anywhere.
export type PasswordConfig = { name: string; birthYear: string; pet: string; school: string };
export type PasswordState = {
  length: number; upper: boolean; lower: boolean; digit: boolean; symbol: boolean; personal: boolean;
  common: boolean; words: number; score: 0 | 1 | 2 | 3 | 4; saved: boolean; twoStep: boolean; hintSet: boolean; shared: boolean;
};
export const strong = (s: PasswordState) => s.score === 4;
