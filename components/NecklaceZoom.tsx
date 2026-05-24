"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function NecklaceZoom() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frameCount = 60;
    const currentFrame = (index: number) =>
      `/necklace/frame_${index.toString().padStart(3, "0")}.jpg`;

    const images: HTMLImageElement[] = [];
    const imageSequence = { frame: 0 };

    for (let index = 0; index < frameCount; index += 1) {
      const image = new Image();
      image.src = currentFrame(index + 1);
      images.push(image);
    }

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context || images.length === 0) {
      return;
    }

    const render = () => {
      const image = images[imageSequence.frame];

      if (!image) {
        return;
      }

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0);
    };

    images[0].onload = render;

    const tween = gsap.to(imageSequence, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        scrub: 1,
        pin: true,
        trigger: canvas,
        start: "top top",
        end: "+=2000",
      },
      onUpdate: render,
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="flex h-[300vh] items-center justify-center bg-black">
      <canvas
        ref={canvasRef}
        width={1200}
        height={800}
        className="w-full max-w-5xl"
      />
    </section>
  );
}
