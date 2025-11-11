import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowDown } from "lucide-react";

const heroImage = PlaceHolderImages.find((img) => img.id === "hero-1");

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden px-4"
    >
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          style={{ objectFit: "cover" }}
          className="z-0 brightness-50"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
      <div className="relative z-20 flex flex-col items-center">
        <div className="p-8 md:p-12 rounded-xl bg-black/20 backdrop-blur-sm border border-white/10">
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-white drop-shadow-lg">
            NAVANEETHAM INTERIORS
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-white/90 drop-shadow-md">
            by <span className="font-semibold text-accent">RAJESH T.R</span>
          </p>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-white/80">
            Crafting elegant, bold, and playful spaces that tell your story. Welcome to the art of living.
          </p>
        </div>
        <div className="absolute bottom-10 animate-bounce">
            <ArrowDown className="w-8 h-8 text-white/80"/>
        </div>
      </div>
    </section>
  );
}
