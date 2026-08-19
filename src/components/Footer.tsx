import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { getCmsData } from '../services/storeDb';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const cmsData = getCmsData();
  const { contactPhone, contactEmail, contactAddress, instagramUrl, facebookUrl, youtubeUrl } = cmsData.settings;

  const categories = [
    { name: 'Whey Protein', slug: 'whey-protein' },
    { name: 'Creatine', slug: 'creatine' },
    { name: 'Pre Workout', slug: 'pre-workout' },
    { name: 'Mass Gainer', slug: 'mass-gainer' },
    { name: 'Peanut Butter', slug: 'peanut-butter' },
  ];

  return (
    <footer className="border-t border-brand-border bg-brand-black text-brand-grey">
      {/* Top Footer Section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div 
              onClick={() => navigate('/')}
              className="flex cursor-pointer items-center space-x-2 text-2xl font-black tracking-tighter text-white"
            >
              <span>PULSE</span>
              <span className="text-brand-neon">⚡</span>
            </div>
            <p className="text-sm">
              Your trusted destination for international premium sports nutrition, supplements, and fitness accessories. Built to power your athletic performance.
            </p>
            <div className="flex space-x-4">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-neon transition-colors" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-neon transition-colors" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-neon transition-colors" aria-label="Youtube">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4">QUICK LINKS</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigate('/')} className="hover:text-brand-neon transition-colors">HOME</button>
              </li>
              <li>
                <button onClick={() => navigate('/catalogue')} className="hover:text-brand-neon transition-colors">PRODUCT CATALOGUE</button>
              </li>
              <li>
                <button onClick={() => navigate('/recommend')} className="hover:text-brand-neon transition-colors">FITNESS RECS WIZARD</button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    navigate('/');
                    setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100);
                  }} 
                  className="hover:text-brand-neon transition-colors"
                >
                  ABOUT STORE
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin')} className="hover:text-brand-neon transition-colors text-red-500/80 font-semibold">ADMIN PORTAL</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4">POPULAR CATEGORIES</h3>
            <ul className="space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <button 
                    onClick={() => navigate(`/catalogue?category=${cat.name}`)}
                    className="hover:text-brand-neon transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4">STORE CONTACT</h3>
            <div className="flex items-start space-x-3 text-sm">
              <Phone size={18} className="text-brand-neon shrink-0 mt-0.5" />
              <span>{contactPhone}</span>
            </div>
            <div className="flex items-start space-x-3 text-sm">
              <Mail size={18} className="text-brand-neon shrink-0 mt-0.5" />
              <span className="break-all">{contactEmail}</span>
            </div>
            <div className="flex items-start space-x-3 text-sm">
              <MapPin size={18} className="text-brand-neon shrink-0 mt-0.5" />
              <span>{contactAddress}</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-brand-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} PULSE NUTRITION. All Rights Reserved. Not an e-commerce website.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <span className="text-brand-neon font-semibold">● BRANDS IN STOCK</span>
            <span className="text-brand-neon font-semibold">● 100% AUTHENTIC</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
