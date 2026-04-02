'use client';

import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from 'formik';
import { contactFormSchema } from '@/lib/validations';
import type { ContactFormData } from '@/types';

type Grecaptcha = {
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

export default function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const initialValues: ContactFormData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    recaptchaToken: '',
  };

  const handleSubmit = async (
    values: ContactFormData,
    { resetForm }: FormikHelpers<ContactFormData>
  ) => {
    setSubmitStatus('loading');
    setErrorMessage('');

    try {
      // Get reCAPTCHA token if available
      const grecaptcha = (window as unknown as { grecaptcha?: Grecaptcha }).grecaptcha;

      if (typeof window !== 'undefined' && grecaptcha) {
        const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
        if (siteKey) {
          try {
            const token = await grecaptcha.execute(siteKey, {
              action: 'submit_contact_form',
            });
            values.recaptchaToken = token;
          } catch (error) {
            console.error('reCAPTCHA error:', error);
            // Continue without token if reCAPTCHA fails
          }
        }
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        resetForm();
        // Scroll to success message
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.message || 'Došlo je do greške. Pokušajte ponovo.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Došlo je do greške pri slanju poruke. Pokušajte ponovo.');
      console.error('Submit error:', error);
    }
  };

  return (
    <div className="w-full max-w-2xl">
      {submitStatus === 'success' && (
        <div className="message-success mb-6 animate-fadeIn">
          <strong>Hvala vam!</strong> Vaša poruka je uspešno poslata. Odgovorićemo vam u najkraćem roku.
        </div>
      )}

      {submitStatus === 'error' && errorMessage && (
        <div className="message-error mb-6 animate-fadeIn">
          <strong>Greška:</strong> {errorMessage}
        </div>
      )}

      <Formik
        initialValues={initialValues}
        validationSchema={contactFormSchema}
        onSubmit={handleSubmit}
        validateOnBlur={true}
        validateOnChange={false}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="space-y-5">
            <div>
              <Field
                type="text"
                name="name"
                placeholder="Ime i prezime *"
                className={`contact-form-field ${
                  errors.name && touched.name ? 'border-red-500' : ''
                }`}
                disabled={isSubmitting}
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-400 text-sm mt-1 font-comfortaa"
              />
            </div>

            <div>
              <Field
                type="email"
                name="email"
                placeholder="E-mail adresa *"
                className={`contact-form-field ${
                  errors.email && touched.email ? 'border-red-500' : ''
                }`}
                disabled={isSubmitting}
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-400 text-sm mt-1 font-comfortaa"
              />
            </div>

            <div>
              <Field
                type="tel"
                name="phone"
                placeholder="Broj telefona (opcionalno)"
                className="contact-form-field"
                disabled={isSubmitting}
              />
              <ErrorMessage
                name="phone"
                component="div"
                className="text-red-400 text-sm mt-1 font-comfortaa"
              />
            </div>

            <div>
              <Field
                type="text"
                name="subject"
                placeholder="Naslov poruke (opcionalno)"
                className="contact-form-field"
                disabled={isSubmitting}
              />
              <ErrorMessage
                name="subject"
                component="div"
                className="text-red-400 text-sm mt-1 font-comfortaa"
              />
            </div>

            <div>
              <Field
                as="textarea"
                name="message"
                placeholder="Vaša poruka *"
                rows={6}
                className={`contact-form-field ${
                  errors.message && touched.message ? 'border-red-500' : ''
                }`}
                disabled={isSubmitting}
              />
              <ErrorMessage
                name="message"
                component="div"
                className="text-red-400 text-sm mt-1 font-comfortaa"
              />
            </div>

            <div className="text-xs text-white text-opacity-70 font-comfortaa">
              * Obavezna polja
              <br />
              {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
                <span className="text-[10px]">
                  Ova stranica je zaštićena Google reCAPTCHA servisom.
                </span>
              )}
            </div>

            <button
              type="submit"
              className="contact-form-button"
              disabled={isSubmitting || submitStatus === 'loading'}
            >
              {isSubmitting || submitStatus === 'loading' ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="loading-spinner"></span>
                  Šaljem...
                </span>
              ) : (
                'Pošalji'
              )}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
