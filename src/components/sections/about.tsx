import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const aboutImage = PlaceHolderImages.find((img) => img.id === "about-1");

export function AboutSection() {
  return (
    <section id="about" className="min-h-screen py-20 px-4 md:px-8 flex items-center justify-center">
      <div className="container mx-auto">
        <Card className="bg-background/30 backdrop-blur-lg border border-primary/20 shadow-2xl rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-8 md:p-12">
              <CardHeader>
                <p className="text-accent font-semibold mb-2">Our Story</p>
                <CardTitle className="font-headline text-4xl md:text-5xl text-primary">
                  Designing Dreams into Reality
                </CardTitle>
              </CardHeader>
              <CardContent className="text-foreground/80 space-y-4 text-lg">
                <p>
                  At <span className="font-bold text-primary">NAVANEETHAM INTERIORS</span>, we believe that a well-designed space can transform lives. Founded by <span className="font-bold text-primary">RAJESH T.R</span>, our mission is to craft environments that are not only beautiful but also deeply personal and functional.
                </p>
                <p>
                  Our design philosophy is rooted in a blend of elegance, bold color palettes, and playful accents. We specialize in creating sophisticated yet inviting spaces that reflect the unique personality of our clients, with a signature touch of modern glassmorphism.
                </p>
              </CardContent>
            </div>
            {aboutImage && (
               <div className="relative h-64 md:h-full w-full">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="transition-transform duration-500 hover:scale-105"
                  data-ai-hint={aboutImage.imageHint}
                />
              </div>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}
