type Props = { content: Record<string, string> };

export function LandingTemplate({ content }: Props) {
  const get = (k: string) => content[k] ?? "";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans">
      <main className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {get("heroHeadline")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          {get("heroSubheadline")}
        </p>
        <a
          href={get("ctaLink") || "#"}
          className="mt-8 inline-block rounded-lg bg-sky-600 px-8 py-3 font-medium text-white hover:bg-sky-700"
        >
          {get("ctaText")}
        </a>

        <section className="mt-24 grid gap-12 sm:grid-cols-3 text-left">
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900">{get("feature1Title")}</h3>
            <p className="mt-2 text-slate-600">{get("feature1Desc")}</p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900">{get("feature2Title")}</h3>
            <p className="mt-2 text-slate-600">{get("feature2Desc")}</p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900">{get("feature3Title")}</h3>
            <p className="mt-2 text-slate-600">{get("feature3Desc")}</p>
          </div>
        </section>

        <footer className="mt-24 border-t border-slate-200 pt-8 text-sm text-slate-500">
          {get("footerText")}
        </footer>
      </main>
    </div>
  );
}
