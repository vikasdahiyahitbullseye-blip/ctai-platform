// The CBSE-kind engines: each copies a kind of question the CBSE handbook asks in particular chapters (its `at` list).
import { cbseSeries } from "./series";
import { DIGIT_KINDS } from "./digits";
import { LOGIC_KINDS } from "./logic";
import { MEASURE_KINDS } from "./measure";
import { MATHS_KINDS } from "./maths";
import { SHAPE_KINDS } from "./shapes";
import { AI_KINDS } from "./ai";
import { EXTRA_KINDS } from "./extra";

export const KIND_ENGINES = [cbseSeries, ...DIGIT_KINDS, ...LOGIC_KINDS, ...MEASURE_KINDS, ...MATHS_KINDS, ...SHAPE_KINDS, ...EXTRA_KINDS, ...AI_KINDS];
