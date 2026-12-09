// Python Lab: comparing a program's output with the expected output, code checks, and friendly error messages.
// Pure functions, used by the browser (after running a program) and by the tests.

export type PyError = { type: string; msg: string; line: number | null };
export type PyTest = { input?: string[]; output: string };
/** A code check: a regular expression the program must match, and what to tell the student when it does not. */
export type PyMustUse = [pattern: string, message: string];

/** Output as lines to compare: spaces at the end of a line and blank lines do not count (spaces at the start do,
 *  for pictures made of characters). */
export function normalise(out: string): string[] {
  return out.replace(/\r\n?/g, "\n").split("\n").map((l) => l.replace(/[ \t]+$/, "")).filter((l) => l !== "");
}

export const sameOutput = (expected: string, got: string) => {
  const a = normalise(expected), b = normalise(got);
  return a.length === b.length && a.every((l, i) => l === b[i]);
};

/** The first line that differs (1-based), for the feedback; null when the outputs match. */
export function firstDifference(expected: string, got: string): { line: number; expected: string; got: string } | null {
  const a = normalise(expected), b = normalise(got);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] !== b[i]) return { line: i + 1, expected: a[i] ?? "(nothing more)", got: b[i] ?? "(nothing more)" };
  }
  return null;
}

/** Comments and the text inside strings are removed before code checks, so `# for` does not count as a loop. */
export function codeOnly(code: string): string {
  return code
    .replace(/("""|''')[\s\S]*?\1/g, '""')
    .replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, '""')
    .replace(/#.*$/gm, "");
}

/** Code checks that fail: their messages. */
export function failedChecks(code: string, mustUse: PyMustUse[] = []): string[] {
  const c = codeOnly(code);
  return mustUse.filter(([re]) => !new RegExp(re, "m").test(c)).map(([, msg]) => msg);
}

const HINTS: Record<string, string> = {
  SyntaxError: "Python could not read this line. Look for a missing bracket ( ), a missing quote mark \" or a missing colon : at the end of if, elif, else, for, while or def.",
  IndentationError: "The spaces at the start of a line are not right. Lines inside if, for, while or def move in by 4 spaces; other lines start at the edge.",
  TabError: "Some lines use Tab and some use spaces. Use 4 spaces for each step in.",
  NameError: "Python does not know this name. Check the spelling (capital letters matter), give the variable a value before you use it, and put words to print inside quote marks.",
  TypeError: "Two kinds of value were mixed. input() gives text: use int( ) or float( ) to turn it into a number, and str( ) to join a number to text.",
  ValueError: "A value could not be changed. For example, int(\"ten\") does not work: int( ) needs digits like \"10\".",
  ZeroDivisionError: "The program divided by zero, which is not possible. Check the number after / or // or %.",
  IndexError: "The position is outside the list or string. The first position is 0 and the last is len( ) − 1.",
  KeyError: "This key is not in the dictionary.",
  AttributeError: "This kind of value does not have that method. Check the spelling and the kind of value.",
  EOFError: "The program asked for more input than you gave. Type one line in the Input box for each input( ).",
  RecursionError: "A function kept calling itself without stopping.",
  TooMuchOutput: "The program printed too much. Is there a loop that never stops?",
  Timeout: "The program ran for too long and was stopped. Is there a while loop whose condition never becomes False?",
};

export function friendlyError(e: PyError): { title: string; hint: string } {
  const where = e.line ? ` on line ${e.line}` : "";
  const name = e.type === "Timeout" ? "Too slow" : e.type === "TooMuchOutput" ? "Too much output" : e.type;
  return { title: `${name}${where}${e.msg && e.type !== "Timeout" ? `: ${e.msg}` : ""}`, hint: HINTS[e.type] ?? "Read the message, look at that line, and try again." };
}
