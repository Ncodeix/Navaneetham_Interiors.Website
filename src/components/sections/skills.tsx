import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Palette, Sofa, Lightbulb, Ruler, Home, DraftingCompass } from "lucide-react";

const skills = [
  {
    icon: Home,
    title: "Residential Design",
    description: "Creating comfortable and stylish living spaces tailored to your lifestyle."
  },
  {
    icon: DraftingCompass,
    title: "Space Planning",
    description: "Optimizing room layouts for maximum functionality and flow."
  },
  {
    icon: Palette,
    title: "Color Consultation",
    description: "Expert advice on creating the perfect color palette for your home."
  },
  {
    icon: Sofa,
    title: "Furniture Selection",
    description: "Sourcing and selecting furniture that complements your design."
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description: "Designing lighting schemes that enhance mood and functionality."
  },
  {
    icon: Ruler,
    title: "Custom Millwork",
    description: "Designing bespoke cabinetry and built-ins for a perfect fit."
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="min-h-screen py-20 px-4 md:px-8 flex items-center justify-center">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
          Our Expertise
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-foreground/80 mb-12">
          We offer a comprehensive range of services to bring your vision to life, from concept to completion.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <Card key={index} className="bg-background/30 backdrop-blur-lg border border-primary/20 shadow-xl rounded-2xl text-left transition-transform duration-300 hover:-translate-y-2">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-3 bg-accent/20 rounded-lg text-accent">
                  <skill.icon className="w-8 h-8" />
                </div>
                <CardTitle className="font-headline text-2xl text-primary">{skill.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
