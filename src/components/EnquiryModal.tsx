import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { addLead, getCmsData } from '../services/storeDb';

interface EnquiryModalProps {
  productName: string;
  brandName: string;
  categoryName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  productName,
  brandName,
  categoryName,
  isOpen,
  onClose
}) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [contactMethod, setContactMethod] = useState<'WhatsApp' | 'Phone Call' | 'Email'>('WhatsApp');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');

  const cmsData = getCmsData();

  useEffect(() => {
    if (isOpen) {
      setName('');
      setMobile('');
      setEmail('');
      setMessage(`Hi Pulse Nutrition, I am interested in checking availability and details for "${brandName} ${productName}" (${categoryName}). Let me know when it is available to collect.`);
      setSubmitted(false);
    }
  }, [isOpen, productName, brandName, categoryName]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) return;

    // Submit lead to our LocalStorage DB
    addLead({
      name,
      mobile,
      email,
      goal: 'GENERAL WELLNESS',
      interest: `${brandName} ${productName}`,
      experienceLevel: 'Beginner',
      message: message,
      preferredContact: contactMethod,
      source: 'PRODUCT_ENQUIRY'
    });

    // Create WhatsApp link
    const waNum = cmsData.settings.whatsappNumber.replace(/[^0-9+]/g, '');
    const waText = `Hi, my name is ${name}. I just submitted an enquiry for *${brandName} ${productName}* on your website. \n\n*My Message:* ${message}\n*Contact Preference:* ${contactMethod}`;
    setWhatsappLink(`https://wa.me/${waNum}?text=${encodeURIComponent(waText)}`);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-brand-charcoal border border-brand-border rounded-none p-6 shadow-2xl">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-brand-grey hover:text-brand-neon transition-colors"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <h3 className="text-xl font-black tracking-tight text-white mb-2 uppercase">
              QUICK PRODUCT ENQUIRY
            </h3>
            <p className="text-sm text-brand-grey mb-6">
              Enter your details to check store availability and get absolute authentic guidance.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Product Info Block */}
              <div className="bg-brand-black border border-brand-border p-3 flex flex-col">
                <span className="text-[10px] tracking-widest text-brand-neon font-black uppercase">ENQUIRING ABOUT</span>
                <span className="text-base font-bold text-white mt-1">{brandName} {productName}</span>
                <span className="text-xs text-brand-grey mt-0.5">Category: {categoryName}</span>
              </div>

              {/* Input: Name */}
              <div>
                <label className="block text-xs font-bold tracking-widest text-brand-grey uppercase mb-1.5">
                  YOUR FULL NAME *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-black border border-brand-border rounded-none px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-neon transition-all font-sans"
                  placeholder="e.g. John Doe"
                />
              </div>

              {/* Input: Mobile */}
              <div>
                <label className="block text-xs font-bold tracking-widest text-brand-grey uppercase mb-1.5">
                  MOBILE NUMBER *
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full bg-brand-black border border-brand-border rounded-none px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-neon transition-all font-sans"
                  placeholder="e.g. +91 98765 43210"
                />
              </div>

              {/* Input: Email */}
              <div>
                <label className="block text-xs font-bold tracking-widest text-brand-grey uppercase mb-1.5">
                  EMAIL ADDRESS (OPTIONAL)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-black border border-brand-border rounded-none px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-neon transition-all font-sans"
                  placeholder="e.g. john@example.com"
                />
              </div>

              {/* Input: Message */}
              <div>
                <label className="block text-xs font-bold tracking-widest text-brand-grey uppercase mb-1.5">
                  REQUIREMENT / QUESTIONS
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-brand-black border border-brand-border rounded-none px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-neon transition-all font-sans resize-none"
                />
              </div>

              {/* Input: Contact Preferences */}
              <div>
                <label className="block text-xs font-bold tracking-widest text-brand-grey uppercase mb-1.5">
                  PREFERRED CONTACT METHOD
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['WhatsApp', 'Phone Call', 'Email'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setContactMethod(method)}
                      className={`py-2 px-1 text-xs font-bold tracking-wider uppercase border text-center transition-all ${
                        contactMethod === method
                          ? 'border-brand-neon bg-brand-neon/10 text-brand-neon'
                          : 'border-brand-border bg-brand-black text-brand-grey hover:text-white'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-brand-neon text-black font-black text-xs py-3 tracking-widest uppercase hover:bg-brand-neonHover transition-all shadow-[0_0_10px_rgba(124,255,59,0.3)] mt-2 hover:shadow-[0_0_20px_rgba(124,255,59,0.6)]"
              >
                <span>SUBMIT ENQUIRY</span>
                <Send size={14} />
              </button>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center flex flex-col items-center">
            <CheckCircle size={56} className="text-brand-neon animate-bounce" />
            <h3 className="text-2xl font-black text-white mt-4 tracking-tight uppercase">ENQUIRY RECEIVED</h3>
            <p className="text-sm text-brand-grey mt-2 max-w-sm">
              We have generated lead ID and registered your enquiry for *{brandName} {productName}*. Our store manager will reach out shortly.
            </p>

            <div className="w-full mt-8 space-y-3">
              {/* WhatsApp direct */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 bg-[#25D366] text-white font-black text-xs py-3 tracking-widest uppercase hover:bg-[#20ba56] transition-all"
              >
                <MessageSquare size={16} />
                <span>CHAT ON WHATSAPP NOW</span>
              </a>

              <button
                onClick={onClose}
                className="w-full bg-transparent border border-brand-border text-brand-grey hover:text-white font-bold text-xs py-3 tracking-widest uppercase transition-all"
              >
                CLOSE WINDOW
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
