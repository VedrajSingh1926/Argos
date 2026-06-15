import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Youtube, Twitter, Send, Loader2 } from 'lucide-react';
import Navbar from '@/components/argos/Navbar';
import Footer from '@/components/argos/Footer';
import PageHero from '@/components/argos/PageHero';
import { contactInfo } from '@/lib/watchData';

const inquiryTypes = [
  'General Inquiry',
  'Warranty Claim',
  'Service Request',
  'Business Enquiry',
  'Press & Media',
  'Partnership',
];

const contactMethods = [
  { icon: Mail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: Phone, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone}` },
  { icon: MapPin, label: 'Address', value: contactInfo.address },
];

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: contactInfo.social.instagram },
  { icon: Youtube, label: 'YouTube', href: contactInfo.social.youtube },
  { icon: Twitter, label: 'X (Twitter)', href: contactInfo.social.twitter },
];

export default function Contact() {
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);

  const [form, setForm] = useState({ name: '', email: '', inquiry: 'General Inquiry', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Mocking the email send (replace with standard fetch to your backend)
      console.log('Sending email:', {
        to: contactInfo.email,
        subject: `[${form.inquiry}] New Contact from ${form.name}`,
        body: `Name: ${form.name}\nEmail: ${form.email}\nInquiry Type: ${form.inquiry}\n\nMessage:\n${form.message}`,
        from_name: form.name,
      });
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('sent');
      setForm({ name: '', email: '', inquiry: 'General Inquiry', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-[#050505] text-[#E4E4E7] min-h-screen">
      <Navbar />
      <PageHero
        title="Get in Touch"
        tagline="Contact"
        description="Whether you have a question about your watch, need warranty support, or want to discuss a partnership — we're listening."
      />

      <section className="py-16 md:py-24 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact Methods */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h3 className="font-heading text-2xl italic mb-6" style={{ color: '#E4E4E7' }}>Reach Us</h3>
                <div className="space-y-6">
                  {contactMethods.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#C5A059]/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-[#C5A059]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#9C9CA5] tracking-wider uppercase mb-1 font-body">{label}</p>
                        {href ? (
                          <a href={href} className="text-sm hover:text-[#C5A059] transition-colors font-body" style={{ color: '#E4E4E7' }}>{value}</a>
                        ) : (
                          <p className="text-sm font-body" style={{ color: '#E4E4E7' }}>{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-heading text-2xl italic mb-4" style={{ color: '#E4E4E7' }}>Follow Us</h3>
                <div className="flex gap-3">
                  {socialLinks.map(({ icon: Icon, label, href }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#3A3A3D] flex items-center justify-center hover:border-[#C5A059]/50 hover:bg-[#C5A059]/10 transition-all duration-300">
                      <Icon size={16} className="text-[#9C9CA5] hover:text-[#C5A059]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="border border-[#1A1A1D] rounded-2xl p-8 md:p-10">
                <h3 className="font-heading text-2xl italic mb-8" style={{ color: '#E4E4E7' }}>Send a Message</h3>

                {status === 'sent' ? (
                  <motion.div className="text-center py-12" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                    <div className="w-16 h-16 rounded-full bg-[#C5A059]/10 flex items-center justify-center mx-auto mb-6">
                      <Send size={24} className="text-[#C5A059]" />
                    </div>
                    <h4 className="font-heading text-xl italic mb-3" style={{ color: '#E4E4E7' }}>Message Sent</h4>
                    <p className="text-[#9C9CA5] text-sm font-body">We'll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs text-[#9C9CA5] tracking-wider uppercase mb-2 font-body">Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-[#0A0A0C] border border-[#1A1A1D] rounded-lg px-4 py-3 text-sm text-[#E4E4E7] font-body focus:border-[#C5A059]/50 focus:outline-none transition-colors placeholder:text-[#3A3A3D]"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#9C9CA5] tracking-wider uppercase mb-2 font-body">Email</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-[#0A0A0C] border border-[#1A1A1D] rounded-lg px-4 py-3 text-sm text-[#E4E4E7] font-body focus:border-[#C5A059]/50 focus:outline-none transition-colors placeholder:text-[#3A3A3D]"
                          placeholder="you@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-[#9C9CA5] tracking-wider uppercase mb-2 font-body">Inquiry Type</label>
                      <select
                        value={form.inquiry}
                        onChange={(e) => setForm({ ...form, inquiry: e.target.value })}
                        className="w-full bg-[#0A0A0C] border border-[#1A1A1D] rounded-lg px-4 py-3 text-sm text-[#E4E4E7] font-body focus:border-[#C5A059]/50 focus:outline-none transition-colors"
                      >
                        {inquiryTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#9C9CA5] tracking-wider uppercase mb-2 font-body">Message</label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-[#0A0A0C] border border-[#1A1A1D] rounded-lg px-4 py-3 text-sm text-[#E4E4E7] font-body focus:border-[#C5A059]/50 focus:outline-none transition-colors resize-none placeholder:text-[#3A3A3D]"
                        placeholder="Tell us how we can help..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full py-3 bg-[#C5A059] text-[#050505] text-sm tracking-wider uppercase rounded-lg font-body hover:bg-[#D4B36A] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {status === 'sending' ? (
                        <><Loader2 size={16} className="animate-spin" /> Sending...</>
                      ) : status === 'error' ? (
                        'Error — Try Again'
                      ) : (
                        'Send Message'
                      )}
                    </button>
                    {status === 'error' && (
                      <p className="text-red-400 text-xs text-center font-body">Something went wrong. Please try again or email us directly.</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}