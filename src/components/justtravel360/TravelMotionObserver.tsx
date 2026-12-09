import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

const motionTargets = "main h1, main h2, main p, main article, main a, main button, main img";

export function TravelMotionObserver() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(motionTargets));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    targets.forEach((element, index) => {
      element.dataset.motionKind = element.tagName.toLowerCase() === "img" ? "image" : "content";
      element.dataset.motionState = "pending";
      element.style.setProperty("--travel-motion-delay", `${(index % 4) * 55}ms`);
    });

    const parallaxImages = Array.from(
      document.querySelectorAll<HTMLImageElement>("main > section:first-of-type img"),
    );
    parallaxImages.forEach((image) => image.classList.add("travel-parallax"));

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((element) => { element.dataset.motionState = "visible"; });
    } else {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.dataset.motionState = "visible";
          observer?.unobserve(element);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
      targets.forEach((element) => observer?.observe(element));
    }

    let frame = 0;
    const updateParallax = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const viewportMidpoint = window.innerHeight / 2;
        parallaxImages.forEach((image) => {
          const bounds = image.getBoundingClientRect();
          const imageMidpoint = bounds.top + bounds.height / 2;
          const offset = Math.max(-12, Math.min(12, (viewportMidpoint - imageMidpoint) * 0.025));
          image.style.setProperty("--travel-parallax-y", `${offset.toFixed(2)}px`);
        });
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax, { passive: true });
    updateParallax();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
      if (frame) window.cancelAnimationFrame(frame);
      targets.forEach((element) => {
        delete element.dataset.motionState;
        delete element.dataset.motionKind;
        element.style.removeProperty("--travel-motion-delay");
      });
      parallaxImages.forEach((image) => {
        image.classList.remove("travel-parallax");
        image.style.removeProperty("--travel-parallax-y");
      });
    };
  }, [pathname]);

  return null;
}