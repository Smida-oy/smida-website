import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-smida-blue flex items-center justify-center px-6">
      <div className="max-w-[480px] text-center">
        <p
          className="text-white/40 text-[13px] uppercase tracking-[0.12em] mb-5 font-eyebrow"
        >
          404
        </p>
        <h1
          className="text-[40px] sm:text-[48px] font-medium text-white leading-tight mb-6"
          style={{ letterSpacing: "-0.025em" }}
        >
          Page not found.
        </h1>
        <p className="text-[16px] text-white/60 mb-10">
          The page you&apos;re looking for doesn&apos;t exist on this site.
        </p>
        <Link
          href="/"
          className="inline-block text-white/80 hover:text-white text-[15px] underline underline-offset-4"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
