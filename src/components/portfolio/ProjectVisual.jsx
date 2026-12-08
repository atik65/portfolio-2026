import Image from "next/image";

/**
 * Project cover. Uses the captured screenshot when one exists,
 * otherwise a branded gradient panel so cards never look empty.
 */
export default function ProjectVisual({ project, className = "", priority = false, sizes }) {
  if (project.cover) {
    return (
      <Image
        src={`/images/projects/${project.slug}/${project.cover}.webp`}
        alt={`${project.title} screenshot`}
        fill
        priority={priority}
        sizes={sizes || "(min-width: 768px) 50vw, 100vw"}
        className={`object-cover object-top ${className}`}
      />
    );
  }
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/25 via-black to-primary/5 text-center px-6 ${className}`}
      role="img"
      aria-label={`${project.title} cover`}
    >
      <span className="font-headline font-black text-white/90 text-2xl md:text-3xl tracking-tight">
        {project.title}
      </span>
      <span className="text-[11px] uppercase tracking-[0.2em] text-primary/80">
        {project.kind}
      </span>
    </div>
  );
}
