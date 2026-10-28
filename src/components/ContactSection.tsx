'use client';

import { useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="relative bg-black text-white pt-28 pb-20 border-t border-white/10">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Section Heading */}
        <h2 className="section-heading">
          <span>05.</span> Contact
        </h2>
        <h3 className="section-subtitle">
          Statutory Registry &bull; Institutional Partnerships
        </h3>

        {/* Address and Cooperative Details */}
        <div className="mt-10 font-raleway text-sm md:text-base text-neutral-300 leading-relaxed max-w-xl mx-auto">
          <p className="font-semibold text-white uppercase tracking-wider mb-1">
            Salford Multi-State Housing &amp; Construction Cooperative Society Limited
          </p>
          <p className="text-xs uppercase tracking-widest text-[#ff264a] font-bold mb-2">
            Reg. No: MSCS/CR/1691/2026 &bull; Ministry of Cooperation, Govt. of India
          </p>
          <p className="text-neutral-400 text-xs">
            Corporate HQ: New Delhi &bull; Southern Operations Command: Kochi, Kerala
          </p>
        </div>

        {/* Post Email Title in Signature #ff264a */}
        <div className="my-6">
          <a
            href="mailto:contact@salford.org"
            className="font-montserrat text-sm md:text-base font-bold tracking-[0.15em] uppercase text-[#ff264a] hover:text-white border-b border-[#ff264a] hover:border-white pb-1 transition-colors"
          >
            corporate@salford.org
          </a>
        </div>

        <div className="the-line my-10" />

        {/* Contact Form */}
        <div id="contact-form" className="w-full max-w-2xl mx-auto mt-10">
          {formSubmitted ? (
            <div className="p-8 border border-[#ff264a]/50 bg-neutral-950 flex flex-col items-center justify-center space-y-3">
              <CheckCircle2 size={32} className="text-[#ff264a]" />
              <div className="font-montserrat text-sm uppercase tracking-widest text-white font-bold">
                Transmission Received
              </div>
              <p className="font-raleway text-xs text-neutral-400">
                Our cooperative secretariat will respond within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="blackex-form space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject / Project"
                    required
                  />
                </div>
              </div>

              <div>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your Enquiry / Message"
                  required
                />
              </div>

              <div className="the-button-wrapper pt-4">
                <button type="submit" className="the-button">
                  <span>Submit Enquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="the-line my-16" />

        {/* Copyright */}
        <div className="copyright font-montserrat text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          <span className="text-[#ff264a] font-bold">SALFORD COOPERATIVE</span> &copy; 2026 All Rights Reserved &bull; MSCS ACT 2002
        </div>
      </div>

      {/* To Top Arrow */}
      <button
        onClick={scrollToTop}
        className="to-top-arrow"
        aria-label="Scroll back to top"
      >
        <ArrowUp size={18} />
      </button>
    </section>
  );
}
