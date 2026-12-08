import { useState } from 'react';
import {
  MagazineArticle,
  MagazineCategory,
  MagazineComment,
  MagazineEvent,
  MagazineUserSession,
} from '../../types/magazine';
import { NavigateFn } from '../../types/navigation';
import {
  buildShareUrls,
  computeArticleTags,
  formatDateSk,
  getArticleReadingTime,
} from '../../utils/magazineLogic';
import { SmartImage } from '../SmartImage';
import { MagazineMultimedia } from './MagazineMultimedia';

interface MagazineArticleDetailProps {
  article: MagazineArticle;
  category?: MagazineCategory;
  relatedArticles: MagazineArticle[];
  relatedEvents: MagazineEvent[];
  comments?: MagazineComment[];
  ratingSummary?: { average: number; count: number; userVote?: number };
  isFavorite: boolean;
  session?: MagazineUserSession;
  onBackHome: () => void;
  onSelectCategory: (categoryId: MagazineCategory['id']) => void;
  onSelectArticle: (slug: string) => void;
  onSelectEvent: (slug: string) => void;
  onRateArticle: (articleId: string, stars: number) => void;
  onToggleFavorite: (articleId: string) => void;
  onSubmitComment?: (articleId: string, text: string) => { error?: string };
  onModerateComment?: (commentId: string, action: 'remove' | 'restore' | 'delete') => void;
  onSignInMember?: (displayName: string, username: string, email: string) => void;
  onSignInAdmin?: () => void;
  onSignOut?: () => void;
  onNavigate: NavigateFn;
}

