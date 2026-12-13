import { Accordion } from "@/components/ui/Accordion";
import type { ProgramContent } from "@/content/programs";
import { CoursePage } from "./CoursePage";
import { CurrentCurriculum } from "./CurrentCurriculum";
import { Timeline } from "./Timeline";

function Statements({ code, items }: { code: string; items: string[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {items.map((item, index) => (
        <li key={item} className="rounded-tile border border-line bg-surface-2 p-6 transition-colors hover:border-line-glass-hover">
          <p className="mb-3 font-heading text-[1.6rem] font-light leading-none">
            {code}
            {index + 1}
          </p>
          <p className="text-fg-2">{item}</p>
        </li>
      ))}
    </ol>
  );
}

export function ProgramPage({ title, content }: { title: string; content: ProgramContent }) {
  return (
    <CoursePage title={title}>
      <div className="space-y-24">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="space-y-5">
            {content.profile.map((paragraph) => (
              <p key={paragraph} className="max-w-[68ch] text-lead text-fg-2">{paragraph}</p>
            ))}
          </div>
          <CurrentCurriculum program={content.program} />
        </div>

        <Timeline title="History of the Program" entries={content.history} />

        <div className="space-y-4">
          <Accordion title="Program Educational Objectives" meta={`${content.objectives.length} objectives (PEOs)`}>
            <Statements code="PEO" items={content.objectives} />
          </Accordion>
          <Accordion title="Program Specific Outcomes" meta={`${content.outcomes.length} outcomes (PSOs)`}>
            <p className="mb-5 text-small text-fg-muted">At the end of the program a student will be able to:</p>
            <Statements code="PSO" items={content.outcomes} />
          </Accordion>
          {content.hasMatrix && (
            <Accordion title="Mission–PEO Matrix">
              <p className="text-fg-muted">Content coming soon</p>
            </Accordion>
          )}
        </div>
      </div>
    </CoursePage>
  );
}
