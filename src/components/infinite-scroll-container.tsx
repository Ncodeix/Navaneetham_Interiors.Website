"use client";

import React, { useRef, useEffect, useCallback, useState } from "react";

export function InfiniteScrollContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInteracting = useRef(false);
  const interactionTimeout = useRef<NodeJS.Timeout | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  const startAutoScroll = useCallback(() => {
    isInteracting.current = false;
    const scroll = () => {
      if (isInteracting.current || !scrollRef.current) {
        if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        return;
      }
      scrollRef.current.scrollTop += 0.5;
      animationFrameId.current = requestAnimationFrame(scroll);
    };
    scroll();
  }, []);

  const handleInteraction = useCallback(() => {
    isInteracting.current = true;
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }
    if (interactionTimeout.current) {
      clearTimeout(interactionTimeout.current);
    }
    interactionTimeout.current = setTimeout(startAutoScroll, 5000);
  }, [startAutoScroll]);
  
  const handleScroll = useCallback(() => {
    if (!scrollRef.current || !contentRef.current) return;
    const { scrollTop, scrollHeight } = scrollRef.current;
    const contentHeight = contentRef.current.offsetHeight;

    if (scrollTop >= contentHeight) {
      scrollRef.current.scrollTop = scrollTop - contentHeight;
    } else if (scrollTop <= 0 && isMounted) {
      // This handles scrolling up from the top. We add a buffer to avoid flicker on load.
      scrollRef.current.scrollTop = contentHeight;
    }
  }, [isMounted]);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;

    node.addEventListener("wheel", handleInteraction, { passive: true });
    node.addEventListener("touchstart", handleInteraction, { passive: true });
    node.addEventListener("scroll", handleScroll);

    const initialScroll = () => {
      if (contentRef.current && node) {
        node.scrollTop = 1; // Start slightly scrolled to enable up-scroll loop
        setIsMounted(true);
        startAutoScroll();
      }
    };

    // Delay initial scroll setup to ensure content is fully rendered
    const initTimeout = setTimeout(initialScroll, 100);

    return () => {
      node.removeEventListener("wheel", handleInteraction);
      node.removeEventListener("touchstart", handleInteraction);
      node.removeEventListener("scroll", handleScroll);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      if (interactionTimeout.current) clearTimeout(interactionTimeout.current);
      clearTimeout(initTimeout);
    };
  }, [handleInteraction, startAutoScroll, handleScroll]);

  return (
    <main
      ref={scrollRef}
      className="h-screen w-full overflow-y-scroll overflow-x-hidden"
      style={{ scrollBehavior: 'auto' }}
    >
      <div ref={contentRef}>{children}</div>
      <div>{children}</div>
    </main>
  );
}
