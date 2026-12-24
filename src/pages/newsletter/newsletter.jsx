import React from "react";
import { Link, useParams } from "react-router-dom";
import articles from "./articles.json";

const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });
const linkClass = "font-medium text-blue-700 underline underline-offset-4 dark:text-blue-300";

const getReadingTime = (article) => {
  const text = [
    article.title,
    article.summary,
    ...article.sections.flatMap(({ heading, paragraphs }) => [heading, ...paragraphs].filter(Boolean)),
  ].join(" ");
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(wordCount / 200));
};

const ArticleDate = ({ date }) => (
  <time dateTime={date} className="text-sm text-slate-600 dark:text-slate-400">
    {dateFormatter.format(new Date(date))}
  </time>
);

const ArticleMeta = ({ article }) => (
  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
    <ArticleDate date={article.date} />
    <span aria-hidden="true">·</span>
    <span>{getReadingTime(article)} min de lecture</span>
  </div>
);

const ArticleImage = ({ thumbnail, className, preview = false }) => (
  <img
    src={`${process.env.PUBLIC_URL}${thumbnail.src}`}
    alt={preview ? "" : thumbnail.alt}
    className={className}
    loading={preview ? "lazy" : "eager"}
  />
);

const NewsletterPage = () => {
  const { slug } = useParams();
  const article = slug && articles.find((entry) => entry.slug === slug);

  if (slug) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
        <Link to="/newsletter" className={linkClass}>Back to Newsletter</Link>
        {article ? (
          <article className="mt-8 space-y-8">
            <header className="space-y-3">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-5xl">{article.title}</h1>
              <ArticleMeta article={article} />
              <p className="text-lg text-slate-600 dark:text-slate-300">{article.summary}</p>
            </header>
            <ArticleImage thumbnail={article.thumbnail} className="max-h-[32rem] w-full rounded-2xl object-contain" />
            {article.sections.map(({ heading, paragraphs }, index) => (
              <div key={index} className="space-y-4">
                {heading && <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{heading}</h2>}
                {paragraphs.map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-300">{paragraph}</p>
                ))}
              </div>
            ))}
            <section aria-labelledby="article-sources" className="border-t border-slate-300 pt-6 dark:border-slate-700">
              <h2 id="article-sources" className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">Sources</h2>
              {article.sources.length ? (
                <ul className="list-disc space-y-2 pl-5">
                  {article.sources.map(({ label, url }) => (
                    <li key={url}><a href={url} className={linkClass}>{label}</a></li>
                  ))}
                </ul>
              ) : <p className="text-slate-600 dark:text-slate-300">No sources listed.</p>}
            </section>
          </article>
        ) : (
          <h1 className="mt-8 text-3xl font-bold text-slate-900 dark:text-white">Article not found</h1>
        )}
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8" aria-labelledby="newsletter-title">
      <header className="mb-8 space-y-3">
        <h1 id="newsletter-title" className="text-4xl font-bold bg-gradient-to-r from-blue-700 to-sky-600 dark:from-blue-300 dark:to-sky-400 bg-clip-text text-transparent sm:text-5xl">Newsletter</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">Articles on software development, projects, and what I learn along the way.</p>
      </header>
      {sortedArticles.length ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedArticles.map((entry) => (
            <li key={entry.slug}>
              <Link to={`/newsletter/${entry.slug}`} aria-label={entry.title} className="group block h-full">
                <article className="h-full overflow-hidden border border-slate-300 bg-white transition-shadow group-hover:border-blue-400 group-hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:group-hover:border-blue-500">
                  <ArticleImage thumbnail={entry.thumbnail} className="aspect-video w-full object-cover" preview />
                  <div className="space-y-3 p-6">
                    <ArticleMeta article={entry} />
                    <h2 className={`text-xl font-bold ${linkClass}`}>{entry.title}</h2>
                    <p className="text-slate-600 dark:text-slate-300">{entry.summary}</p>
                  </div>
                </article>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-slate-300 p-6 text-slate-600 dark:border-slate-700 dark:text-slate-300">
          No articles published yet.
        </p>
      )}
    </section>
  );
};

export default NewsletterPage;
