import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const projectImages = PlaceHolderImages.filter(img => img.id.startsWith("work-"));

export function WorkSection() {
  return (
    <section id="work" className="min-h-screen py-20 px-4 md:px-8 flex items-center justify-center">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
          Our Creations
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-foreground/80 mb-12">
          A glimpse into the spaces we've transformed. Each project is a unique story of collaboration and creativity.
        </p>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {projectImages.map((project, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden rounded-2xl bg-background/30 backdrop-blur-lg border border-primary/20 shadow-lg group">
                    <CardContent className="flex aspect-square items-center justify-center p-0 relative">
                      <Image
                        src={project.imageUrl}
                        alt={project.description}
                        fill
                        style={{ objectFit: 'cover' }}
                        className="transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={project.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                        <h3 className="font-headline text-xl text-white drop-shadow-md">{project.description}</h3>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-primary bg-background/80 hover:bg-accent hover:text-accent-foreground" />
          <CarouselNext className="text-primary bg-background/80 hover:bg-accent hover:text-accent-foreground" />
        </Carousel>
      </div>
    </section>
  );
}
