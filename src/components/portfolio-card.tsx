import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PortfolioCardProps {
  title: string;
  description: string;
  image: string;
  slug: string;
  hint?: string;
}

export function PortfolioCard({ title, description, image, slug, hint }: PortfolioCardProps) {
  return (
    <Link href={`/case-study/#${slug}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 h-full flex flex-col">
        <div className="relative overflow-hidden aspect-video">
          <Image
            src={image}
            alt={title}
            data-ai-hint={hint}
            fill
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 opacity-0 group-hover:opacity-100"></div>
        </div>
        <CardHeader className="flex-grow">
          <CardTitle className="text-2xl font-headline group-hover:text-primary transition-colors duration-300 flex items-center justify-between">
            {title}
            <ArrowUpRight className="h-6 w-6 text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
