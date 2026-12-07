import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="text-[1rem] text-accent">404</p>
        <h1 className="mt-4 font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.92] tracking-[-0.025em] text-ink">
          Nothing here but rain.
        </h1>
        <p className="mt-6 max-w-[40ch] text-[1.0625rem] text-ink-soft">
          The page you asked for isn’t here. It may have moved, or the address has a typo.
        </p>
        <Link href="/" className="link-static mt-10 inline-block text-ink">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
