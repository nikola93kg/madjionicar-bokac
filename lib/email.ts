import { Resend } from 'resend';
import type { ContactFormData } from '@/types';

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export interface SendEmailParams {
  from: string;
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

/**
 * Send email using Resend
 */
export async function sendEmail(params: SendEmailParams) {
  try {
    const resend = getResendClient();
    if (!resend) {
      return {
        success: false,
        error: 'Missing RESEND_API_KEY environment variable',
      };
    }

    const data = await resend.emails.send({
      from: params.from,
      to: params.to,
      subject: params.subject,
      html: params.html,
      reply_to: params.replyTo,
    });

    return { success: true, data };
  } catch (error) {
    console.error('Email send error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate contact form email HTML template
 */
export function generateContactEmailHtml(formData: ContactFormData): string {
  const { name, email, phone, subject, message } = formData;

  return `
    <!DOCTYPE html>
    <html lang="sr">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Nova poruka sa kontakt forme</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .container {
          background-color: #f9f9f9;
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 30px;
        }
        .header {
          background-color: #ff0000;
          color: white;
          padding: 20px;
          border-radius: 8px 8px 0 0;
          text-align: center;
          margin: -30px -30px 20px -30px;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
        }
        .field {
          margin-bottom: 20px;
        }
        .field-label {
          font-weight: bold;
          color: #ff0000;
          display: block;
          margin-bottom: 5px;
        }
        .field-value {
          background-color: white;
          padding: 10px;
          border-radius: 4px;
          border: 1px solid #ddd;
        }
        .message-box {
          background-color: white;
          padding: 15px;
          border-radius: 4px;
          border: 1px solid #ddd;
          white-space: pre-wrap;
          word-wrap: break-word;
        }
        .footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #ddd;
          font-size: 12px;
          color: #666;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎩 Nova Poruka - Kontakt Forma</h1>
        </div>
        
        <div class="field">
          <span class="field-label">Ime i prezime:</span>
          <div class="field-value">${name}</div>
        </div>
        
        <div class="field">
          <span class="field-label">Email adresa:</span>
          <div class="field-value">
            <a href="mailto:${email}">${email}</a>
          </div>
        </div>
        
        ${
          phone
            ? `
        <div class="field">
          <span class="field-label">Telefon:</span>
          <div class="field-value">
            <a href="tel:${phone}">${phone}</a>
          </div>
        </div>
        `
            : ''
        }
        
        ${
          subject
            ? `
        <div class="field">
          <span class="field-label">Naslov:</span>
          <div class="field-value">${subject}</div>
        </div>
        `
            : ''
        }
        
        <div class="field">
          <span class="field-label">Poruka:</span>
          <div class="message-box">${message}</div>
        </div>
        
        <div class="footer">
          <p>Ova poruka je poslata preko kontakt forme na sajtu Mađioničar Bojan</p>
          <p>Datum slanja: ${new Date().toLocaleString('sr-RS')}</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Send contact form email
 */
export async function sendContactEmail(formData: ContactFormData) {
  const emailHtml = generateContactEmailHtml(formData);
  const contactEmail = process.env.CONTACT_EMAIL || 'markovic755@gmail.com';

  return sendEmail({
    from: 'kontakt@madjionicarbojan.com', // This needs to be a verified domain in Resend
    to: contactEmail,
    subject: formData.subject || `Nova poruka od ${formData.name}`,
    html: emailHtml,
    replyTo: formData.email,
  });
}

/**
 * Send confirmation email to user
 */
export async function sendConfirmationEmail(userEmail: string, userName: string) {
  const html = `
    <!DOCTYPE html>
    <html lang="sr">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #ff0000; color: white; padding: 20px; text-align: center; border-radius: 8px; }
        .content { padding: 20px; background-color: #f9f9f9; margin-top: 20px; border-radius: 8px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎩 Hvala na poruci!</h1>
        </div>
        <div class="content">
          <p>Poštovani/a ${userName},</p>
          <p>Hvala vam što ste nas kontaktirali! Primili smo vašu poruku i odgovorićemo vam u najkraćem mogućem roku.</p>
          <p>U međuvremenu, možete nas pratiti na društvenim mrežama ili posetiti naš YouTube kanal za najnovije videe.</p>
          <p><strong>Mađioničar Bojan</strong></p>
          <p>Tel: 066/954-4834</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    from: 'kontakt@madjionicarbojan.com',
    to: userEmail,
    subject: 'Hvala na poruci - Mađioničar Bojan',
    html,
  });
}
