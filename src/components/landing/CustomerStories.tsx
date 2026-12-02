import { useRef } from "react";
import { reviews, testimonialVideos, isApprovedReview, isApprovedVideo } from "@/config/site";

export function CustomerStories() {
  const videos = useRef(new Map<string, HTMLVideoElement>());
  const visibleReviews = reviews.filter((r) => import.meta.env.DEV || isApprovedReview(r));
  const visibleVideos = testimonialVideos.filter((v) => import.meta.env.DEV || isApprovedVideo(v));
  return (
    <>
      {visibleReviews.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container-page">
            <h2 className="font-display mb-10 text-center text-[28px] font-black sm:text-4xl">
              听听真实顾客的分享
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleReviews.map((r, i) => (
                <article key={r.id} className="rounded-lg border border-border bg-card p-6">
                  {isApprovedReview(r) ? (
                    <>
                      <a
                        href={r.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-primary underline"
                      >
                        {r.sourcePlatform}
                      </a>
                      {r.actualRating !== null && (
                        <p aria-label={`评分 ${r.actualRating} / 5`} className="mt-3 text-orange">
                          {r.actualRating} / 5
                        </p>
                      )}
                      <blockquote className="mt-4 text-lg">{r.approvedChineseQuote}</blockquote>
                      <p className="mt-5 text-base text-muted-foreground">
                        {r.displayName} · {r.reviewDate}
                      </p>
                    </>
                  ) : (
                    <div className="flex min-h-40 flex-col justify-center">
                      <span className="font-display text-3xl text-primary">0{i + 1}</span>
                      <p className="mt-3 text-lg text-muted-foreground">待上传真实顾客评价</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
            <p className="mt-6 text-center text-base text-muted-foreground">
              个别使用体验因人而异。
            </p>
          </div>
        </section>
      )}
      {visibleVideos.length > 0 && (
        <section className="bg-ice py-16 md:py-24">
          <div className="container-page">
            <h2 className="font-display mb-10 text-center text-[28px] font-black sm:text-4xl">
              真实体验，真实分享
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {visibleVideos.map((v, i) => (
                <figure key={v.id}>
                  {isApprovedVideo(v) ? (
                    <video
                      ref={(node) => {
                        if (node) videos.current.set(v.id, node);
                        else videos.current.delete(v.id);
                      }}
                      controls
                      playsInline
                      preload="none"
                      poster={v.posterSrc}
                      src={v.videoSrc}
                      aria-label={v.title}
                      className="aspect-[9/16] w-full rounded-lg bg-foreground object-contain"
                      onPlay={() =>
                        videos.current.forEach((node, id) => {
                          if (id !== v.id) node.pause();
                        })
                      }
                    >
                      <track
                        kind="captions"
                        src={v.captionSrc}
                        srcLang="zh"
                        label="中文字幕"
                        default
                      />
                    </video>
                  ) : (
                    <div className="flex aspect-[9/16] flex-col items-center justify-center rounded-lg border border-border bg-background p-6 text-center">
                      <span className="font-display text-4xl text-primary">0{i + 1}</span>
                      <p className="mt-4 text-lg text-muted-foreground">待上传真实顾客视频</p>
                    </div>
                  )}
                  {isApprovedVideo(v) && (
                    <figcaption className="mt-3 text-lg font-bold">{v.title}</figcaption>
                  )}
                </figure>
              ))}
            </div>
            <p className="mt-6 text-center text-base text-muted-foreground">
              个别使用体验因人而异。
            </p>
          </div>
        </section>
      )}
    </>
  );
}
