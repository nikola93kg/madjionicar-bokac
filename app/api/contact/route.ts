import { NextRequest, NextResponse } from 'next/server';
import { validateContactFormServer, checkRateLimit, sanitizeInput } from '@/lib/validations';
import { sendContactEmail } from '@/lib/email';
import type { ContactFormData } from '@/types';

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIp = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';

    // Rate limiting check (5 requests per minute per IP)
    if (!checkRateLimit(clientIp, 5, 60000)) {
      return NextResponse.json(
        { success: false, message: 'Previše zahteva. Molimo pokušajte ponovo za nekoliko minuta.' },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Server-side validation
    const validation = validateContactFormServer(body);
    if (!validation.isValid) {
      return NextResponse.json(
        {
          success: false,
          message: 'Podaci nisu validni',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // Verify reCAPTCHA token if provided
    if (body.recaptchaToken && process.env.RECAPTCHA_SECRET_KEY) {
      try {
        const recaptchaResponse = await fetch(
          `https://www.google.com/recaptcha/api/siteverify`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${body.recaptchaToken}`,
          }
        );

        const recaptchaData = await recaptchaResponse.json();

        if (!recaptchaData.success || recaptchaData.score < 0.5) {
          return NextResponse.json(
            { success: false, message: 'reCAPTCHA verifikacija nije uspela. Molimo pokušajte ponovo.' },
            { status: 400 }
          );
        }
      } catch (error) {
        console.error('reCAPTCHA verification error:', error);
        // Continue without failing if reCAPTCHA service is down
      }
    }

    // Sanitize inputs
    const formData: ContactFormData = {
      name: sanitizeInput(body.name),
      email: sanitizeInput(body.email),
      phone: body.phone ? sanitizeInput(body.phone) : undefined,
      subject: body.subject ? sanitizeInput(body.subject) : undefined,
      message: sanitizeInput(body.message),
    };

    // Send email using Resend
    const emailResult = await sendContactEmail(formData);

    if (!emailResult.success) {
      console.error('Email send failed:', emailResult.error);
      return NextResponse.json(
        { success: false, message: 'Došlo je do greške pri slanju email-a. Pokušajte ponovo ili nas kontaktirajte direktno.' },
        { status: 500 }
      );
    }

    // Optional: Send confirmation email to user
    // await sendConfirmationEmail(formData.email, formData.name);

    return NextResponse.json({
      success: true,
      message: 'Poruka je uspešno poslata!',
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { success: false, message: 'Došlo je do greške na serveru. Molimo pokušajte ponovo.' },
      { status: 500 }
    );
  }
}

// Disable OPTIONS requests
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Allow': 'POST',
    },
  });
}