export function MagazineArticleDetail({
  article,
  category,
  relatedArticles,
  relatedEvents,
  ratingSummary,
  isFavorite,
  onBackHome,
  onSelectCategory,
  onSelectArticle,
  onSelectEvent,
  onRateArticle,
  onToggleFavorite,
  onNavigate,
}: MagazineArticleDetailProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [showOgPreview, setShowOgPreview] = useState(false);

  const tags = computeArticleTags(article);
  const currentUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#magazin/clanok/${article.slug}`
      : article.seo.canonicalUrl;
  const shareUrls = buildShareUrls(article, currentUrl);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrls.canonicalUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2600);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <article className="w-full bg-transparent min-h-screen">
      {/* Hero Banner with Authentic Astronomical Photo */}
      <div className="relative w-full min-h-[420px] sm:min-h-[500px] overflow-hidden border-b border-outline-variant/35 bg-[#050814]">
        <div className="absolute inset-0">
          <SmartImage
            src={article.heroImage}
            alt={article.heroAlt}
            className="w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/75 to-[#050814]/45" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-12 sm:py-16 flex flex-col justify-end min-h-[420px] sm:min-h-[500px]">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-primary transition-colors cursor-pointer mr-2"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Astronomický magazín</span>
            </button>
            {category && (
              <button
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="text-[11px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-md border border-white/20 bg-black/45 text-celestial-gold hover:border-primary/70 transition-colors cursor-pointer"
              >
                {category.number} · {category.title}
              </button>
            )}
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/10 text-slate-200 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display-md text-3xl sm:text-4xl lg:text-5xl text-white leading-tight max-w-4xl">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-3xl mt-4">
            {article.intro}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 pt-5 border-t border-white/15 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-celestial-gold" aria-hidden="true">
                calendar_today
              </span>
              <span>Publikované: {formatDateSk(article.publishedAt)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-celestial-gold" aria-hidden="true">
                schedule
              </span>
              <span>Čas čítania: {getArticleReadingTime(article)} min</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-celestial-gold" aria-hidden="true">
                edit_note
              </span>
              <span>Autor: {article.author}</span>
            </span>
            {article.astronomicalObjects.length > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-electric" aria-hidden="true">
                  auto_awesome
                </span>
                <span>Objekty: {article.astronomicalObjects.join(', ')}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Editorial Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        {/* Verification Distinction Strip */}
        <div className="rounded-xl bg-surface-container-low/90 border border-outline-variant/45 px-4 py-3.5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <span
              className={`material-symbols-outlined text-[20px] shrink-0 ${
                article.verificationLevel === 'Potvrdený objav'
                  ? 'text-emerald-400'
                  : article.verificationLevel === 'Vedecká hypotéza'
                  ? 'text-amber-300'
                  : 'text-electric'
              }`}
              aria-hidden="true"
            >
              verified
            </span>
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-on-surface mr-2">
                Vedecký charakter: {article.verificationLevel}
              </span>
              <span className="text-on-surface-variant">{article.verificationSummary}</span>
            </div>
          </div>
        </div>

        {/* Structured Article Body */}
        <div className="max-w-3xl flex flex-col gap-9">
          {article.sections.map((section) => (
            <section key={section.id} className="flex flex-col gap-4">
              <h2 className="font-headline-sm text-2xl sm:text-3xl text-on-surface leading-snug">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p
                  key={`${section.id}-p-${idx}`}
                  className="text-[16px] sm:text-[17px] text-on-surface-variant leading-[1.78]"
                >
                  {p}
                </p>
              ))}
              {section.calloutTitle && section.calloutText && (
                <aside className="rounded-xl bg-surface-container/75 border-l-4 border-primary p-4 sm:p-5 my-1">
                  <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
                    {section.calloutTitle}
                  </div>
                  <p className="text-sm sm:text-base text-on-surface leading-relaxed">
                    {section.calloutText}
                  </p>
                </aside>
              )}
              {section.inlineImage && (
                <figure className="my-2 rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/45">
                  <div className="aspect-[16/9] w-full bg-black overflow-hidden">
                    <SmartImage
                      src={section.inlineImage.url}
                      alt={section.inlineImage.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs sm:text-sm text-on-surface-variant">
                    {section.inlineImage.caption}
                  </figcaption>
                </figure>
              )}
            </section>
          ))}
        </div>

        {/* Thematic Infographics, Charts, Galleries, Sky Map & Solar System 3D */}
        <MagazineMultimedia blocks={article.multimedia} onNavigate={onNavigate} />

        {/* Interactive Reader Controls: Rating, Favorites & Social Sharing */}
        <section
          aria-label="Hodnotenie, uloženie a zdieľanie článku"
          className="rounded-2xl bg-surface-container-low/95 border border-outline-variant/45 p-5 sm:p-6 my-8 flex flex-col gap-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* Rating Widget */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-celestial-gold">
                Hodnotenie článku čitateľmi
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = (ratingSummary?.userVote || 0) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => onRateArticle(article.id, star)}
                      aria-label={`Ohodnotiť ${star} z 5 hviezdičiek`}
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary/20 border-primary text-primary'
                          : 'bg-surface-container border-outline-variant/45 text-on-surface-variant hover:text-primary hover:border-primary/50'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        star
                      </span>
                    </button>
                  );
                })}
                <span className="text-xs sm:text-sm text-on-surface-variant ml-2">
                  {ratingSummary && ratingSummary.count > 0
                    ? `Priemer ${ratingSummary.average} / 5 (${ratingSummary.count} hodnotení)`
                    : 'Zatiaľ bez hodnotenia — buďte prvý'}
                </span>
              </div>
            </div>

            {/* Favorites Button */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleFavorite(article.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container text-on-surface border-outline-variant/50 hover:border-primary/60'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {isFavorite ? 'bookmark_added' : 'bookmark_add'}
                </span>
                <span>{isFavorite ? 'V obľúbených' : 'Pridať do obľúbených'}</span>
              </button>
            </div>
          </div>

          {/* Social Share Links */}
          <div className="pt-5 border-t border-outline-variant/30 flex flex-col gap-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-on-surface-variant">
                Zdieľať článok
              </span>
              <button
                type="button"
                onClick={() => setShowOgPreview((p) => !p)}
                className="text-xs text-electric hover:text-primary transition-colors cursor-pointer"
              >
                {showOgPreview ? 'Skryť Open Graph náhľad' : 'Zobraziť Open Graph / SEO náhľad'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={shareUrls.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/45 text-xs sm:text-sm text-on-surface transition-colors"
              >
                <span>Facebook</span>
              </a>
              <a
                href={shareUrls.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/45 text-xs sm:text-sm text-on-surface transition-colors"
              >
                <span>Messenger</span>
              </a>
              <a
                href={shareUrls.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/45 text-xs sm:text-sm text-on-surface transition-colors"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href={shareUrls.email}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/45 text-xs sm:text-sm text-on-surface transition-colors"
              >
                <span>E-mail</span>
              </a>
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary/15 hover:bg-primary/25 border border-primary/40 text-xs sm:text-sm text-primary font-medium transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {copiedUrl ? 'check' : 'content_copy'}
                </span>
                <span>{copiedUrl ? 'Odkaz skopírovaný' : 'Kopírovať odkaz'}</span>
              </button>
            </div>

            {showOgPreview && (
              <div className="mt-2 rounded-xl overflow-hidden border border-outline-variant/50 bg-surface-container-lowest max-w-lg">
                <div className="aspect-[16/9] w-full bg-black">
                  <SmartImage
                    src={article.seo.ogImage || article.heroImage}
                    alt={article.seo.altText || article.heroAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 flex flex-col gap-1">
                  <span className="text-[11px] font-mono text-on-surface-variant truncate">
                    {shareUrls.canonicalUrl}
                  </span>
                  <span className="font-semibold text-sm text-on-surface">
                    {article.seo.seoTitle || article.title}
                  </span>
                  <span className="text-xs text-on-surface-variant line-clamp-2">
                    {article.seo.metaDescription || article.intro}
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>
        {/* Related Events */}
        {relatedEvents.length > 0 && (
          <section aria-label="Súvisiace astronomické udalosti" className="my-10">
            <h2 className="font-headline-sm text-xl sm:text-2xl text-on-surface mb-4">
              Súvisiace astronomické udalosti
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedEvents.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => onSelectEvent(ev.slug)}
                  className="text-left rounded-2xl bg-surface-container-low border border-outline-variant/45 hover:border-primary/60 p-4 flex gap-4 transition-colors cursor-pointer"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-black shrink-0">
                    <SmartImage
                      src={ev.heroImage}
                      alt={ev.heroAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center gap-1 min-w-0">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-celestial-gold">
                      {ev.eventType} · {ev.dateDisplay}
                    </span>
                    <h3 className="font-headline-sm text-base text-on-surface line-clamp-2">
                      {ev.title}
                    </h3>
                    <span className="text-xs text-electric">Otvoriť detail udalosti →</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section aria-label="Súvisiace články" className="my-10">
            <h2 className="font-headline-sm text-xl sm:text-2xl text-on-surface mb-4">
              Súvisiace články z magazínu
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectArticle(rel.slug)}
                  className="group text-left rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant/45 hover:border-primary/60 flex flex-col transition-colors cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full bg-black overflow-hidden">
                    <SmartImage
                      src={rel.heroImage}
                      alt={rel.heroAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-2 flex-1">
                    <span className="text-[11px] font-mono text-on-surface-variant">
                      {formatDateSk(rel.publishedAt)}
                    </span>
                    <h3 className="font-headline-sm text-base text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant line-clamp-3 mt-auto">
                      {rel.intro}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
