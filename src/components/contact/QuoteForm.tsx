import React, { useState } from 'react';
import { AlertCircleIcon, CheckCircle2Icon, Loader2Icon, SendIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { ApiError, submitContactRequest } from '../../utils/api';
import type { ContactReason, FieldErrors } from '../../types/api';
import { contactDetails } from '../../data/content';

const reasonOptions: {value: ContactReason;label: string;hint: string;}[] = [
{
  value: 'promo',
  label: 'Promotional / custom T-shirts',
  hint: 'Custom branded T-shirts, event and team wear — Zevora Apparel, or Mahsa.Ts for a more affordable option.'
},
{
  value: 'wholesale',
  label: 'Retail collections / wholesale supply',
  hint: 'Ready-to-market collections for shops, boutiques and distributors (Gemora Clothing).'
},
{
  value: 'other',
  label: 'Other inquiry',
  hint: 'Partnerships, careers, or anything else.'
}];


interface FormValues {
  customer_name: string;
  company_name: string;
  reason: ContactReason;
  email: string;
  mobile_number: string;
}

const emptyValues: FormValues = {
  customer_name: '',
  company_name: '',
  reason: 'promo',
  email: '',
  mobile_number: ''
};

const inputClass =
'w-full rounded-sm border bg-white px-4 py-3 text-[0.9375rem] text-navy-900 placeholder:text-navy-400 transition-colors duration-200 ease-brand focus:outline-none focus:ring-2 focus:ring-gold-400/60';

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.customer_name.trim()) {
    errors.customer_name = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.mobile_number.replace(/[^\d]/g, '');
  if (!values.mobile_number.trim()) {
    errors.mobile_number = 'Please enter a contact number.';
  } else if (digits.length < 9) {
    errors.mobile_number = 'Please enter a valid contact number.';
  }

  return errors;
}

interface QuoteFormProps {
  defaultReason?: ContactReason;
}

export function QuoteForm({ defaultReason = 'promo' }: QuoteFormProps) {
  const [values, setValues] = useState<FormValues>({ ...emptyValues, reason: defaultReason });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  const update = (key: keyof FormValues) => (
  event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
  {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus('submitting');

    try {
      await submitContactRequest({
        customer_name: values.customer_name.trim(),
        company_name: values.company_name.trim() || undefined,
        reason: values.reason,
        email: values.email.trim(),
        mobile_number: values.mobile_number.trim()
      });
      setStatus('success');
      setValues({ ...emptyValues, reason: defaultReason });
      setErrors({});
    } catch (caught) {
      setStatus('idle');
      if (caught instanceof ApiError) {
        setErrors(caught.fieldErrors);
        setFormError(caught.message);
      } else {
        setFormError('Something went wrong. Please try again, or email us directly.');
      }
    }
  };

  if (status === 'success') {
    return (
      <div
        className="rounded-sm border border-navy-800/10 bg-white p-8 shadow-lift sm:p-10"
        role="status">
        
        <CheckCircle2Icon className="h-10 w-10 text-gold-600" aria-hidden="true" />
        <h3 className="mt-5 font-display text-3xl font-medium text-navy-900">
          Message received
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-700/80">
          Thank you. Our team will review your message and reply within one
          working day. If your deadline is sooner, message us on{' '}
          <a
            href={contactDetails.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-navy-900 underline decoration-gold-500 underline-offset-4">
            
            WhatsApp {contactDetails.phone}
          </a>
          .
        </p>
        <Button
          variant="outlineDark"
          className="mt-8"
          onClick={() => setStatus('idle')}>
          
          Send another message
        </Button>
      </div>);

  }

  const selectedHint = reasonOptions.find((option) => option.value === values.reason)?.hint;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-navy-800/10 bg-white p-8 shadow-lift sm:p-10">
      
      <h2 className="font-display text-3xl font-medium text-navy-900">
        Contact Us
      </h2>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-700/75">
        Send us your details and we will come back to you with pricing and lead
        times. Artwork and specifications can follow by email.
      </p>

      {formError ?
      <div
        role="alert"
        className="mt-6 flex gap-3 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
        
          <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{formError}</span>
        </div> :
      null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label
            htmlFor="customer_name"
            className="block text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-navy-700">
            
            Full name <span className="text-gold-600">*</span>
          </label>
          <input
            id="customer_name"
            name="customer_name"
            type="text"
            autoComplete="name"
            value={values.customer_name}
            onChange={update('customer_name')}
            aria-invalid={Boolean(errors.customer_name)}
            aria-describedby={errors.customer_name ? 'customer_name-error' : undefined}
            placeholder="Jane Doe"
            className={`${inputClass} mt-2 ${
            errors.customer_name ? 'border-red-400' : 'border-navy-800/20'}`
            } />
          
          {errors.customer_name ?
          <p id="customer_name-error" className="mt-2 text-xs text-red-700">
              {errors.customer_name}
            </p> :
          null}
        </div>

        <div className="sm:col-span-1">
          <label
            htmlFor="company_name"
            className="block text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-navy-700">
            
            Company <span className="font-normal normal-case tracking-normal text-navy-400">(optional)</span>
          </label>
          <input
            id="company_name"
            name="company_name"
            type="text"
            autoComplete="organization"
            value={values.company_name}
            onChange={update('company_name')}
            placeholder="Tech Corp"
            className={`${inputClass} mt-2 border-navy-800/20`} />
          
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="reason"
            className="block text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-navy-700">
            
            What do you need? <span className="text-gold-600">*</span>
          </label>
          <select
            id="reason"
            name="reason"
            value={values.reason}
            onChange={update('reason')}
            aria-describedby="reason-hint"
            className={`${inputClass} mt-2 appearance-none border-navy-800/20`}>
            
            {reasonOptions.map((option) =>
            <option key={option.value} value={option.value}>
                {option.label}
              </option>
            )}
          </select>
          <p id="reason-hint" className="mt-2 text-xs text-navy-700/65">
            {selectedHint}
          </p>
        </div>

        <div className="sm:col-span-1">
          <label
            htmlFor="email"
            className="block text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-navy-700">
            
            Email <span className="text-gold-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="jane@company.com"
            className={`${inputClass} mt-2 ${
            errors.email ? 'border-red-400' : 'border-navy-800/20'}`
            } />
          
          {errors.email ?
          <p id="email-error" className="mt-2 text-xs text-red-700">
              {errors.email}
            </p> :
          null}
        </div>

        <div className="sm:col-span-1">
          <label
            htmlFor="mobile_number"
            className="block text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-navy-700">
            
            Mobile number <span className="text-gold-600">*</span>
          </label>
          <input
            id="mobile_number"
            name="mobile_number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.mobile_number}
            onChange={update('mobile_number')}
            aria-invalid={Boolean(errors.mobile_number)}
            aria-describedby={errors.mobile_number ? 'mobile_number-error' : undefined}
            placeholder="94 77 000 0000"
            className={`${inputClass} mt-2 ${
            errors.mobile_number ? 'border-red-400' : 'border-navy-800/20'}`
            } />
          
          {errors.mobile_number ?
          <p id="mobile_number-error" className="mt-2 text-xs text-red-700">
              {errors.mobile_number}
            </p> :
          null}
        </div>
      </div>

      <Button type="submit" className="mt-8 w-full sm:w-auto" disabled={status === 'submitting'}>
        {status === 'submitting' ?
        <>
            <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending
          </> :

        <>
            <SendIcon className="h-4 w-4" aria-hidden="true" />
            Send message
          </>
        }
      </Button>
    </form>);

}