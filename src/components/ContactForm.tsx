import React, { useState, useEffect, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from './Button';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { companyData } from '../data/companyData';

interface FormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  printingMethod: string;
  quantity: string;
  garmentType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  printingMethod?: string;
  quantity?: string;
}

const PRINTING_METHODS = [
  'Plastisol Printing',
  'Water-Based Printing',
  'Discharge Printing',
  'High-Density',
  'Puff Printing',
  'Metallic / Foil Printing',
  'Reflective / Glow Printing',
  'Cut Panel Printing',
  'Finished Garments',
  'Need Recommendation',
] as const;

export const ContactForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    phone: '',
    email: '',
    printingMethod: 'Water-Based Printing',
    quantity: '100–500 pcs',
    garmentType: 'Finished T-Shirts',
    message: '',
  });

  useEffect(() => {
    const methodParam = searchParams.get('method');
    if (!methodParam) return;
    const normalized = methodParam.toLowerCase();
    const matched = PRINTING_METHODS.find(
      (m) => m.toLowerCase() === normalized || normalized.includes(m.toLowerCase())
    );
    if (matched) {
      setFormData((prev) => ({ ...prev, printingMethod: matched }));
    }
  }, [searchParams]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  /** How the enquiry was delivered — drives the confirmation copy. */
  const [sentVia, setSentVia] = useState<'endpoint' | 'mail' | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number / WhatsApp is required for B2B communication.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Deliver the enquiry to the DISCREN inbox (companyData.emailPlaceholder).
   *
   * This is a static SPA with no backend, so a plain <form> cannot send email
   * on its own. Delivery is handled by a free form relay service:
   *
   *   1. Web3Forms (recommended) — set VITE_WEB3FORMS_ACCESS_KEY. Sign up at
   *      https://web3forms.com using info.discren@gmail.com; submissions are
   *      emailed straight to that inbox with no server required.
   *   2. Generic endpoint — set VITE_FORM_ENDPOINT to any Formspree / Getform
   *      style URL that accepts a JSON POST.
   *
   * If neither is configured (or a request fails), we fall back to opening the
   * visitor's mail client addressed to info.discren@gmail.com, so a lead is
   * never silently discarded.
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const enquiry = { ...formData };
    const subject = `New B2B Enquiry — ${enquiry.company || enquiry.name}`;
    const body = [
      `Name: ${enquiry.name}`,
      `Company: ${enquiry.company || 'N/A'}`,
      `Phone: ${enquiry.phone}`,
      `Email: ${enquiry.email}`,
      `Printing Method: ${enquiry.printingMethod}`,
      `Approx Quantity: ${enquiry.quantity}`,
      `Garment Format: ${enquiry.garmentType}`,
      '',
      'Requirement:',
      enquiry.message || 'N/A',
    ].join('\n');

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    // 1. Web3Forms (when VITE_WEB3FORMS_ACCESS_KEY is configured).
    if (web3Key) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject,
            from_name: 'DISCREN Website — B2B Enquiry',
            replyto: enquiry.email,
            ...enquiry,
          }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || (data && data.success === false)) {
          throw new Error(data?.message || `Web3Forms responded ${res.status}`);
        }
        setSentVia('endpoint');
        setIsSubmitting(false);
        setIsSubmitted(true);
        return;
      } catch (err) {
        console.error('Web3Forms delivery failed — trying direct inbox relay.', err);
      }
    }

    // 2. Custom form endpoint (when VITE_FORM_ENDPOINT is configured).
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            subject,
            from_name: enquiry.name,
            _replyto: enquiry.email,
            _subject: subject,
            ...enquiry,
          }),
        });
        if (!res.ok) throw new Error(`Endpoint responded ${res.status}`);
        setSentVia('endpoint');
        setIsSubmitting(false);
        setIsSubmitted(true);
        return;
      } catch (err) {
        console.error('Form endpoint failed — trying direct inbox relay.', err);
      }
    }

    // 3. Default zero-config relay: FormSubmit AJAX directly to info.discren@gmail.com.
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(companyData.emailPlaceholder)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: subject,
          _replyto: enquiry.email,
          _template: 'table',
          _captcha: 'false',
          Name: enquiry.name,
          Company: enquiry.company || 'N/A',
          Phone: enquiry.phone,
          Email: enquiry.email,
          'Printing Method': enquiry.printingMethod,
          'Approx Quantity': enquiry.quantity,
          'Garment Format': enquiry.garmentType,
          Requirement: enquiry.message || 'N/A',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || `FormSubmit responded ${res.status}`);
      }
      setSentVia('endpoint');
      setIsSubmitting(false);
      setIsSubmitted(true);
      return;
    } catch (err) {
      console.error('FormSubmit delivery failed — falling back to mail client.', err);
    }

    // 4. Offline / network fallback: open the visitor's mail client addressed to info.discren@gmail.com.
    window.location.href = `${companyData.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSentVia('mail');
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#fbfaf6] border border-[#d9d2c6] rounded-[24px] p-8 md:p-12 text-center animate-fade-in shadow-sm">
        <div className="w-16 h-16 bg-[#c85d2f]/10 text-[#c85d2f] rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-[28px] font-extrabold text-[#181715] tracking-[-0.04em] mb-3">
          Requirement Submitted
        </h3>
        <p className="text-[16px] text-[#6e6a63] max-w-[500px] mx-auto leading-relaxed mb-6">
          Thank you, <strong className="text-[#181715]">{formData.name}</strong>. We have logged your enquiry for{' '}
          <strong className="text-[#181715]">{formData.garmentType}</strong> ({formData.quantity}).
        </p>

        <div className="bg-[#f4f0e8] p-5 rounded-[16px] text-left text-[14px] max-w-[480px] mx-auto mb-8 border border-[#d9d2c6]/60">
          <div className="text-[11px] uppercase tracking-widest font-extrabold text-[#c85d2f] mb-3">
            Enquiry Summary
          </div>
          <div className="space-y-1.5 text-[#181715]">
            <p><strong>Company:</strong> {formData.company || 'N/A'}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Phone:</strong> {formData.phone}</p>
            <p><strong>Printing Method:</strong> {formData.printingMethod}</p>
            <p><strong>Approx Quantity:</strong> {formData.quantity}</p>
          </div>
        </div>

        {sentVia === 'endpoint' ? (
          <p className="text-[13px] text-[#6e6a63] mb-6">
            * Your enquiry has been emailed to{' '}
            <a href={companyData.emailHref} className="font-extrabold text-[#c85d2f] hover:underline">
              {companyData.emailPlaceholder}
            </a>
            . We typically respond within one business day.
          </p>
        ) : (
          <p className="text-[13px] text-[#6e6a63] mb-6">
            * Your email app should now be open with this enquiry pre-filled. Please press send. If nothing
            opened, email us directly at{' '}
            <a href={companyData.emailHref} className="font-extrabold text-[#c85d2f] hover:underline">
              {companyData.emailPlaceholder}
            </a>
            .
          </p>
        )}

        <Button 
          variant="secondary" 
          onClick={() => {
            setIsSubmitted(false);
            setSentVia(null);
            setFormData({
              name: '',
              company: '',
              phone: '',
              email: '',
              printingMethod: 'Water-Based Printing',
              quantity: '100–500 pcs',
              garmentType: 'Finished T-Shirts',
              message: '',
            });
          }}
        >
          Submit Another Requirement
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#fbfaf6] border border-[#d9d2c6] rounded-[24px] p-7 md:p-10 shadow-sm space-y-6" noValidate>
      <div className="border-b border-[#d9d2c6] pb-5 mb-2">
        <h3 className="text-[24px] font-extrabold text-[#181715] tracking-[-0.04em]">
          B2B Requirement Form
        </h3>
        <p className="text-[14px] text-[#6e6a63]">
          Provide order specifications for evaluation by our production team in Jogeshwari West.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-[13px] font-bold text-[#181715] mb-2">
            Your Name <span className="text-[#c85d2f]">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Rahul Sharma"
            className={`w-full px-4 py-3 bg-[#f4f0e8] border ${errors.name ? 'border-red-500' : 'border-[#d9d2c6]'} rounded-[14px] text-[15px] text-[#181715] focus:outline-none focus:border-[#c85d2f] transition-colors`}
          />
          {errors.name && (
            <p className="text-red-600 text-[12px] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-[13px] font-bold text-[#181715] mb-2">
            Company / Apparel Brand Name
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g. Apex Clothing Co."
            className="w-full px-4 py-3 bg-[#f4f0e8] border border-[#d9d2c6] rounded-[14px] text-[15px] text-[#181715] focus:outline-none focus:border-[#c85d2f] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-[13px] font-bold text-[#181715] mb-2">
            Phone / WhatsApp Number <span className="text-[#c85d2f]">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`w-full px-4 py-3 bg-[#f4f0e8] border ${errors.phone ? 'border-red-500' : 'border-[#d9d2c6]'} rounded-[14px] text-[15px] text-[#181715] focus:outline-none focus:border-[#c85d2f] transition-colors`}
          />
          {errors.phone && (
            <p className="text-red-600 text-[12px] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-[13px] font-bold text-[#181715] mb-2">
            Email Address <span className="text-[#c85d2f]">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@brand.com"
            className={`w-full px-4 py-3 bg-[#f4f0e8] border ${errors.email ? 'border-red-500' : 'border-[#d9d2c6]'} rounded-[14px] text-[15px] text-[#181715] focus:outline-none focus:border-[#c85d2f] transition-colors`}
          />
          {errors.email && (
            <p className="text-red-600 text-[12px] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="printingMethod" className="block text-[13px] font-bold text-[#181715] mb-2">
            Required Printing Method
          </label>
          <select
            id="printingMethod"
            name="printingMethod"
            value={formData.printingMethod}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#f4f0e8] border border-[#d9d2c6] rounded-[14px] text-[15px] text-[#181715] focus:outline-none focus:border-[#c85d2f] transition-colors cursor-pointer"
          >
            <option value="Plastisol Printing">Plastisol Printing</option>
            <option value="Water-Based Printing">Water-Based Printing</option>
            <option value="Discharge Printing">Discharge Printing</option>
            <option value="High-Density">High-Density (HD) Printing</option>
            <option value="Puff Printing">Puff Printing</option>
            <option value="Metallic / Foil Printing">Metallic / Foil Printing</option>
            <option value="Reflective / Glow Printing">Glow in the Dark / Reflective</option>
            <option value="Cut Panel Printing">Cut Panel Printing (Unstitched)</option>
            <option value="Finished Garments">Finished Garments</option>
            <option value="Need Recommendation">Need Method Recommendation</option>
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="block text-[13px] font-bold text-[#181715] mb-2">
            Approximate Order Quantity
          </label>
          <select
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#f4f0e8] border border-[#d9d2c6] rounded-[14px] text-[15px] text-[#181715] focus:outline-none focus:border-[#c85d2f] transition-colors cursor-pointer"
          >
            <option value="~50–100 pcs">~50–100 pieces (Starting Run)</option>
            <option value="100–500 pcs">100–500 pieces (Standard Run)</option>
            <option value="500–1,000 pcs">500–1,000 pieces (Bulk Production)</option>
            <option value="1,000+ pcs">1,000+ pieces (High Volume)</option>
            <option value="Sampling Only">Sampling / Testing First</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="garmentType" className="block text-[13px] font-bold text-[#181715] mb-2">
          Garment Format & Fabric Type
        </label>
        <select
          id="garmentType"
          name="garmentType"
          value={formData.garmentType}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-[#f4f0e8] border border-[#d9d2c6] rounded-[14px] text-[15px] text-[#181715] focus:outline-none focus:border-[#c85d2f] transition-colors cursor-pointer"
        >
          <option value="Finished T-Shirts">Finished T-Shirts (Cotton / Blends)</option>
          <option value="Hoodies & Sweatshirts">Finished Hoodies & Sweatshirts</option>
          <option value="Unstitched Cut Fabric Panels">Unstitched Cut Panels</option>
          <option value="Polo Garments">Polo Garments & Pique Knits</option>
          <option value="Custom Garment Format">Other Custom Apparel Format</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-[13px] font-bold text-[#181715] mb-2">
          Message / Specific Requirement Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Describe your artwork complexity, number of print positions, print dimensions, fabric GSM, or target delivery date..."
          className="w-full px-4 py-3 bg-[#f4f0e8] border border-[#d9d2c6] rounded-[14px] text-[15px] text-[#181715] focus:outline-none focus:border-[#c85d2f] transition-colors resize-y"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Button 
          type="submit" 
          variant="primary" 
          disabled={isSubmitting} 
          className="w-full sm:w-auto px-8 gap-2"
        >
          <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
          <Send className="w-4 h-4" />
        </Button>
        <span className="text-[12px] text-[#6e6a63]">
          * We respect confidentiality for brand designs & artwork.
        </span>
      </div>
    </form>
  );
};
