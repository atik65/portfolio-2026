import { ChevronRight, ChevronDown } from "lucide-react";

/** Simple, accessible step/state diagram rendered from data (no images to maintain). */
export default function FlowDiagram({ diagram }) {
  const { title, caption, steps, type } = diagram;
  return (
    <figure className="rounded-[32px] border border-white/10 bg-white/[0.03] p-6 md:p-10">
      <figcaption className="mb-8">
        <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">
          {type === "states" ? "State machine" : "Flow"}
        </p>
        <h3 className="font-headline font-black text-xl md:text-2xl text-white tracking-tight">
          {title}
        </h3>
        <p className="text-white/50 text-sm mt-2 max-w-2xl">{caption}</p>
      </figcaption>
      <ol className="flex flex-col md:flex-row md:flex-wrap items-stretch gap-3 md:gap-2">
        {steps.map((step, i) => (
          <li key={step.label} className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-2">
            <div className="rounded-2xl border border-primary/30 bg-primary/[0.07] px-4 py-3 min-w-[140px]">
              <p className="text-white font-semibold text-sm">{step.label}</p>
              {step.note && <p className="text-white/50 text-xs mt-0.5">{step.note}</p>}
            </div>
            {i < steps.length - 1 && (
              <>
                <ChevronRight className="hidden md:block w-4 h-4 text-primary/60 shrink-0" aria-hidden />
                <ChevronDown className="md:hidden w-4 h-4 text-primary/60 self-center" aria-hidden />
              </>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
