import { Star } from "lucide-react";
import { GithubCalendar } from "@/components/ui/github-calendar";

export default function GithubActivity({ contributions }) {
  if (!contributions?.contributions?.length) return null;
  return (
    <section id="activity" className="relative py-16 px-6 md:py-24 bg-black overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <p className="text-[10px] uppercase tracking-widest font-bold text-white/60 font-headline">
              GitHub Activity
            </p>
          </div>
          <h2 className="text-3xl md:text-5xl font-headline font-black text-white tracking-tighter">
            Shipping <span className="text-primary italic">consistently</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Public and private repository activity over the last year, including an
            agent-assisted workflow that produced 600+ pull requests in about six weeks.
          </p>
        </div>
        <div className="flex justify-center">
          <GithubCalendar variant="minimal" username="atik65" data={contributions} />
        </div>
      </div>
    </section>
  );
}
