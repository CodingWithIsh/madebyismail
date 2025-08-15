import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Ismail Designs to discuss your web design or logo project. Fill out the form or reach out via email.',
};

export default function ContactPage() {
  return (
    <div className="bg-secondary">
        <div className="container mx-auto px-4 py-24 sm:py-32">
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 bg-background p-8 md:p-12 rounded-lg shadow-xl">
                <div className="lg:pr-8">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Let's Connect</h1>
                    <p className="mt-4 text-lg leading-8 text-muted-foreground">
                        Have a project in mind or just want to learn more? I'd love to hear from you. Fill out the form, and I'll get back to you within two business days.
                    </p>
                    <div className="mt-10 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                <Mail className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Email</h3>
                                <a href="mailto:hello@ismail.design" className="text-muted-foreground hover:text-primary transition-colors">hello@ismail.design</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                <Phone className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Phone</h3>
                                <span className="text-muted-foreground">(555) 123-4567</span>
                            </div>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                <MapPin className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Location</h3>
                                <span className="text-muted-foreground">Based in a Beautiful City, Earth</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <ContactForm />
                </div>
            </div>
        </div>
    </div>
  );
}
