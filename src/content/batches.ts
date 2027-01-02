/**
 * Training batches. While this list is empty, the Batches page asks visitors to
 * call or WhatsApp, and the Register form leaves out the batch question. Add the
 * academy's real batches here and both appear by themselves. Example:
 *
 * { id: "batch-1", name: "…", ageGroup: "…", days: "…", time: "…", fee: "…" }
 */
export type Batch = {
  id: string;
  name: string;
  ageGroup: string;
  days: string;
  time: string;
  fee: string;
};

export const batches: Batch[] = [];

/** Admission fee, how fees are paid and so on. The fees section is hidden while this is empty. */
export const feeNotes: string = "";

/** General kit advice; not academy-specific facts. */
export const whatToBring = [
  "Comfortable sports clothes",
  "A full water bottle",
  "A small towel",
  "Short, trimmed nails and no jewellery (needed for safe play)",
];
