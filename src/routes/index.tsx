import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LeadForm } from "@/components/landing/LeadForm";
import {
  pricing,
  savings,
  site,
  reviews,
  testimonialVideos,
  certificates,
  usageVideoUrl,
} from "@/config/site";
import hero from "@/assets/djoy-hero.jpg.asset.json";
import boxAngle from "@/assets/box-angle.jpg.asset.json";
import boxSide from "@/assets/box-side.jpg.asset.json";
import boxFlat from "@/assets/box-flat.jpg.asset.json";
import sachetPair from "@/assets/sachet-pair.jpg.asset.json";
import sachetClose from "@/assets/sachet-closeup.jpg.asset.json";
import lifeHawker from "@/assets/life-hawker.webp";
import lifeVeg from "@/assets/life-few-veg.webp";
import lifeSit from "@/assets/life-sitting.webp";
import lifeRush from "@/assets/life-rushed.webp";
import painC from "@/assets/pain-constipation.webp";
import painB from "@/assets/pain-bloating.webp";
import painI from "@/assets/pain-indigestion.webp";
import pXiao from "@/assets/panel-xiao.webp";
import pPai from "@/assets/panel-pai.webp";
import pYang from "@/assets/panel-yang.webp";
import morning640 from "@/assets/djoy-morning-640.webp";
import morning960 from "@/assets/djoy-morning-960.webp";
import morning1440 from "@/assets/djoy-morning-1440.webp";
import { Button } from "@/components/ui/button";
import { TrackingConsent } from "@/components/landing/TrackingConsent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "D’ Joy Plus 高纤维酵素 · 排得顺畅 吃得开心" },
      {
        name: "description",
        content:
          "D’ Joy Plus 高纤维酵素，结合复合酵素、膳食纤维与果蔬营养，从日常肠道保养开始。免费中文咨询。",
      },
      { property: "og:title", content: "D’ Joy Plus 高纤维酵素 · 消 · 排 · 养" },
      {
        property: "og:description",
        content: "便秘 · 胃胀 · 消化不良 — 从日常肠道保养开始。免费中文咨询。",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const scrollToForm = () =>
  document.getElementById("consult")?.scrollIntoView({ behavior: "smooth" });

function PrimaryCta({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "sun";
}) {
  const cls =
    variant === "sun" ? "bg-sun text-accent-foreground" : "bg-primary text-primary-foreground";
  return (
    <Button
      type="button"
      onClick={scrollToForm}
      className={`inline-flex min-h-14 max-w-full items-center justify-center whitespace-normal rounded-full px-6 text-lg font-bold shadow-soft transition hover:brightness-110 ${cls}`}
    >
      {children}
    </Button>
  );
}

function SectionHead({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {kicker && <p className="mb-2 text-sm font-bold tracking-[0.2em] text-primary">{kicker}</p>}
      <h2 className="font-display text-[28px] font-black leading-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Index() {
  const [pkg, setPkg] = useState("");
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const form = document.getElementById("consult")?.getBoundingClientRect();
      const footer = document.getElementById("footer")?.getBoundingClientRect();
      const inForm = form ? form.top < window.innerHeight && form.bottom > 0 : false;
      const inFooter = footer ? footer.top < window.innerHeight : false;
      setShowSticky(window.scrollY > window.innerHeight * 0.9 && !inForm && !inFooter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const choose = (id: string) => {
    setPkg(id);
    scrollToForm();
  };

  return (
    <main className="overflow-x-hidden">
      {/* 01 HERO */}
      <section className="bg-hero relative">
        <div className="container-page grid items-center gap-6 py-8 md:grid-cols-2 md:py-12">
          <div className="text-center md:text-left">
            <p className="text-sm font-bold tracking-widest text-primary">
              FORMULATED IN FRANCE · 法国配方（沿用包装标示）
            </p>
            <h1 className="font-display mt-4 text-[34px] font-black leading-tight text-foreground sm:text-5xl lg:text-6xl">
              排得顺畅 · <br className="hidden sm:block" />
              吃得开心 · <br className="hidden sm:block" />
              活得自在
            </h1>
            <p className="mt-5 text-lg sm:text-xl">便秘 · 胃胀 · 消化不良 — 从日常肠道保养开始。</p>
            <p className="mt-6 text-2xl font-bold text-burgundy">D’ Joy Plus 高纤维酵素</p>
            <p className="mt-1 text-xl font-black tracking-[0.3em]">
              <span className="text-orange">消</span> · <span className="text-primary">排</span> ·{" "}
              <span className="text-lime">养</span>
            </p>
            <p className="mt-4 text-base font-bold text-primary">
              法国配方 · 复合酵素 · 膳食纤维 · 果蔬萃取
            </p>
            <div className="mt-8">
              <PrimaryCta>免费咨询 · 了解 D’ Joy Plus</PrimaryCta>
            </div>
          </div>
          <div>
            <img
              src={morning960}
              srcSet={`${morning640} 640w, ${morning960} 960w, ${morning1440} 1440w`}
              sizes="(min-width: 1200px) 570px, (min-width: 768px) 48vw, calc(100vw - 40px)"
              alt="一位华裔女士在餐桌旁饮用 D’ Joy Plus，桌上摆放产品盒与条装。"
              width={1440}
              height={1200}
              fetchPriority="high"
              loading="eager"
              className="mx-auto aspect-[6/5] w-full rounded-2xl object-contain shadow-soft"
            />
          </div>
        </div>
      </section>

      {/* 02 LIFESTYLE */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHead
            title="生活太忙，肠胃也有感！"
            sub="每天忙着工作、照顾家庭，却容易忽略日常饮食与肠胃保养。"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              [lifeHawker, "经常外食、饮食油腻"],
              [lifeVeg, "蔬菜水果吃得少"],
              [lifeSit, "久坐、运动量不足"],
              [lifeRush, "三餐不定时、吃得太快"],
            ].map(([img, t]) => (
              <figure key={t} className="relative overflow-hidden rounded-3xl">
                <img
                  src={img}
                  alt={`示意图：${t}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 to-transparent p-5 pt-16 text-xl font-bold text-primary-foreground">
                  {t}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-center text-xl font-bold text-primary">
            生活再忙，也别忘了照顾自己的肠胃。
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            图片为情境示意，非真实顾客。
          </p>
        </div>
      </section>

      {/* 03 PAIN POINTS */}
      <section className="bg-ice py-16 md:py-24">
        <div className="container-page">
          <SectionHead kicker="三大肠胃困扰" title="上大号不顺畅，吃饭后又不舒服？" />
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                n: "01",
                img: painC,
                tag: "便秘",
                color: "text-primary",
                h: "上厕所蹲半小时，还是排不出来？",
                items: [
                  "两三天才上一次大号",
                  "大便干硬、排便费力",
                  "明明有便意，却久久排不出",
                  "排完还是感觉不干净",
                ],
              },
              {
                n: "02",
                img: painB,
                tag: "胃胀",
                color: "text-orange",
                h: "吃一点就胀，肚子好像被顶住？",
                items: [
                  "饭后肚子胀胀的",
                  "经常打嗝、感觉胃胀风",
                  "吃不多也有饱胀感",
                  "晚上不舒服，影响休息",
                ],
              },
              {
                n: "03",
                img: painI,
                tag: "消化不良",
                color: "text-berry",
                h: "吃完饭几个小时，还是感觉很饱？",
                items: [
                  "饭后久久不舒服",
                  "油腻食物后容易不适",
                  "上腹饱胀、经常打嗝",
                  "想享受美食，却担心饭后不适",
                ],
              },
            ].map((c) => (
              <article key={c.n} className="overflow-hidden rounded-3xl bg-card shadow-soft">
                <img
                  src={c.img}
                  alt={`示意图：${c.tag}`}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover"
                />
                <div className="p-6">
                  <div className="flex items-baseline gap-3">
                    <span className={`font-display text-5xl font-black ${c.color}`}>{c.n}</span>
                    <span className={`text-2xl font-black ${c.color}`}>{c.tag}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold">{c.h}</h3>
                  <ul className="mt-4 space-y-2">
                    {c.items.map((i) => (
                      <li key={i} className="flex gap-2">
                        <span className={c.color}>●</span>
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-xl font-bold">
            希望排便更规律、饭后更舒适？从了解日常饮食和肠道营养开始。
          </p>
        </div>
      </section>

      {/* 04 消排养 */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHead title="不只是补充纤维，更关注「消、排、养」" />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                ch: "消",
                img: pXiao,
                bg: "bg-orange",
                t: "消化营养支持",
                d: "DigeSEB Pro™ 复合酵素配方。",
              },
              {
                ch: "排",
                img: pPai,
                bg: "bg-primary",
                t: "日常排便规律",
                d: "Fibersol-2 & IMO 膳食纤维与肠道营养配方。",
              },
              { ch: "养", img: pYang, bg: "bg-lime", t: "多元植物营养", d: "多色果蔬萃取。" },
            ].map((x) => (
              <div key={x.ch} className="relative min-h-[380px] overflow-hidden rounded-3xl">
                <img
                  src={x.img}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent" />
                <div className="relative flex h-full min-h-[380px] flex-col justify-end p-6 text-primary-foreground">
                  <span
                    className={`font-display grid h-24 w-24 place-items-center rounded-2xl text-6xl font-black ${x.bg}`}
                  >
                    {x.ch}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold">{x.t}</h3>
                  <p className="mt-1">{x.d}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-xl font-bold text-primary">
            从消化、排便与日常营养三个方向，照顾肠道健康。
          </p>
        </div>
      </section>

      {/* 05 FORMULA */}
      <section className="bg-hero py-16 md:py-24">
        <div className="container-page">
          <SectionHead kicker="ENHANCED FORMULA" title="为什么选择 D’ Joy Plus？" />
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <img
              src={boxAngle.url}
              alt="D’ Joy Plus 包装盒侧面角度"
              loading="lazy"
              className="w-full rounded-3xl bg-card shadow-soft"
            />
            <ol className="space-y-5">
              {[
                [
                  "DigeSEB Pro™",
                  "复合消化酵素配方",
                  "以复合酵素为配方特色，关注日常饮食中的消化营养支持。",
                  "border-orange",
                ],
                [
                  "Fibersol-2 & IMO",
                  "膳食纤维与肠道营养配方",
                  "强调日常膳食纤维摄取与规律排便的重要性。",
                  "border-primary",
                ],
                [
                  "多色果蔬萃取",
                  "多元植物营养配方",
                  "结合果蔬来源成分，补充日常饮食营养。",
                  "border-lime",
                ],
              ].map(([n, s, d, b], i) => (
                <li key={n} className={`rounded-3xl border-l-8 bg-card p-6 shadow-soft ${b}`}>
                  <p className="text-sm font-bold text-muted-foreground">0{i + 1}</p>
                  <h3 className="text-2xl font-black">{n}</h3>
                  <p className="font-bold text-primary">{s}</p>
                  <p className="mt-2">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 06 FRENCH */}
      <section className="py-16 md:py-24">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <img
            src={boxFlat.url}
            alt="包装盒正面，印有 Formulated in France 标示"
            loading="lazy"
            className="w-full rounded-3xl"
          />
          <div>
            <div className="mb-4 flex h-2 w-24 overflow-hidden rounded-full">
              <span className="flex-1 bg-primary" />
              <span className="flex-1 bg-ice" />
              <span className="flex-1 bg-berry" />
            </div>
            <h2 className="font-display text-[28px] font-black sm:text-4xl">
              FORMULATED IN FRANCE
              <br />
              <span className="text-primary">法国配方</span>
            </h2>
            <p className="mt-5">
              D’ Joy Plus 包装标示为 Formulated in France，结合复合酵素、膳食纤维与果蔬营养配方。
            </p>
          </div>
        </div>
      </section>

      {/* 07–09: shown only when genuine records exist in src/config/site.ts */}
      {certificates.length > 0 && (
        <section className="bg-ice py-16">
          <div className="container-page">
            <SectionHead title="专业品质，安心选择" sub={site.company} />
            <div className="grid gap-5 sm:grid-cols-3">
              {certificates.map((c) => (
                <figure key={c.title} className="rounded-3xl bg-card p-4">
                  <img src={c.image} alt={c.title} loading="lazy" />
                  <figcaption className="mt-2 font-bold">
                    {c.title}
                    <span className="block text-sm font-normal text-muted-foreground">
                      {c.holder} · {c.validity}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      {reviews.length > 0 && (
        <section className="py-16">
          <div className="container-page">
            <SectionHead title="听听真实顾客的分享" />
            <div className="grid gap-5 md:grid-cols-2">
              {reviews.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-3xl bg-card p-6 shadow-soft"
                >
                  <p className="text-sm font-bold text-primary">{r.source}</p>
                  <p className="mt-2">{r.text}</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {r.name} · {r.date}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
      {testimonialVideos.length > 0 && (
        <section className="bg-ice py-16">
          <div className="container-page">
            <SectionHead title="真实体验，真实分享" sub="个别使用体验因人而异。" />
            <div className="grid gap-5 md:grid-cols-3">
              {testimonialVideos.map((v) => (
                <figure key={v.src}>
                  <video
                    controls
                    preload="none"
                    poster={v.poster}
                    src={v.src}
                    className="w-full rounded-3xl"
                  />
                  <figcaption className="mt-2 font-bold">
                    {v.category} · {v.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10 USAGE */}
      <section className="bg-ice py-16 md:py-24">
        <div className="container-page">
          <SectionHead title="简单冲泡，融入每天的生活" />
          {usageVideoUrl && (
            <video
              controls
              preload="none"
              src={usageVideoUrl}
              className="mx-auto mb-10 w-full max-w-3xl rounded-3xl"
            />
          )}
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [sachetClose.url, "撕开条装"],
              [sachetPair.url, "按产品说明加入适量水"],
              [boxSide.url, "搅拌均匀后饮用"],
            ].map(([img, t], i) => (
              <div key={t} className="overflow-hidden rounded-3xl bg-card shadow-soft">
                <img
                  src={img}
                  alt={t}
                  loading="lazy"
                  className="aspect-[4/3] w-full bg-card object-contain p-4"
                />
                <div className="flex items-center gap-4 p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-xl font-black text-primary-foreground">
                    {i + 1}
                  </span>
                  <p className="text-xl font-bold">{t}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-muted-foreground">
            冲泡份量与每日食用量以官方产品标签说明为准。
          </p>
        </div>
      </section>

      {/* 11 FAQ */}
      <section className="py-16 md:py-24">
        <div className="container-page max-w-3xl">
          <SectionHead title="常见问题" />
          <Accordion type="single" collapsible defaultValue="q0" className="space-y-3">
            {[
              [
                "D’ Joy Plus 是什么？",
                "含复合酵素、膳食纤维与果蔬营养成分的植物饮品冲调产品，具体以标签为准。",
              ],
              ["排便不顺畅的人适合吗？", "膳食纤维有助维持正常排便；是否适合需视个人情况而定。"],
              ["经常胃胀可以喝吗？", "部分纤维可能增加胀气，需考虑个人耐受情况。"],
              ["消化不良可以喝吗？", "产品含复合酵素配方；持续不适应咨询医生查明原因。"],
              ["多久才会有感觉？", "个别体验不同，不保证特定时间或结果。"],
              ["怎样冲泡、每天喝多少？", "请按官方产品标签说明食用。"],
              ["长期服药或有慢性疾病可以喝吗？", "请先向医生或药剂师确认是否适合。"],
              [
                "如何购买、付款及配送？",
                "请留下资料或通过 WhatsApp 联系中文客服，我们会说明付款与配送详情。",
              ],
              ["有售后服务吗？", "有任何问题，欢迎通过 WhatsApp 联系我们的中文客服。"],
            ].map(([q, a], i) => (
              <AccordionItem key={q} value={`q${i}`} className="rounded-2xl border-2 bg-card px-5">
                <AccordionTrigger className="text-left text-lg font-bold hover:no-underline">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-lg">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-8 rounded-2xl bg-ice p-5 text-base">
            持续或新出现的排便改变、胃胀或消化不良，尤其伴随便血、体重下降或严重腹痛，应及时就医。本产品不能替代医疗诊断或治疗。
          </p>
        </div>
      </section>

      {/* 12 PRICING */}
      {pricing.enabled && (
        <section className="bg-ice py-16 md:py-24">
          <div className="container-page">
            <SectionHead title="选择适合您的配套" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {pricing.packages.map((p) => (
                <div
                  key={p.id}
                  className={`relative flex flex-col rounded-3xl bg-card p-6 text-center shadow-soft ${p.recommended ? "ring-4 ring-sun lg:-translate-y-3" : ""}`}
                >
                  {p.recommended && (
                    <span className="bg-sun absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-sm font-black">
                      推荐配套
                    </span>
                  )}
                  <p className="text-xl font-black">{p.label}</p>
                  <p className="mt-3 text-4xl font-black text-primary">
                    RM{p.price.toLocaleString()}
                  </p>
                  {savings(p) > 0 ? (
                    <>
                      <p className="text-muted-foreground line-through">
                        原价 RM{p.reference.toLocaleString()}
                      </p>
                      <p className="mt-2 inline-block self-center rounded-full bg-sun px-3 py-1 font-bold">
                        省 RM{savings(p)}
                      </p>
                    </>
                  ) : (
                    <p className="text-muted-foreground">单盒体验</p>
                  )}
                  {p.note && <p className="mt-3 font-bold text-orange">{p.note}</p>}
                  <Button
                    type="button"
                    onClick={() => choose(p.id)}
                    className={`mt-auto min-h-14 rounded-full pt-0 font-bold ${p.recommended ? "bg-sun text-accent-foreground" : "bg-primary text-primary-foreground"} mt-6`}
                  >
                    选择此配套
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13 FINAL CTA */}
      <section id="consult" className="bg-hero py-16 md:py-24">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <div className="text-center md:text-left">
            <h2 className="font-display text-[30px] font-black leading-tight sm:text-5xl">
              从今天开始，多关心自己的肠胃健康。
            </h2>
            <p className="mt-4 text-lg">留下资料，中文客服免费为您解答。</p>
            <img
              src={hero.url}
              alt="D’ Joy Plus 产品"
              loading="lazy"
              className="mx-auto mt-8 max-h-80 rounded-3xl md:mx-0"
            />
          </div>
          <LeadForm packageId={pkg} onPackageChange={setPkg} />
        </div>
      </section>

      <footer id="footer" className="bg-foreground py-12 text-background">
        <div className="container-page space-y-3 text-base">
          <p className="text-xl font-bold">
            {site.brand} · {site.company}
          </p>
          <p>WhatsApp：{site.whatsappDisplay}</p>
          <p className="opacity-80">
            隐私说明：您提交的姓名与联系方式仅用于客服联系及产品咨询，不会出售给第三方。
          </p>
          <p className="opacity-80">
            免责声明：本产品为食品冲调饮品，不能替代医疗诊断或治疗。个别体验因人而异。
          </p>
          <p className="opacity-60">
            © {new Date().getFullYear()} {site.company}
          </p>
        </div>
      </footer>
      <TrackingConsent />

      {/* Mobile sticky CTA */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 p-3 transition md:hidden ${showSticky ? "translate-y-0" : "pointer-events-none translate-y-full"}`}
      >
        <Button
          type="button"
          onClick={scrollToForm}
          className="bg-sun min-h-14 w-full rounded-full text-lg font-black text-accent-foreground shadow-soft"
        >
          免费咨询 · 联系中文客服
        </Button>
      </div>
    </main>
  );
}
