import {
  CHOL_HAMOED, REQUEST_DATES, SPECIFIC, STANDARD, STANDARD_TERMS, requestDateLabel, type PesachDelivery,
} from "@/lib/storefront/pesach-delivery";

export function PesachDeliveryOptions({ option, setOption }: {
  option: PesachDelivery;
  setOption: (value: PesachDelivery) => void;
}) {
  return (
    <fieldset className="mt-4 space-y-3 rounded-xl border border-ink/20 bg-white p-4 text-sm">
      <legend className="px-1 font-bold">Pesach delivery</legend>
      <p>{STANDARD_TERMS}</p>
      {([
        ["standard", `Standard · from 14 April · ₪${STANDARD}`],
        ["specific", `Request a specific date · +₪${SPECIFIC}`],
        ["chol-hamoed", `Chol Hamoed · ₪${CHOL_HAMOED} flat fee`],
      ] as const).map(([kind, label]) => (
        <label className="flex items-center gap-2 font-semibold" key={kind}>
          <input type="radio" name="pesach-delivery" checked={option.kind === kind}
            onChange={() => setOption(kind === "specific" ? { kind, date: "" } : { kind })} />
          {label}
        </label>
      ))}
      {option.kind === "specific" && (
        <label className="block">Requested date
          <select className="my-2 block w-full rounded-lg border p-2 text-base" value={option.date}
            onChange={e => setOption({ kind: "specific", date: e.target.value })}>
            <option value="">Choose a date</option>
            {REQUEST_DATES.map(date => <option key={date} value={date}>{requestDateLabel(date)}</option>)}
          </select>
          Subject to confirmation. The ₪100 surcharge applies even with free standard delivery.
        </label>
      )}
      {option.kind === "chol-hamoed" && <p>We’ll arrange the date with you. For a delivery before Pesach as well, place a separate order.</p>}
    </fieldset>
  );
}
