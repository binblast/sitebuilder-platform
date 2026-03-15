type Props = { content: Record<string, string> };

export function BlogTemplate({ content }: Props) {
  const get = (k: string) => content[k] ?? "";

  return (
    <div className="min-h-screen bg-white font-sans">
      <main className="mx-auto max-w-2xl px-6 py-16">
        <header className="border-b border-slate-200 pb-8">
          <h1 className="text-3xl font-bold text-slate-900">{get("siteName")}</h1>
          <p className="mt-2 text-slate-600">{get("tagline")}</p>
        </header>

        <section className="mt-12 space-y-12">
          <article>
            <h2 className="text-xl font-semibold text-slate-900">
              {get("post1Title")}
            </h2>
            <p className="mt-2 text-slate-600">{get("post1Excerpt")}</p>
            <a
              href={get("post1Link") || "#"}
              className="mt-2 inline-block text-sky-600 hover:underline"
            >
              Read more →
            </a>
          </article>
          <article>
            <h2 className="text-xl font-semibold text-slate-900">
              {get("post2Title")}
            </h2>
            <p className="mt-2 text-slate-600">{get("post2Excerpt")}</p>
            <a
              href={get("post2Link") || "#"}
              className="mt-2 inline-block text-sky-600 hover:underline"
            >
              Read more →
            </a>
          </article>
        </section>

        <footer className="mt-20 border-t border-slate-200 pt-8 text-sm text-slate-500">
          {get("footerText")}
        </footer>
      </main>
    </div>
  );
}
