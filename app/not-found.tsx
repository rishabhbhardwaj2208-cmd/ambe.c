import Link from "next/link";
import { ArrowLeft, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative min-h-[85vh] flex items-center justify-center bg-white px-6 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[30rem] rounded-full bg-primary-light/30 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-md text-center">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-primary-light/50 text-primary shadow-soft">
          <HelpCircle className="size-8" />
        </div>

        <h1 className="font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Page Not Found
        </h1>

        <p className="mt-4 font-secondary text-sm sm:text-base text-ink-muted leading-relaxed">
          The page you are looking for doesn&apos;t exist or has been moved. Feel free to return to the homepage to explore courses or book a class.
        </p>

        <div className="mt-8 flex justify-center">
          <Link href="/">
            <Button size="large" className="flex items-center gap-2">
              <ArrowLeft className="size-4" />
              <span>Back to Home</span>
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
