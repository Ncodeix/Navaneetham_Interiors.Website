"use client";

import { cn } from "@/lib/utils";

const GlassmorphismBox = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <div
    className={cn(
      "border border-white/20 bg-white/10 p-8 text-center backdrop-blur-lg",
      className
    )}
  >
    {children}
  </div>
);

export function IntroAnimation({ isVisible }: { isVisible: boolean }) {
  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <style jsx>{`
        .intro-container {
          animation: fadeIn 2s ease-out forwards;
        }
        .line-1 {
          opacity: 0;
          animation: slideUp 1s 0.5s ease-out forwards;
        }
        .line-2 {
          opacity: 0;
          animation: slideUp 1s 1s ease-out forwards;
        }
        .line-3 {
          opacity: 0;
          animation: fadeIn 1s 2s ease-out forwards;
        }
        .box-container {
            animation: zoomIn 1.5s 0.2s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
            transform: scale(0.8);
            opacity: 0;
        }
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes zoomIn {
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
      <div className="intro-container box-container">
        <GlassmorphismBox className="rounded-xl shadow-2xl">
          <h1 className="line-1 font-headline text-5xl md:text-7xl font-bold text-primary">
            NAVANEETHAM
          </h1>
          <h1 className="line-2 font-headline text-5xl md:text-7xl font-bold text-primary">
            INTERIORS
          </h1>
          <p className="line-3 mt-4 text-accent text-lg md:text-xl">
            by RAJESH T.R
          </p>
        </GlassmorphismBox>
      </div>
    </div>
  );
}
