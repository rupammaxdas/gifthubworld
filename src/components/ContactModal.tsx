/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink,
  ShieldCheck
} from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmailOrPhone("");
      setMessage("");
      setIsSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/70 backdrop-blur-md"
          />

          {/* Modal Container - 2015 Flat / Material Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-2xl bg-white rounded-md shadow-[0_14px_38px_rgba(15,23,42,0.28)] border border-slate-300 overflow-hidden z-10 my-8 font-sans"
          >
            {/* Header - 2015 Material Flat Blue Theme */}
            <div className="relative bg-[#1976d2] border-b-4 border-[#0d47a1] text-white p-6 sm:p-7">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 p-2 rounded bg-[#1565c0] hover:bg-[#0d47a1] text-white/90 hover:text-white transition-colors"
                aria-label="Close Contact Modal"
              >
                <X size={18} />
              </button>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#0d47a1]/80 text-[#e3f2fd] text-[10px] font-bold uppercase tracking-widest mb-2.5">
                <Sparkles size={11} className="text-[#90caf9]" />
                <span>Atelier Concierge & Support</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-sans font-bold text-white tracking-tight">
                Contact Us
              </h2>
              <p className="text-[#e3f2fd] text-xs sm:text-sm mt-1.5 max-w-md leading-relaxed">
                We are here to assist with custom bouquet commissions, artisan celebration cake inquiries, same-day delivery, and event curation.
              </p>
            </div>

            <div className="p-6 sm:p-7 space-y-5 bg-[#fafafa]">
              
              {/* Address & Atelier Location */}
              <div className="bg-white rounded p-4 sm:p-5 border border-slate-200 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-[#1976d2] text-white flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div className="space-y-1 text-xs">
                    <span className="uppercase font-bold text-[11px] text-[#1565c0] tracking-wider block">
                      Address
                    </span>
                    <strong className="text-slate-900 text-sm font-semibold block">
                      Gift Hub World Luxury Boutique
                    </strong>
                    <p className="hidden text-slate-600 leading-relaxed">
                      G.S. Road, Central Commercial District, Guwahati, Assam 781005, India
                    </p>
                    <div className="hidden items-center gap-2 pt-1 text-[11px] text-slate-500 font-medium">
                      <Clock size={13} className="text-[#1976d2]" />
                      <span className="hidden">Open Daily: 9:00 AM – 10:00 PM IST (Same-Day Delivery & Studio Pickups)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Digital Contact Channels Grid */}
              <div>
                <span className="uppercase font-bold text-[11px] text-slate-700 tracking-wider block mb-3">
                  Digital Contact: Your email address, phone number, or website contact details.
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Phone Number */}
                  <a
                    href="tel:+919876543249"
                    className="hidden"
                    aria-hidden="true"
                  >
                    <div>
                      <div className="w-8 h-8 rounded bg-[#e3f2fd] text-[#1976d2] flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                        <Phone size={16} />
                      </div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block font-mono">
                        Phone Number
                      </span>
                      <strong className="text-xs sm:text-sm font-bold text-slate-900 block mt-0.5">
                        +91 XXXXX XXX49
                      </strong>
                    </div>
                    <span className="text-[11px] font-semibold text-[#1976d2] mt-2 flex items-center gap-1">
                      <span>Call Concierge</span>
                      <ExternalLink size={11} />
                    </span>
                  </a>

                  {/* Email Address */}
                  <a
                    href="mailto:rupammaxdas@gmail.com"
                    className="p-4 rounded bg-white border border-slate-200 hover:border-[#1976d2] hover:shadow-sm transition-all group flex flex-col justify-between col-span-full"
                  >
                    <div>
                      <div className="w-8 h-8 rounded bg-[#e3f2fd] text-[#1976d2] flex items-center justify-center mb-2.5 transition-colors group-hover:bg-[#1976d2] group-hover:text-white">
                        <Mail size={16} />
                      </div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                        Email Address
                      </span>
                      <strong className="text-xs sm:text-sm font-bold text-slate-900 block mt-0.5 break-all">
                        rupammaxdas@gmail.com
                      </strong>
                    </div>
                    <span className="text-[11px] font-semibold text-[#1976d2] mt-2 flex items-center gap-1 uppercase tracking-wide">
                      <span>Send Email</span>
                      <ExternalLink size={11} />
                    </span>
                  </a>

                  {/* WhatsApp Direct Chat (Hidden as requested) */}
                  <a
                    href="https://wa.me/919876543249?text=Hello%20Gift%20Hub%20World!%20I%20would%20like%20to%20inquire%20about%20a%20bouquet%20or%20cake."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden"
                    aria-hidden="true"
                  >
                    <div>
                      <div className="w-8 h-8 rounded bg-emerald-600 text-white flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                        <MessageCircle size={16} />
                      </div>
                      <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider block font-mono">
                        WhatsApp
                      </span>
                      <strong className="text-xs sm:text-sm font-bold text-emerald-950 block mt-0.5">
                        Chat with us directly
                      </strong>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700 mt-2 flex items-center gap-1">
                      <span>Instant Chat</span>
                      <ExternalLink size={11} />
                    </span>
                  </a>

                </div>
              </div>

              {/* Quick Message Form */}
              <div className="pt-2 border-t border-slate-200">
                <span className="uppercase font-bold text-[10px] text-slate-600 tracking-wider block mb-2.5">
                  Send a Direct Message to the Atelier
                </span>
                
                {isSubmitted ? (
                  <div className="p-4 rounded bg-[#e8f5e9] border border-[#a5d6a7] text-center space-y-1">
                    <CheckCircle2 size={24} className="text-[#2e7d32] mx-auto" />
                    <strong className="text-xs font-bold text-[#1b5e20] block">Thank you, message received!</strong>
                    <p className="text-[11px] text-[#2e7d32]">Our concierge will respond to your contact details promptly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="px-3.5 py-2.5 rounded border border-slate-300 text-xs focus:outline-none focus:border-[#1976d2] focus:ring-1 focus:ring-[#1976d2] bg-white text-slate-800"
                      />
                      <input
                        type="text"
                        placeholder="Your Email or Phone Number"
                        value={emailOrPhone}
                        onChange={(e) => setEmailOrPhone(e.target.value)}
                        className="px-3.5 py-2.5 rounded border border-slate-300 text-xs focus:outline-none focus:border-[#1976d2] focus:ring-1 focus:ring-[#1976d2] bg-white text-slate-800"
                      />
                    </div>
                    <textarea
                      required
                      rows={3}
                      placeholder="How can we assist you with bouquets, celebration cakes, or bespoke delivery?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-xs focus:outline-none focus:border-[#1976d2] focus:ring-1 focus:ring-[#1976d2] bg-white text-slate-800 resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 px-5 rounded bg-[#1976d2] hover:bg-[#1565c0] active:bg-[#0d47a1] text-white font-bold uppercase text-xs tracking-wider shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send size={13} />
                      <span>Send Inquiry to Concierge</span>
                    </button>
                  </form>
                )}
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
