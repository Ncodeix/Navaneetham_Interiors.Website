"use client";

import { useState, useEffect } from "react";
import { MainContent } from "@/components/main-content";
import { InfiniteScrollContainer } from "@/components/infinite-scroll-container";
import { FloatingNav } from "@/components/floating-nav";
import { IntroAnimation } from "@/components/intro-animation";
import { cn } from "@/lib/utils";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000); // Duration of the intro animation

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <IntroAnimation isVisible={loading} />
      <div
        className={cn(
          "transition-opacity duration-1000 ease-in",
          loading ? "opacity-0" : "opacity-100"
        )}
      >
        <FloatingNav />
        <InfiniteScrollContainer>
          <MainContent />
        </InfiniteScrollContainer>
      </div>
    </>
  );
}
