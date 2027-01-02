import type { KitDrawing } from "@/components/decor/KitIllustration";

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
export const whatToBring: Array<{ drawing: KitDrawing; title: string; text: string }> = [
  { drawing: "clothes", title: "Sports clothes", text: "Comfortable and easy to move in." },
  { drawing: "bottle", title: "Water bottle", text: "Bring it full." },
  { drawing: "towel", title: "Small towel", text: "To wipe off sweat." },
  { drawing: "nails", title: "Trimmed nails, no jewellery", text: "Needed for safe play." },
];
