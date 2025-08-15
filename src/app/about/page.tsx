import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Ismail, the designer and developer behind Ismail Designs, and the mission to create calming and professional websites for therapists.',
};

const values = [
  "Empathy-Driven Design",
  "Unwavering Professionalism",
  "Collaborative Partnership",
  "Commitment to Quality",
];

export default function AboutPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative w-full aspect-square max-w-md mx-auto lg:max-w-none lg:aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="https://placehold.co/800x1000.png"
              alt="Ismail, the designer"
              data-ai-hint="designer portrait"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              I'm Ismail, a designer with a purpose.
            </h1>
            <p className="mt-6 text-xl leading-8 text-muted-foreground">
              My journey into web design began with a simple belief: the digital world shouldn't feel cold or impersonal. This is especially true for spaces dedicated to mental health and wellness. I founded Ismail Designs to bridge the gap between compassionate care and professional, beautiful design.
            </p>
            <p className="mt-4 text-lg leading-7 text-muted-foreground">
              I combine my passion for clean aesthetics with a deep respect for the work therapists do. My mission is to create digital sanctuaries—websites that not only attract the right clients but also serve as a calm, welcoming first step on their path to healing.
            </p>
            <div className="mt-8">
                <h2 className="text-2xl font-bold text-primary mb-4">My Core Values</h2>
                <ul className="space-y-3">
                    {values.map((value) => (
                        <li key={value} className="flex items-center gap-3">
                            <Check className="h-6 w-6 text-primary flex-shrink-0" />
                            <span className="text-lg text-muted-foreground">{value}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <Button asChild size="lg" className="mt-10">
              <Link href="/contact">Let's Work Together</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
