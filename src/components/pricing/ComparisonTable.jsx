import { Check, Minus } from "lucide-react";
import { comparison } from "@/content/pricing";

function Cell({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <Check className="h-4 w-4 text-brand-orangeText" strokeWidth={2.5} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-brand-grey/50">
        <Minus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className="text-[13.5px] text-brand-ink/85">{value}</span>;
}

export default function ComparisonTable() {
  return (
    <div className="relative w-full max-w-full overflow-x-auto overscroll-x-contain">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-brand-ink/15">
            <th scope="col" className="w-[38%] py-4 pr-4 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-grey">
              Capability
            </th>
            {comparison.columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-3 py-4 text-center font-heading text-[13.5px] font-bold text-brand-ink"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.rows.map((row) => (
            <tr key={row.label} className="border-b border-brand-line">
              <th scope="row" className="py-3.5 pr-4 text-[13.5px] font-normal text-brand-ink/85">
                {row.label}
              </th>
              {row.values.map((value, valueIndex) => (
                <td key={`${row.label}-${valueIndex}`} className="px-3 py-3.5 text-center">
                  <Cell value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}