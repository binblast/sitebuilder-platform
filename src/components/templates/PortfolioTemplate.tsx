type Props = { content: Record<string, string> };

export function PortfolioTemplate({ content }: Props) {
  const get = (k: string) => content[k] ?? "";

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="mx-auto max-w-3xl px-6 py-16">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">{get("name")}</h1>
          <p className="mt-2 text-slate-600">{get("tagline")}</p>
          <p className="mt-6 text-slate-600">{get("bio")}</p>
        </header>

        <section className="mt-16 space-y-12">
          <article className="rounded-xl border border-slate-100 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              {get("project1Title")}
            </h2>
            <p className="mt-2 text-slate-600">{get("project1Desc")}</p>
            <a
              href={get("project1Link") || "#"}
              className="mt-4 inline-block text-sky-600 hover:underline"
            >
              View project →
            </a>
          </article>
          <article className="rounded-xl border border-slate-100 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              {get("project2Title")}
            </h2>
            <p className="mt-2 text-slate-600">{get("project2Desc")}</p>
            <a
              href={get("project2Link") || "#"}
              className="mt-4 inline-block text-sky-600 hover:underline"
            >
              View project →
            </a>
          </article>
        </section>

        <footer className="mt-20 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">
          <p>
            Contact:{" "}
            <a href={`mailto:${get("contactEmail")}`} className="text-sky-600 hover:underline">
              {get("contactEmail")}
            </a>
          </p>
          <p className="mt-2">{get("footerText")}</p>
        </footer>
      </main>
    </div>
  );
}
