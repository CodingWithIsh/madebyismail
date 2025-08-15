import { generateJsonLd, GenerateJsonLdInput } from '@/ai/flows/generate-json-ld';

type JsonLdProps = GenerateJsonLdInput;

export default async function JsonLd({ pageType, content }: JsonLdProps) {
  try {
    const { jsonLd } = await generateJsonLd({ pageType, content });

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    );
  } catch (error) {
    console.error('Failed to generate JSON-LD:', error);
    return null;
  }
}
