import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import Button from './Button';
import { CONTACT_EMAIL } from '../constants';

const CTA: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [draftHref, setDraftHref] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    if (!name || !email || !message) {
      setDraftHref('');
      setFormError('Enter your name, email address and a short message.');
      return;
    }

    const service = e.currentTarget.querySelector('select')?.selectedOptions[0]?.textContent;
    const subject = 'UXCode project enquiry';
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${formState.service ? service : 'Not selected'}`,
      '',
      message,
    ].join('\r\n');
    setFormError('');
    setDraftHref(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(current => ({ ...current, [name]: value }));
    setDraftHref('');
    setFormError('');
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div className="text-white">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed max-w-lg">
              Whether you need to modernize your legacy systems or implement cutting-edge AI, our team is ready to help you succeed.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-blue-100">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                  <span className="text-xl font-bold">1</span>
                </div>
                <div>
                  <p className="font-bold text-white">Free Consultation</p>
                  <p className="text-sm">30-minute discovery call, no obligation.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-blue-100">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                  <span className="text-xl font-bold">2</span>
                </div>
                <div>
                  <p className="font-bold text-white">Custom Proposal</p>
                  <p className="text-sm">Tailored strategy based on your specific needs.</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
               <p className="text-sm text-blue-200 uppercase tracking-wider font-semibold mb-2">Direct Contact</p>
               <a href={`mailto:${CONTACT_EMAIL}`} className="text-2xl font-bold hover:text-secondary transition-colors">
                 {CONTACT_EMAIL}
               </a>
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-10"
          >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Interested In</label>
                  <select
                    name="service"
                    id="service"
                    value={formState.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">Select a service...</option>
                    <option value="ai">AI Solutions</option>
                    <option value="tech">Technical Development</option>
                    <option value="consulting">Consulting</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button type="submit" fullWidth variant="primary">
                  Prepare email draft <Mail size={18} aria-hidden="true" />
                </Button>
                {formError && <p role="alert" className="text-sm text-red-700">{formError}</p>}
                <div role="status" className="text-sm text-gray-700">
                  {draftHref ? (
                    <>
                      <p>Your draft is ready. Review and send it in your email app.</p>
                      <a href={draftHref} className="mt-2 inline-block font-semibold text-primary underline">
                        Open email draft
                      </a>
                    </>
                  ) : (
                    <p>This form prepares a draft. Nothing is sent until you send it from your email app.</p>
                  )}
                </div>
              </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;