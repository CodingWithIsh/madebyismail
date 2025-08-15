import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TestimonialSlider } from '@/components/testimonial-slider';
import { PortfolioCard } from '@/components/portfolio-card';
import JsonLd from '@/components/json-ld';
import { PenTool, ScreenShare } from 'lucide-react';

const featuredProjects = [
  {
    title: 'Citrinitas Therapies',
    description: 'A calming and professional online space for a therapy practice.',
    image: 'https://placehold.co/1200x900.png',
    slug: 'cirtrinitas-therapies',
    featured: true,
    hint: 'calm therapy space',
  },
  {
    title: 'Serene Logos',
    description: 'Branding that evokes peace and trust for wellness brands.',
    image: 'https://placehold.co/600x450.png',
    slug: 'serene-logos',
    hint: 'peaceful logo'
  },
  {
    title: 'Mindful Paths',
    description: 'Web presence for a mindfulness coach.',
    image: 'https://placehold.co/600x450.png',
    slug: 'mindful-paths',
    hint: 'mindful website'
  },
];

export default function Home() {
  const pageContent = `
    Homepage for Made by Ismail, a bespoke web and logo design service.
    Hero Section: Full-screen height with a calming image. Headline: "Crafting Digital Sanctuaries". Sub-headline: "Bespoke web and logo design for the wellness community, creating spaces that feel as safe and welcoming as your practice." CTA button: "View My Work".
    Services Intro: Web Design & Logo Design.
    Featured Portfolio: Showcasing projects like www.cirtrinitastherapies.com.
    Specialism Section: Focus on the therapy community.
    Testimonials: Client feedback.
    Final CTA: "Ready to build your digital space?".
  `;

  return (
    <>
      <JsonLd pageType="homepage" content={pageContent} />
      <div className="flex flex-col">
        <section
          className="relative flex h-[90svh] min-h-[600px] w-full items-center justify-center"
        >
          <div className="absolute inset-0 z-0">
            <Image
              src="https://placehold.co/1920x1080.png"
              alt="Abstract calming background"
              data-ai-hint="abstract calming texture"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
          </div>
          <div className="relative z-10 text-center text-foreground p-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
              Crafting Digital Sanctuaries
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl leading-relaxed">
              Bespoke web and logo design for the wellness community, creating spaces that feel as safe and welcoming as your practice.
            </p>
            <Button asChild size="lg" className="mt-8 transition-transform duration-300 hover:scale-105">
              <Link href="/case-study">View My Work</Link>
            </Button>
          </div>
        </section>

        <section id="services" className="py-24 sm:py-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
              <Card className="border-0 shadow-none bg-transparent">
                <CardHeader className="items-center text-center">
                  <div className="rounded-full bg-primary/10 p-4 text-primary">
                    <ScreenShare className="h-10 w-10" />
                  </div>
                  <CardTitle className="mt-4 text-3xl">Web Design</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-lg text-muted-foreground">
                    I build intuitive, accessible, and calming websites that resonate with your clients and reflect the professionalism of your practice.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-none bg-transparent">
                <CardHeader className="items-center text-center">
                  <div className="rounded-full bg-primary/10 p-4 text-primary">
                    <PenTool className="h-10 w-10" />
                  </div>
                  <CardTitle className="mt-4 text-3xl">Logo Design</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-lg text-muted-foreground">
                    Your logo is the heart of your brand. I design logos that communicate trust, serenity, and the unique identity of your wellness service.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="portfolio" className="py-24 sm:py-32 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Featured Work</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                A selection of projects that showcase my commitment to quality and care.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <div
                  key={project.slug}
                  className={project.featured ? "lg:col-span-2" : "lg:col-span-1"}
                >
                  <PortfolioCard
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    slug={project.slug}
                    hint={project.hint}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="specialism" className="py-24 sm:py-32 bg-accent">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  A Partner for Therapists &amp; Wellness Professionals
                </h2>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  I specialize in creating digital presences for the therapy and wellness community because I believe in the importance of your work. I understand the need for a space that is not only beautiful but also secure, confidential, and welcoming to all individuals seeking support. My process is collaborative and tailored to your unique needs, ensuring your online presence is a true extension of your practice.
                </p>
                <Button asChild size="lg" className="mt-8" variant="outline">
                  <Link href="/services">Learn About My Process</Link>
                </Button>
              </div>
              <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-xl">
                 <Image
                    src="https://placehold.co/800x600.png"
                    alt="A calm and inviting therapy room"
                    data-ai-hint="calm therapy room"
                    fill
                    className="object-cover"
                  />
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-24 sm:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">What My Clients Say</h2>
            </div>
            <TestimonialSlider />
          </div>
        </section>

        <section id="cta" className="bg-primary text-primary-foreground py-24 sm:py-32">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Ready to build your digital space?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
              Let's create a beautiful, functional, and secure online home for your practice.
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-transform duration-300 hover:scale-105">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
