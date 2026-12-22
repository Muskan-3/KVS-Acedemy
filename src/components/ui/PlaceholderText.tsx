import { isPlaceholder } from "@/config/site";

/** Shows a site value; bracketed placeholder values get a dashed "to be filled in" style. */
export function PlaceholderText({ value }: { value: string }) {
  if (!isPlaceholder(value)) return <>{value}</>;
  return (
    <span
      title="Placeholder: replace with the real detail"
      className="box-decoration-clone rounded border border-dashed border-saffron-400/70 bg-saffron-500/10 px-1.5 py-0.5 text-saffron-300"
    >
      {value.slice(1, -1)}
    </span>
  );
}
