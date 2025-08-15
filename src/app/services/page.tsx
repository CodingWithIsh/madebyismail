import Image from 'next/image';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, HeartHandshake, ShieldCheck } from 'lucide-react';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore my web and logo design services, tailored for therapists and wellness professionals to create a calming, professional, and secure online presence.',
};

const benefits = [
  {
    icon: HeartHandshake,
    title: 'Understanding Your Needs',
    description: "I grasp the importance of creating a calming user journey and a digital front door that feels safe and professional."
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-Conscious Design',
    description: "While not a HIPAA expert, I build with privacy as a priority, ensuring contact forms and data handling are secure."
  },
  {
    icon: CheckCircle2,
    title: 'Accessibility First',
    description: "I ensure your website is accessible to all clients, regardless of their abilities, following WCAG best practices."
  },
];

const faqs = [
  {
    question: "How long does a typical website project take?",
    answer: "A standard website for a therapy practice usually takes 4-6 weeks from our initial consultation to launch. This timeline can vary depending on the complexity of the project and the speed of feedback."
  },
  {
    question: "Do you provide content writing or photography?",
    answer: "I focus on design and development. However, I can provide guidance on content structure and connect you with trusted copywriters and photographers who specialize in working with therapists."
  },
  {
    question: "What platform do you use to build websites?",
    answer: "I primarily build websites using modern technologies like Next.js for optimal performance and security. For clients who need to manage their own content easily, I can integrate a user-friendly Content Management System (CMS)."
  },
  {
    question: "How much does a new website cost?",
    answer: "Each project is unique. After our initial consultation to understand your specific needs, I will provide a detailed, itemized proposal with a fixed project price. My goal is to provide transparent pricing with no surprises."
  }
]

export default function ServicesPage() {
  const pageContent = `
    Services page for Ismail Designs.
    Web Design Service: Building intuitive, accessible, and calming websites that resonate with clients and reflect professionalism.
    Logo Design Service: Crafting logos that communicate trust, serenity, and unique brand identity.
    Section 'Why Therapists Trust Me': Lists benefits like understanding privacy concerns, creating calming user journeys, and ensuring accessibility.
    FAQ Section: Answers common questions from therapists about project timelines, content, platforms, and cost.
  `;

  return (
    <>
      <JsonLd pageType="services" content={pageContent} />
      <div className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Our Design Philosophy</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              We believe great design is a quiet conversation. It's about creating a sense of calm, building immediate trust, and reflecting the deep care you put into your work. Below are our core service offerings, designed specifically for you.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="relative h-[600px] w-full rounded-lg overflow-hidden shadow-lg order-last lg:order-first">
                <Image src="https://placehold.co/800x1200.png" alt="A aesthetically pleasing desk setup" data-ai-hint="aesthetic desk" fill className="object-cover"/>
            </div>
            <div className="space-y-12">
              <Card className="border-2 border-primary/20 bg-background shadow-lg">
                <CardHeader>
                  <CardTitle className="text-3xl">Web Design</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-lg">
                    Your website is your digital practice. It should be a sanctuary for prospective clients. I design and build serene, intuitive, and professional websites that are fast, secure, and accessible to all. From the initial layout to the final code, every detail is crafted to inspire confidence and ease.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 bg-secondary shadow-none">
                <CardHeader>
                  <CardTitle className="text-3xl">Logo & Brand Identity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-lg">
                    A strong brand identity is a visual promise to your clients. I work with you to develop a logo and brand guide that encapsulates the essence of your practice—be it tranquility, strength, or clarity. The result is a timeless identity that resonates deeply and builds recognition.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <section id="trust" className="py-24 sm:py-32">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Why Therapists Trust Me</h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                My process is built on a foundation of respect for your profession and an understanding of your unique digital needs.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center p-8 bg-secondary rounded-lg">
                  <div className="inline-block p-4 bg-primary/10 rounded-full">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{benefit.title}</h3>
                  <p className="mt-2 text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="faq" className="py-24 sm:py-32">
             <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Frequently Asked Questions</h2>
            </div>
            <div className="mt-16 max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-lg text-left hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-lg text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
