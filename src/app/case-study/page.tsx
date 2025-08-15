import Image from 'next/image';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'Web Design for Therapists',
  description: 'A case study on First Step Digital, a specialist web design service for therapists. See my process and results.',
};

const projects = [
  { id: 'cirtrinitas-therapies', image: 'https://placehold.co/800x1200.png', hint: 'calm therapy site', className: 'row-span-2' },
  { id: 'project-2', image: 'https://placehold.co/800x600.png', hint: 'minimalist website' },
  { id: 'project-3', image: 'https://placehold.co/800x600.png', hint: 'wellness brand' },
  { id: 'project-4', image: 'https://placehold.co/800x1200.png', hint: 'counselor portfolio', className: 'row-span-2' },
  { id: 'project-5', image: 'https://placehold.co/800x600.png', hint: 'holistic health page' },
  { id: 'project-6', image: 'https://placehold.co/800x600.png', hint: 'psychotherapy logo' },
];

export default function CaseStudyPage() {
    const pageContent = `
    Case Study Page: "First Step Digital: A Specialist Web Design Service for Therapists".
    Structure: The Challenge, The Process, The Solution, The Results.
    Challenge: Therapists need professional, calming, and trustworthy websites that often they can't create themselves.
    Process: Collaborative discovery, user-centric design, development, and launch.
    Solution: Bespoke websites that are beautiful, functional, and secure.
    Results: Increased client inquiries and enhanced professional image.
    Gallery: A masonry grid of therapist website projects, with cirtrinitastherapies.com featured.
  `;
  return (
    <>
      <JsonLd pageType="caseStudy" content={pageContent} />
      <div className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">Case Study</Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              First Step Digital: Web Design for Therapists
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              A look into my specialized process for creating online spaces that foster trust and connection for mental health professionals.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-primary">The Challenge</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Therapists and wellness professionals need a digital presence that accurately reflects their compassionate, confidential, and highly personal services. Many off-the-shelf solutions feel impersonal, lack security, and fail to create the sense of calm and trust necessary to encourage a potential client's first step.
              </p>
            </div>
             <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
                 <Image src="https://placehold.co/800x600.png" data-ai-hint="person thoughtful" alt="A person looking thoughtfully out a window" className="object-cover" fill />
             </div>
          </div>

          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div className="relative h-96 rounded-lg overflow-hidden shadow-xl order-last lg:order-first">
                 <Image src="https://placehold.co/800x600.png" data-ai-hint="collaborative design process" alt="Design sketches and a laptop" className="object-cover" fill />
             </div>
            <div>
              <h2 className="text-3xl font-bold mb-4 text-primary">The Process</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My approach is rooted in collaboration and empathy. It begins with a deep-dive discovery session to understand your practice, your ideal client, and your values. We then move to user-centric design, mapping out a calming journey for your visitors. Finally, development brings the vision to life with clean code, ensuring a fast, accessible, and secure experience.
              </p>
            </div>
          </div>

          <div className="mt-20">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-primary">The Solution & The Results</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The result is a portfolio of bespoke websites that serve as a true digital extension of a therapist's practice. These platforms have consistently led to increased client inquiries, simplified booking processes, and—most importantly—provided a welcoming, professional first impression that builds trust from the very first click.
              </p>
            </div>
          </div>

          <div className="mt-24">
            <h2 className="text-4xl font-bold text-center mb-12">Project Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4" style={{ gridAutoRows: 'minmax(100px, auto)' }}>
              {projects.map(project => (
                <div key={project.id} className={`group relative overflow-hidden rounded-lg shadow-lg ${project.className || ''}`}>
                  <Image src={project.image} alt={`Project ${project.id}`} data-ai-hint={project.hint} fill className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-24">
            <h2 className="text-4xl font-bold">Have a project in mind?</h2>
            <p className="mt-4 text-lg text-muted-foreground">Let's discuss how we can create the perfect digital space for your practice.</p>
            <Button size="lg" asChild className="mt-8">
              <Link href="/contact">Contact Me</Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
