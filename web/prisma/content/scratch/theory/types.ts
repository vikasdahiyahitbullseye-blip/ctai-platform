// "Theory" of a Scratch Lab chapter: the concept explained in more depth, then how to build it in the Scratch 3 editor
// of the Scratch Lab, step by step. Block scripts use the scratchblocks text syntax (drawn as real blocks) and are
// checked against Scratch 3 in src/lib/__tests__/scratchCourse.test.ts.
export type ScratchTheory = {
  /** Understand the idea: short sections, each with paragraphs (markdown **bold** / *italic*) and an optional script. */
  ideas: { h: string; body: string[]; blocks?: string; caption?: string }[];
  /** How to do it in Scratch, in order. A step may show the blocks built so far. */
  steps: { text: string; blocks?: string }[];
  /** Blocks used in the chapter, as they look in the palette, with what each one does. */
  palette: { block: string; use: string }[];
  /** Common mistakes: [what goes wrong, how to fix it]. */
  mistakes: [string, string][];
};
