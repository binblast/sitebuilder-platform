import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <span className="text-xl font-bold tracking-tight text-slate-900">SITEFORGE</span>
          <nav className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Make any website template yours with ease.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Explore customizable website templates. Pick one, add your content, connect your domain—hosting included.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/signup"
            className="rounded-xl bg-slate-900 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-slate-800"
          >
            Get started
          </Link>
          <Link
            href="/login"
            className="rounded-xl border-2 border-slate-300 bg-white px-8 py-4 text-lg font-semibold text-slate-800 hover:bg-slate-50"
          >
            Log in
          </Link>
        </div>

        <section className="mt-24 grid gap-12 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="font-semibold text-slate-900">Quick & easy</h3>
            <p className="mt-2 text-slate-600">
              Choose a template, edit your content with simple forms. No code required.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="font-semibold text-slate-900">Your domain</h3>
            <p className="mt-2 text-slate-600">
              Connect your custom domain. We handle SSL and DNS.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="font-semibold text-slate-900">Hosting included</h3>
            <p className="mt-2 text-slate-600">
              Pay monthly. We host everything so you can focus on your business.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
