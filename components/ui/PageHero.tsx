import type { ReactNode } from "react";
import FadeIn from "@/components/ui/FadeIn";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-hero-wash border-b border-stone-200/60 relative overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
      <div
        className="container-site relative pb-16 lg:pb-20 max-w-4xl text-center mx-auto"
        style={{ paddingTop: "calc(var(--navbar-height) + 4rem)" }}
      >
        <FadeIn>
          <p className="eyebrow justify-center">{eyebrow}</p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h1 className="font-display text-4xl md:text-[3.2rem] md:leading-[1.1] font-medium text-navy-950 tracking-tight text-balance">
            {title}
          </h1>
        </FadeIn>
        {subtitle && (
          <FadeIn delay={0.16}>
            <p className="text-lg text-ink-muted leading-relaxed mt-6 max-w-2xl mx-auto">
              {subtitle}
            </p>
          </FadeIn>
        )}
        {children && (
          <FadeIn delay={0.24}>
            <div className="mt-9 flex flex-wrap justify-center gap-4">{children}</div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
