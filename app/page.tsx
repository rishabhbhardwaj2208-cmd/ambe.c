import { ArrowRight, BookOpen } from "lucide-react";
import { Button, GlassCard, MotionReveal, StatisticCard } from "@/components/ui";

export default function FoundationPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-surface py-20 sm:py-28" aria-labelledby="foundation-title">
        <div aria-hidden="true" className="absolute -right-28 -top-40 size-96 rounded-full bg-primary-light/55 blur-3xl" />
        <div className="container-site relative">
          <MotionReveal className="max-w-4xl">
            <div className="mb-8 flex size-12 items-center justify-center rounded-2xl bg-primary text-white shadow-soft">
              <BookOpen aria-hidden="true" className="size-5" />
            </div>
            <p className="text-caption font-semibold uppercase tracking-[0.16em] text-primary">Ambeshwari.com · Design foundation</p>
            <h1 id="foundation-title" className="mt-5 text-h1 text-ink">Calm, rigorous learning deserves thoughtful design.</h1>
            <p className="mt-7 max-w-2xl text-body-lg text-ink-muted">A production-ready visual language built around clarity, experience, and trust.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="large">Schedule a Free Demo Class <ArrowRight aria-hidden="true" className="size-4" /></Button>
              <Button size="large" variant="secondary">Secondary action</Button>
              <Button size="large" variant="ghost">Ghost action</Button>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="section-space" aria-labelledby="system-title">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-caption font-semibold uppercase text-primary">System preview</p>
            <h2 id="system-title" className="mt-4 text-h2">Quiet confidence, at every scale.</h2>
            <p className="mt-5 text-body-lg text-ink-muted">Typography, spacing, elevation, interaction, and reusable surfaces are all governed by shared tokens.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <StatisticCard value="15+" label="Years of teaching experience" />
            <StatisticCard value="5" label="Countries represented" />
            <GlassCard className="bg-white/65 sm:col-span-2 lg:col-span-1">
              <p className="text-caption font-semibold uppercase text-primary">Glass surface</p>
              <h3 className="mt-4 text-h3">Soft, never futuristic.</h3>
              <p className="mt-3 text-body text-ink-muted">Translucency is reserved for moments that benefit from visual layering.</p>
            </GlassCard>
          </div>
          <div className="mt-16 border-t border-line pt-12">
            <p className="text-caption font-semibold uppercase text-primary">Typography scale</p>
            <div className="mt-7 space-y-5">
              <p className="text-display">Display</p>
              <p className="text-h1">Heading one</p>
              <p className="text-h2">Heading two</p>
              <p className="text-h3">Heading three</p>
              <p className="max-w-2xl text-body-lg text-ink-muted">Body large supports important introductory copy with a relaxed reading rhythm.</p>
              <p className="max-w-2xl font-secondary text-body text-ink-muted">Inter is available as the secondary typeface for utility-dense supporting text.</p>
              <p className="text-caption uppercase text-ink-muted">Caption · Supporting details</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
