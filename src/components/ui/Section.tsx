import type { ReactNode } from "react";

/** Shared vertical rhythm and max width for every page section. */
export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`px-5 sm:px-8 ${className}`}>
      <div className="mx-auto w-full max-w-6xl py-16 sm:py-24">{children}</div>
    </section>
  );
}

export function SectionHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-balance sm:text-[2.75rem]">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-lg leading-relaxed text-ink-2 text-pretty">{intro}</p>
      )}
    </div>
  );
}
