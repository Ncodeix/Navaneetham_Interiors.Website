import { AiRecommenderForm } from "./ai-recommender-form";
import { Bot } from "lucide-react";

export function AiRecommender() {
  return (
    <section id="ai-tool" className="min-h-screen py-20 px-4 md:px-8 flex items-center justify-center">
      <div className="container mx-auto text-center">
        <div className="inline-flex items-center justify-center bg-accent/20 text-accent p-3 rounded-full mb-4">
            <Bot className="h-8 w-8" />
        </div>
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
          AI-Powered Design Helper
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-foreground/80 mb-12">
          Unsure where to start? Upload a photo of your space, and our AI assistant, trained on the NAVANEETHAM INTERIORS philosophy, will provide personalized style and product recommendations to bring your vision to life.
        </p>
        <AiRecommenderForm />
      </div>
    </section>
  );
}
