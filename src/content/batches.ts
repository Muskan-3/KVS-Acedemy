/**
 * Training batches. Values in [square brackets] are placeholders: replace them
 * with the real details. Add or remove entries as needed; the Batches page and
 * the batch list on the Register form both read from here.
 */
export type Batch = {
  id: string;
  name: string;
  ageGroup: string;
  days: string;
  time: string;
  fee: string;
};

export const batches: Batch[] = [
  {
    id: "batch-1",
    name: "[Batch 1]",
    ageGroup: "[Age group]",
    days: "[Training days]",
    time: "[Start time – end time]",
    fee: "[Monthly fee in ₹]",
  },
  {
    id: "batch-2",
    name: "[Batch 2]",
    ageGroup: "[Age group]",
    days: "[Training days]",
    time: "[Start time – end time]",
    fee: "[Monthly fee in ₹]",
  },
  {
    id: "batch-3",
    name: "[Batch 3]",
    ageGroup: "[Age group]",
    days: "[Training days]",
    time: "[Start time – end time]",
    fee: "[Monthly fee in ₹]",
  },
];

export const feeNotes = "[Fee details: admission fee, how and when fees are paid, any sibling discounts]";

/** General kit advice; not academy-specific facts. */
export const whatToBring = [
  "Comfortable sports clothes",
  "A full water bottle",
  "A small towel",
  "Short, trimmed nails and no jewellery (needed for safe play)",
];
