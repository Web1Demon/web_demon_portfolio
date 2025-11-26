import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { useTranslation } from 'react-i18next';

import SendingOverlay from '../Visuals/SendingOverlay';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // EmailJS configuration
    // TODO: Replace these with your actual EmailJS credentials from https://www.emailjs.com/
    const serviceId = 'service_q061wio';
    const templateId = 'template_goy7y36';
    const publicKey = '7hbHJljQTLtTgv88S';
    
    const templateParams = {
      from_name: formState.name,
      from_email: formState.email,
      message: formState.message,
      to_email: 'amahandy11@gmail.com',
      date: new Date().toLocaleString(),
      subject: 'New Contact Form Submission',
      date_year: new Date().getFullYear()
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setIsSubmitting(false);
          setIsSubmitted(true);
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 3000);
      })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        setIsSubmitting(false);
        alert('Failed to send message. Please check your EmailJS configuration.');
      });
  };

  const inputClasses = "w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-primary placeholder-transparent focus:outline-none focus:border-green-400 focus:bg-primary/10 transition-all peer";
  const labelClasses = "absolute left-4 top-3 text-secondary text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-secondary peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-xs peer-focus:text-green-400 peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-green-400 pointer-events-none";

  return (
    <section id="contact" className="py-24 bg-dark-bg relative overflow-hidden">
      <SendingOverlay 
        isSubmitting={isSubmitting} 
        isSubmitted={isSubmitted} 
        formData={formState} 
      />
      <div className="container-custom max-w-4xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-green-400 mb-4">{t('contact.subtitle')}</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">{t('contact.title')}</h3>
          <p className="text-secondary max-w-xl mx-auto text-lg">
            {t('contact.description')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-dark-surface p-8 md:p-12 rounded-2xl border border-primary/5 shadow-2xl relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-50" />

          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative">
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Name"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className={inputClasses}
                  required
                />
                <label htmlFor="name" className={labelClasses}>{t('contact.namePlaceholder')}</label>
              </div>
              <div className="relative">
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Email"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className={inputClasses}
                  required
                />
                <label htmlFor="email" className={labelClasses}>{t('contact.emailPlaceholder')}</label>
              </div>
            </div>
            
            <div className="relative">
              <textarea 
                id="message" 
                rows={5}
                placeholder="Message"
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
                className={inputClasses}
                required
              />
              <label htmlFor="message" className={labelClasses}>{t('contact.messagePlaceholder')}</label>
            </div>

            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isSubmitting}
                className={`relative inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-wide text-black transition-all duration-300 rounded-lg overflow-hidden ${
                  isSubmitted ? 'bg-green-500' : 'bg-green-400 hover:bg-green-300'
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center animate-pulse">
                    {t('contact.sending')}
                    <motion.svg 
                      className="w-5 h-5 ml-2" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      animate={{ x: [0, 10, 0], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </motion.svg>
                  </span>
                ) : isSubmitted ? (
                  <span className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {t('contact.sent')}
                  </span>
                ) : (
                  <span className="flex items-center">
                    {t('contact.submitButton')}
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </span>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
