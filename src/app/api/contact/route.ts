import { NextResponse } from 'next/server';
import { z } from 'zod';
import sgMail from '@sendgrid/mail';

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

// It's important to set the API key in your environment variables.
// For Vercel, you would set this in the project's Environment Variables settings.
if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ message: 'Invalid input.', errors: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    const { name, email, message } = parsed.data;
    
    // In a real application, you would uncomment the following block to send an email.
    // For this demonstration, we'll simulate a successful email send without an API key.

    if (process.env.SENDGRID_API_KEY) {
      const msg = {
        to: 'your-email@example.com', // Change to your receiving email address
        from: 'noreply@yourdomain.com', // Change to your verified sender
        subject: `New Message from ${name} via Portfolio`,
        html: `
          <p>You have a new contact form submission:</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      };
      
      await sgMail.send(msg);

    } else {
        console.log("SENDGRID_API_KEY not found. Simulating email send.");
        console.log("Received data:", { name, email, message });
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
    }


    return NextResponse.json({ message: 'Message sent successfully!' }, { status: 200 });

  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
