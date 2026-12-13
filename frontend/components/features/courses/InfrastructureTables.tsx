import { Accordion } from "@/components/ui/Accordion";
import { LABS, SUMMARY, type Equipment } from "@/content/infrastructure";

const headClass = "py-3 pr-4 font-semibold";

function EquipmentTable({ name, items }: { name: string; items: Equipment[] }) {
  const hasSpec = items.some((item) => item.spec);
  return (
    <table className="w-full text-left text-small">
      <caption className="sr-only">{name} equipment</caption>
      <thead>
        <tr className="border-b border-line-strong font-heading text-caption uppercase tracking-[0.12em] text-fg-muted">
          <th scope="col" className={headClass}>Make / Model</th>
          {hasSpec && <th scope="col" className={`${headClass} max-md:hidden`}>Specification</th>}
          <th scope="col" className="py-3 text-right font-semibold">Qty</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={index} className="border-b border-line align-top last:border-b-0 hover:bg-surface-2">
            <th scope="row" className="py-3 pr-4 font-normal text-fg-1 md:w-[30%]">
              {item.model}
              {/* On phones the specification sits under the model. */}
              {item.spec && <span className="mt-1 block text-fg-muted md:hidden">{item.spec}</span>}
            </th>
            {hasSpec && <td className="py-3 pr-4 text-fg-3 max-md:hidden">{item.spec}</td>}
            <td className="py-3 text-right tabular-nums text-fg-1">{item.quantity ?? "–"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function InfrastructureTables() {
  return (
    <div className="space-y-16">
      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="mb-4 font-heading text-[1.6rem] font-light uppercase">Departmental Infrastructure</h2>
        <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {SUMMARY.map((row) => (
            <div key={row.item} className="flex flex-col gap-2 rounded-tile border border-line bg-surface-1 p-5 transition duration-300 ease-out-expo hover:-translate-y-1 hover:border-line-glass-hover">
              <dt className="font-heading text-caption font-semibold uppercase tracking-[0.12em] text-fg-muted">{row.item}</dt>
              <dd className="font-heading text-[2.2rem] font-light tabular-nums leading-none">{row.quantity}</dd>
              <dd className="text-small text-fg-3">{row.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="space-y-4">
        {LABS.map((lab) => (
          <Accordion
            key={lab.id}
            title={lab.name}
            meta={[lab.size && `Room size: ${lab.size}`, `${lab.items.length} entries`].filter(Boolean).join(" · ")}
          >
            <EquipmentTable name={lab.name} items={lab.items} />
          </Accordion>
        ))}
      </div>
    </div>
  );
}
