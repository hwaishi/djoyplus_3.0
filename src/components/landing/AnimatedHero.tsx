import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroDrinkColourVerified } from "@/config/site";
import morning640 from "@/assets/djoy-morning-640.webp";
import morning960 from "@/assets/djoy-morning-960.webp";
import morning1440 from "@/assets/djoy-morning-1440.webp";
import green640 from "@/assets/morning-green-640.webp.asset.json";
import green960 from "@/assets/morning-green-960.webp.asset.json";
import green1440 from "@/assets/morning-green-1440.webp.asset.json";

export function AnimatedHero({ children }: { children: React.ReactNode }) {
  const scene = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setReduced(media.matches);
    const visibility = () => setHidden(document.hidden);
    preference();
    visibility();
    media.addEventListener("change", preference);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(Boolean(entry?.isIntersecting)),
    );
    if (scene.current) observer.observe(scene.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const useGreen = import.meta.env.DEV || heroDrinkColourVerified;
  const src = useGreen ? green960.url : morning960;
  const srcSet = useGreen
    ? `${green640.url} 640w, ${green960.url} 960w, ${green1440.url} 1440w`
    : `${morning640} 640w, ${morning960} 960w, ${morning1440} 1440w`;
  return (
    <section
      ref={scene}
      className="hero-scene"
      data-paused={paused || reduced || hidden || !visible}
    >
      <div className="hero-photo">
        <img
          src={src}
          srcSet={srcSet}
          sizes="(min-width: 768px) 66vw, 100vw"
          width={1440}
          height={1200}
          fetchPriority="high"
          loading="eager"
          alt="情境示意：成熟女士在餐桌旁饮用植物饮品，桌上摆放 D’ Joy Plus 原装产品盒与条装；非顾客见证。"
        />
        <img
          src={src}
          srcSet={srcSet}
          sizes="(min-width: 768px) 66vw, 100vw"
          width={1440}
          height={1200}
          className="hero-drift"
          aria-hidden="true"
          alt=""
        />
        <Button
          variant="secondary"
          size="icon"
          className="absolute right-4 top-4 z-10 h-14 w-14 rounded-full"
          onClick={() => setPaused(!paused)}
          disabled={reduced}
          aria-label={paused || reduced ? "播放照片动画" : "暂停照片动画"}
          title={reduced ? "已关闭动画" : paused ? "播放照片动画" : "暂停照片动画"}
          aria-pressed={paused}
        >
          {paused || reduced ? <Play /> : <Pause />}
        </Button>
      </div>
      <div className="hero-scrim" />
      {children}
    </section>
  );
}
