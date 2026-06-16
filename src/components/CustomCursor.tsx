"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const cur = document.getElementById("cur");
    const cur2 = document.getElementById("cur2");
    if (!cur || !cur2) return;

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      cur.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
    };

    const loop = () => {
      rx += (mx - rx) * 0.11;
      ry += (my - ry) * 0.11;
      cur2.style.transform = `translate(${rx - 16}px, ${ry - 16}px)`;
      rafId = requestAnimationFrame(loop);
    };

    const onEnter = () => document.body.classList.add("link-hover");
    const onLeave = () => document.body.classList.remove("link-hover");

    document.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(loop);

    const links = document.querySelectorAll("a, button");
    links.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
      links.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div id="cur" />
      <div id="cur2" />
    </>
  );
}
