'use server';

/**
 * @fileOverview Provides AI-powered design style recommendations based on a user-uploaded photo.
 *
 * - suggestDesignStyle - A function that takes a photo of a room and returns design style recommendations
 *   along with suggested products and rationales.
 * - SuggestDesignStyleInput - The input type for the suggestDesignStyle function.
 * - SuggestDesignStyleOutput - The return type for the suggestDesignStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDesignStyleInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a room, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SuggestDesignStyleInput = z.infer<typeof SuggestDesignStyleInputSchema>;

const SuggestDesignStyleOutputSchema = z.object({
  styleRecommendations: z.array(
    z.object({
      styleName: z.string().describe('The name of the recommended design style.'),
      description: z.string().describe('A description of the design style.'),
      suggestedProducts: z.array(
        z.object({
          productName: z.string().describe('The name of the suggested product.'),
          rationale: z.string().describe('The rationale for suggesting this product for the style.'),
        })
      ).describe('A list of suggested products from NAVANEETHAM INTERIORS that fit the style.'),
    })
  ).describe('A list of design style recommendations.'),
});
export type SuggestDesignStyleOutput = z.infer<typeof SuggestDesignStyleOutputSchema>;

export async function suggestDesignStyle(input: SuggestDesignStyleInput): Promise<SuggestDesignStyleOutput> {
  return suggestDesignStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDesignStylePrompt',
  input: {schema: SuggestDesignStyleInputSchema},
  output: {schema: SuggestDesignStyleOutputSchema},
  prompt: `You are an expert interior design consultant for NAVANEETHAM INTERIORS. Given a photo of a room, you will provide design style recommendations and suggest specific products from NAVANEETHAM INTERIORS that fit the style.\n\nAnalyze the following room photo and provide style recommendations:\n\nPhoto: {{media url=photoDataUri}}\n\nFor each recommended style, suggest products from NAVANEETHAM INTERIORS and explain why they are a good fit. Consider NAVANEETHAM INTERIORS specializes in elegant, bold, and colorful designs with a touch of glassmorphism.\n\nEnsure your recommendations are tailored to the uploaded photo and reflect the expertise of NAVANEETHAM INTERIORS. Provide rationale to justify suggestions to enhance customer confidence in their purchasing decision.\n\nOutput your recommendation in JSON format. Here is the output schema description for your reference:\n\n{{outputSchemaDescription}}`,
});

const suggestDesignStyleFlow = ai.defineFlow(
  {
    name: 'suggestDesignStyleFlow',
    inputSchema: SuggestDesignStyleInputSchema,
    outputSchema: SuggestDesignStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
