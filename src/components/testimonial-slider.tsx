"use client";

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote: "Working with Ismail was a dream. They understood the sensitive nature of my work and created a website that feels both professional and incredibly welcoming. My clients love it, and I've seen a noticeable increase in inquiries.",
    author: "Dr. Alisha Chen",
    title: "Clinical Psychologist"
  },
  {
    quote: "The logo design process was so collaborative and insightful. Ismail captured the essence of my practice perfectly. I finally have a brand that I'm proud to share.",
    author: "Markus Reid",
    title: "Licensed Marriage and Family Therapist"
  },
  {
    quote: "I was worried about the technical side of things, but Ismail made everything so easy. The final website is not only beautiful but also fast, secure, and easy for me to update. I couldn't be happier.",
    author: "Sarah Jenkins",
    title: "Holistic Wellness Coach"
  },
  {
    quote: "The attention to detail is what sets Ismail apart. Every element of the website, from the color palette to the font choice, was clearly chosen with care and intention to create a calming user experience.",
    author: "Ben Carter",
    title: "Counsellor & Psychotherapist"
  }
];

export function TestimonialSlider() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <div className="mt-16">
      <Carousel
        plugins={[plugin.current]}
        className="w-full max-w-4xl mx-auto"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="bg-secondary border-0 shadow-none">
                  <CardContent className="flex flex-col items-center justify-center p-8 md:p-16 text-center">
                    <p className="text-xl md:text-2xl font-serif italic text-foreground">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="mt-6">
                      <p className="font-bold text-lg font-headline">{testimonial.author}</p>
                      <p className="text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </div>
  );
}
