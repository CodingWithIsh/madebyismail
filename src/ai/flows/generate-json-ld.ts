'use server';

/**
 * @fileOverview Flow to generate JSON-LD structured data for SEO optimization.
 *
 * - generateJsonLd - A function that generates JSON-LD data based on page content.
 * - GenerateJsonLdInput - The input type for the generateJsonLd function.
 * - GenerateJsonLdOutput - The return type for the generateJsonLd function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateJsonLdInputSchema = z.object({
  pageType: z
    .enum(['homepage', 'services', 'caseStudy'])
    .describe('The type of page to generate JSON-LD for.'),
  content: z
    .string()
    .describe('The main content of the page, used to generate the JSON-LD.'),
});
export type GenerateJsonLdInput = z.infer<typeof GenerateJsonLdInputSchema>;

const GenerateJsonLdOutputSchema = z.object({
  jsonLd: z
    .string()
    .describe('The generated JSON-LD structured data as a string.'),
});
export type GenerateJsonLdOutput = z.infer<typeof GenerateJsonLdOutputSchema>;

export async function generateJsonLd(input: GenerateJsonLdInput): Promise<GenerateJsonLdOutput> {
  return generateJsonLdFlow(input);
}

const generateJsonLdPrompt = ai.definePrompt({
  name: 'generateJsonLdPrompt',
  input: {schema: GenerateJsonLdInputSchema},
  output: {schema: GenerateJsonLdOutputSchema},
  prompt: `You are an expert in generating JSON-LD structured data for SEO.

  Based on the page type and content provided, generate the most appropriate JSON-LD markup to help search engines understand the page.

  Ensure the JSON-LD is valid and includes all relevant properties for the given page type.

  Page Type: {{{pageType}}}
  Content: {{{content}}}

  Return only the JSON-LD string. Do not include any other text or explanations.
  `,
});

const generateJsonLdFlow = ai.defineFlow(
  {
    name: 'generateJsonLdFlow',
    inputSchema: GenerateJsonLdInputSchema,
    outputSchema: GenerateJsonLdOutputSchema,
  },
  async input => {
    const {output} = await generateJsonLdPrompt(input);
    return output!;
  }
);
