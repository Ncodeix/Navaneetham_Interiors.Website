"use client";

import { useState } from "react";
import type { SuggestDesignStyleOutput } from "@/ai/flows/suggest-design-style";
import { suggestDesignStyle } from "@/ai/flows/suggest-design-style";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AiRecommenderForm() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestDesignStyleOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file || !preview) {
      toast({
        title: "No file selected",
        description: "Please upload a photo of your room.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await suggestDesignStyle({ photoDataUri: preview });
      setResult(response);
    } catch (error) {
      console.error("AI recommendation error:", error);
      toast({
        title: "An error occurred",
        description: "Failed to get design recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid w-full items-center gap-2">
            <label htmlFor="picture" className="sr-only">Upload room photo</label>
            <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} className="file:text-primary file:font-semibold"/>
        </div>
        <Button type="submit" disabled={loading || !file} className="w-full bg-primary hover:bg-primary/90">
          {loading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
          ) : (
            <><Upload className="mr-2 h-4 w-4" /> Get Style Recommendations</>
          )}
        </Button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {preview && (
          <div className="space-y-4">
            <h3 className="font-headline text-2xl text-primary">Your Room</h3>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-primary/20 shadow-lg">
                <img src={preview} alt="Room preview" className="object-cover w-full h-full" />
            </div>
          </div>
        )}

        {result && (
            <div className="space-y-4">
                 <h3 className="font-headline text-2xl text-primary">Our Suggestions</h3>
                <Accordion type="single" collapsible className="w-full" defaultValue={result.styleRecommendations[0]?.styleName}>
                    {result.styleRecommendations.map((rec) => (
                    <AccordionItem value={rec.styleName} key={rec.styleName} className="border-primary/20 bg-background/30 backdrop-blur-lg rounded-lg mb-4 px-4">
                        <AccordionTrigger className="font-headline text-xl text-primary hover:no-underline">{rec.styleName}</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                            <p className="text-foreground/80">{rec.description}</p>
                            <h4 className="font-semibold text-primary">Suggested Products:</h4>
                            <div className="space-y-2">
                                {rec.suggestedProducts.map((prod) => (
                                    <Card key={prod.productName} className="bg-background/50">
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-md font-semibold text-accent">{prod.productName}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <CardDescription>{prod.rationale}</CardDescription>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    ))}
                </Accordion>
            </div>
        )}
      </div>
    </div>
  );
}
