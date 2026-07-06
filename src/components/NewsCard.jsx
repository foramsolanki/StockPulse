const relativeTime = (timestamp) => {
  const now = Date.now();
  const diffSeconds = Math.floor((now - timestamp * 1000) / 1000);

  if (diffSeconds < 60) {
    return `${diffSeconds}s ago`;
  }
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
};

const NewsCard = ({ article }) => {
  const imageUrl = article.image || "https://images.unsplash.com/photo-1517638851339-4f287f0d75ee?auto=format&fit=crop&w=900&q=80";
  const summary = article.summary?.length > 120 ? `${article.summary.slice(0, 117)}...` : article.summary;

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/95 shadow-sm transition hover:border-cyan-500/30 hover:bg-slate-900"
    >
      <div className="relative h-44 overflow-hidden bg-slate-800">
        <img src={imageUrl} alt={article.headline} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.24em] text-slate-400">
          <span>{article.source}</span>
          <span>{relativeTime(article.datetime)}</span>
        </div>
        <h3 className="text-lg font-semibold text-slate-100">{article.headline}</h3>
        <p className="text-sm leading-6 text-slate-400">{summary}</p>
      </div>
    </a>
  );
};

export default NewsCard;
