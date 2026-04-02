import * as Yup from 'yup';

// Contact form validation schema
export const contactFormSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Ime mora imati najmanje 2 karaktera')
    .max(100, 'Ime ne sme biti duže od 100 karaktera')
    .required('Ime i prezime je obavezno'),
  
  email: Yup.string()
    .email('Unesite validnu email adresu')
    .required('Email je obavezan'),
  
  phone: Yup.string()
    .matches(
      /^(\+381|0)?6[0-9]{7,8}$/,
      'Unesite validan broj telefona (npr. 0661234567)'
    )
    .optional(),
  
  subject: Yup.string()
    .max(200, 'Naslov ne sme biti duži od 200 karaktera')
    .optional(),
  
  message: Yup.string()
    .min(10, 'Poruka mora imati najmanje 10 karaktera')
    .max(2000, 'Poruka ne sme biti duža od 2000 karaktera')
    .required('Poruka je obavezna'),
  
  recaptchaToken: Yup.string().optional(),
});

export type ContactFormValues = Yup.InferType<typeof contactFormSchema>;

// Server-side validation for contact form
export function validateContactFormServer(data: unknown): {
  isValid: boolean;
  errors?: Record<string, string>;
} {
  try {
    contactFormSchema.validateSync(data, { abortEarly: false });
    return { isValid: true };
  } catch (error) {
    if (error instanceof Yup.ValidationError) {
      const errors: Record<string, string> = {};
      error.inner.forEach((err) => {
        if (err.path) {
          errors[err.path] = err.message;
        }
      });
      return { isValid: false, errors };
    }
    return {
      isValid: false,
      errors: { general: 'Došlo je do greške pri validaciji podataka' },
    };
  }
}

// Email validation
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Phone validation
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^(\+381|0)?6[0-9]{7,8}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}

// Sanitize input to prevent XSS
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '');
}

// Rate limiting helper (simple in-memory)
const requestCounts = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 60000
): boolean {
  const now = Date.now();
  const record = requestCounts.get(identifier);

  if (!record || now > record.resetTime) {
    requestCounts.set(identifier, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count < maxRequests) {
    record.count++;
    return true;
  }

  return false;
}
