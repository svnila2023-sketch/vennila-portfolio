import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.name.trim()) errors.name = 'Name is required.';
    if (!formData.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required.';
    if (!formData.message.trim()) errors.message = 'Message content is required.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate sending email API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Auto-reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const handleCopyText = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#030712]">
      {/* Background glowing gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase mb-2">Let's Connect</p>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Contact <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full w-20" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Left Column: Direct Contacts */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8" id="contact-info">
            
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                Let's discuss opportunities
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Whether you want to discuss internships, junior roles, web developments, or dynamic Gemini AI integrations, feel free to reach out anytime!
              </p>
            </div>

            {/* Direct Details Glass List */}
            <div className="space-y-4">
              
              {/* Email Detail Card */}
              <div className="p-4 rounded-2xl glass-card border border-white/5 flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-medium text-gray-500 uppercase block">Email Address</span>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm text-gray-300 font-semibold hover:text-blue-400 transition-colors">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopyText(PERSONAL_INFO.email, 'email')}
                  className="p-1.5 text-gray-500 hover:text-white rounded-lg transition-colors"
                  aria-label="Copy Email"
                >
                  {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Detail Card */}
              <div className="p-4 rounded-2xl glass-card border border-white/5 flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-medium text-gray-500 uppercase block">Phone Contact</span>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="text-sm text-gray-300 font-semibold hover:text-purple-400 transition-colors">
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopyText(PERSONAL_INFO.phone, 'phone')}
                  className="p-1.5 text-gray-500 hover:text-white rounded-lg transition-colors"
                  aria-label="Copy Phone"
                >
                  {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

            </div>

            {/* Social Grid */}
            <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2.5 px-4 py-2.5 bg-[#0077b5]/10 hover:bg-[#0077b5]/20 border border-[#0077b5]/20 hover:border-[#0077b5]/40 rounded-xl text-xs font-semibold text-blue-300 transition-all cursor-pointer flex-1 justify-center"
              >
                <Linkedin className="w-4 h-4 text-[#0077b5]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2.5 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-xs font-semibold text-gray-300 transition-all cursor-pointer flex-1 justify-center"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/5 relative" id="contact-form-container">
              
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-gray-400">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 text-sm bg-gray-950/80 border ${
                          formErrors.name ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-blue-500'
                        } rounded-xl text-white outline-none transition-all placeholder:text-gray-600`}
                        placeholder="John Doe"
                      />
                      {formErrors.name && (
                        <span className="text-[11px] text-rose-500 flex items-center space-x-1 font-medium mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.name}</span>
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-gray-400">Your Email Address</label>
                      <input
                        type="text"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 text-sm bg-gray-950/80 border ${
                          formErrors.email ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-blue-500'
                        } rounded-xl text-white outline-none transition-all placeholder:text-gray-600`}
                        placeholder="johndoe@example.com"
                      />
                      {formErrors.email && (
                        <span className="text-[11px] text-rose-500 flex items-center space-x-1 font-medium mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.email}</span>
                        </span>
                      )}
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5">
                      <label htmlFor="subject" className="text-xs font-semibold text-gray-400">Subject / Topic</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 text-sm bg-gray-950/80 border ${
                          formErrors.subject ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-blue-500'
                        } rounded-xl text-white outline-none transition-all placeholder:text-gray-600`}
                        placeholder="Project Collaboration, Hiring Interview, etc."
                      />
                      {formErrors.subject && (
                        <span className="text-[11px] text-rose-500 flex items-center space-x-1 font-medium mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.subject}</span>
                        </span>
                      )}
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-xs font-semibold text-gray-400">Message Content</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 text-sm bg-gray-950/80 border ${
                          formErrors.message ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-blue-500'
                        } rounded-xl text-white outline-none transition-all placeholder:text-gray-600 resize-none`}
                        placeholder="Write down your detailed requirements or description..."
                      />
                      {formErrors.message && (
                        <span className="text-[11px] text-rose-500 flex items-center space-x-1 font-medium mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.message}</span>
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all duration-300 shadow-[0_4px_12px_rgba(59,130,246,0.25)] hover:shadow-[0_4px_20px_rgba(59,130,246,0.4)] flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-t-white border-r-white border-b-transparent border-l-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Secure Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  /* Form Submission Success Panel */
                  <motion.div
                    key="success"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                      <CheckCircle2 className="w-8 h-8 animate-bounce" />
                    </div>
                    
                    <h4 className="text-xl font-bold text-white mb-2 font-display">
                      Message Received!
                    </h4>
                    
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm mb-6">
                      Thank you for reaching out! S. Vennila will receive your inquiry directly and respond to your email shortly.
                    </p>

                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="px-5 py-2 rounded-full text-xs font-semibold text-gray-300 hover:text-white bg-white/5 border border-white/5 transition-all"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
