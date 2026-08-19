import React, { useState } from 'react';
import { ArrowRight, Trophy, Award, MessageSquare } from 'lucide-react';
import {
  getProducts,
  getCmsData,
  getTestimonials,
  getArticles
} from '../services/storeDb';
import { EnquiryModal } from '../components/EnquiryModal';

interface HomeProps {
  navigate: (path: string) => void;
}

export const Home: React.FC<HomeProps> = ({ navigate }) => {
  const [selectedProduct, setSelectedProduct] = useState<{ name: string, brand: string, category: string } | null>(null);

  const cmsData = getCmsData();
  const products = getProducts();
  const testimonials = getTestimonials();
  const articles = getArticles();

  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const bestSellers = products.filter(p => p.bestSeller).slice(0, 4);

  const promoCards = [
    {
      title: 'PURE PROTEIN',
      desc: 'Build, repair, and maintain lean muscle mass with elite isolates and concentrates.',
      image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=400&auto=format&fit=crop',
      category: 'Whey Protein'
    },
    {
      title: 'EXPLOSIVE POWER',
      desc: 'Crush plateaus, enhance fatigue thresholds, and trigger muscle growth with pure Creatine.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400&auto=format&fit=crop',
      category: 'Creatine'
    },
    {
      title: 'HYDRATION & BCAAS',
      desc: 'Promote cellular repair, fuel performance, and recover faster mid-session.',
      image: 'https://images.unsplash.com/photo-1607579107936-e0fca3342084?q=80&w=400&auto=format&fit=crop',
      category: 'BCAA & Aminos'
    }
  ];

  const goals = [
    { name: 'BUILD MUSCLE', desc: 'Protein & Mass Gainers', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop' },
    { name: 'LOSE FAT', desc: 'Isolates & L-Carnitine', image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop' },
    { name: 'PRE-WORKOUT', desc: 'Energy & Nitric Oxide', image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600&auto=format&fit=crop' },
    { name: 'RECOVERY', desc: 'BCAAs & Glutamine', image: 'https://images.unsplash.com/photo-1607579107936-e0fca3342084?q=80&w=600&auto=format&fit=crop' },
    { name: 'STRENGTH', desc: 'Pure Creatine & Blends', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop' },
    { name: 'GENERAL WELLNESS', desc: 'Daily Vitamins & Health', image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=600&auto=format&fit=crop' }
  ];

  const handleGoalClick = (goalName: string) => {
    navigate(`/catalogue?goal=${encodeURIComponent(goalName)}`);
  };

  const handlePromoClick = (categoryName: string) => {
    navigate(`/catalogue?category=${encodeURIComponent(categoryName)}`);
  };

  const getStockColor = (status: string) => {
    switch (status) {
      case 'IN STOCK': return 'bg-[#7CFF3B]/10 text-[#7CFF3B] border-[#7CFF3B]/20';
      case 'LIMITED STOCK': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'OUT OF STOCK': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'COMING SOON': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-brand-border text-brand-grey';
    }
  };

  return (
    <div className="bg-brand-black pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative h-[80vh] min-h-[500px] md:min-h-[600px] w-full flex items-center justify-center overflow-hidden border-b border-brand-border">
        {/* Background Image with Dark Overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src={cmsData.hero.backgroundImage || cmsData.hero.image}
            alt="Gym Atmosphere"
            className="w-full h-full object-cover object-center opacity-40 scale-105 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black/90 via-transparent to-brand-black/95" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl px-4 select-none">
          <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-brand-neon uppercase inline-block mb-3 animate-fade-in">
            ⚡ PREMIUM SPORTS NUTRITION
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight text-white mb-6 uppercase leading-[0.9] select-none animate-slide-up">
            {cmsData.hero.title.split(' ').map((word, i) => (
              <span key={i} className={word.toLowerCase() === 'performance' || word.toLowerCase() === 'fuel' ? 'text-brand-neon text-glow block md:inline' : 'block md:inline mr-4'}>
                {word}{' '}
              </span>
            ))}
          </h1>
          <p className="text-sm md:text-xl text-brand-lightGrey max-w-2xl mx-auto mb-8 font-medium leading-relaxed">
            {cmsData.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/catalogue')}
              className="w-full sm:w-auto bg-brand-neon text-black font-black text-xs py-4 px-8 tracking-widest uppercase hover:bg-brand-neonHover transition-all shadow-[0_0_15px_rgba(124,255,59,0.4)] duration-300"
            >
              EXPLORE CATALOGUE
            </button>
            <button
              onClick={() => navigate('/recommend')}
              className="w-full sm:w-auto border border-brand-border hover:border-brand-neon text-white hover:text-brand-neon font-black text-xs py-4 px-8 tracking-widest uppercase bg-brand-charcoal/50 hover:bg-brand-neon/5 transition-all duration-300"
            >
              GET RECOMMENDATION
            </button>
          </div>
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-widest text-brand-grey uppercase font-bold animate-bounce hidden md:block">
          SCROLL TO EXPLORE ↓
        </div>
      </section>

      {/* 2. PROMOTION / FEATURE CARDS */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promoCards.map((card, idx) => (
            <div
              key={idx}
              className="group relative h-96 border border-brand-border bg-brand-charcoal overflow-hidden flex flex-col justify-end p-6 cursor-pointer"
              onClick={() => handlePromoClick(card.category)}
            >
              <div className="absolute inset-0">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-transparent" />
              </div>
              <div className="relative z-10">
                <span className="text-[10px] font-black tracking-widest text-brand-neon uppercase">FEATURED LINE</span>
                <h3 className="text-2xl font-black text-white mt-1 uppercase">{card.title}</h3>
                <p className="text-xs text-brand-grey mt-2 mb-4 line-clamp-2">{card.desc}</p>
                <div className="inline-flex items-center text-xs font-bold text-brand-neon tracking-widest uppercase">
                  <span>DISCOVER RANGE</span>
                  <ArrowRight size={12} className="ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY GOAL */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 border-t border-brand-border">
        <div className="mb-10 text-center md:text-left">
          <span className="text-xs font-black tracking-widest text-brand-neon uppercase">TARGET TAXONOMY</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-2 uppercase">SHOP BY ATHLETIC GOAL</h2>
          <p className="text-sm text-brand-grey mt-1">Select your core training goal. We\'ll filter the exact formulas built to support it.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {goals.map((goal, idx) => (
            <div
              key={idx}
              onClick={() => handleGoalClick(goal.name)}
              className="group relative h-48 border border-brand-border bg-brand-charcoal overflow-hidden flex flex-col justify-end p-4 cursor-pointer"
            >
              <div className="absolute inset-0">
                <img
                  src={goal.image}
                  alt={goal.name}
                  className="w-full h-full object-cover opacity-20 grayscale group-hover:scale-105 group-hover:opacity-45 group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-brand-charcoal/80" />
              </div>
              <div className="relative z-10 text-center w-full">
                <h4 className="text-sm font-black text-white tracking-widest uppercase leading-tight group-hover:text-brand-neon transition-colors">
                  {goal.name.replace(' ', '\n')}
                </h4>
                <span className="text-[10px] text-brand-grey mt-1 block uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  {goal.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 border-t border-brand-border">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <span className="text-xs font-black tracking-widest text-brand-neon uppercase">HIGH LEVEL RANGE</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-2 uppercase">FEATURED PRODUCTS</h2>
          </div>
          <button
            onClick={() => navigate('/catalogue')}
            className="flex items-center space-x-2 text-xs font-black tracking-widest text-white hover:text-brand-neon transition-colors border border-brand-border px-4 py-2 hover:border-brand-neon"
          >
            <span>VIEW ENTIRE CATALOGUE</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group border border-brand-border bg-brand-charcoal overflow-hidden flex flex-col h-full"
            >
              {/* Product Image */}
              <div
                onClick={() => navigate(`/product/${product.id}`)}
                className="relative aspect-square w-full bg-brand-black overflow-hidden cursor-pointer flex items-center justify-center p-4 border-b border-brand-border"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <span className={`absolute top-3 left-3 text-[9px] font-black px-2 py-0.5 border rounded-full uppercase tracking-wider ${getStockColor(product.availability)}`}>
                  {product.availability}
                </span>
              </div>

              {/* Product Info */}
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[10px] font-bold text-brand-grey tracking-widest uppercase">{product.brand}</span>
                <h3
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="text-lg font-black text-white mt-1 cursor-pointer hover:text-brand-neon transition-colors truncate"
                >
                  {product.name}
                </h3>
                <p className="text-xs text-brand-grey mt-2 line-clamp-2 flex-1">{product.shortDescription}</p>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 mt-5">
                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="w-full bg-brand-black border border-brand-border text-white text-[10px] font-black py-2.5 tracking-widest uppercase hover:border-brand-neon hover:text-brand-neon transition-all text-center"
                  >
                    DETAILS
                  </button>
                  <button
                    onClick={() => setSelectedProduct({
                      name: product.name,
                      brand: product.brand,
                      category: product.category
                    })}
                    className="w-full bg-brand-neon text-black text-[10px] font-black py-2.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all text-center"
                  >
                    ENQUIRE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LEAD GENERATION CTA */}
      <section className="bg-brand-charcoal border-y border-brand-border py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex p-3 bg-brand-neon/5 border border-brand-neon/20 rounded-full mb-4">
            <Trophy size={32} className="text-brand-neon animate-pulse" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            NOT SURE WHAT SUPPLEMENTS YOU NEED?
          </h2>
          <p className="text-sm md:text-base text-brand-grey max-w-2xl mx-auto mb-8 leading-relaxed">
            Every body is built differently. Share your fitness goals, level of experience, and budget, and our expert coaches will recommend the exact stack built for your biochemistry.
          </p>
          <button
            onClick={() => navigate('/recommend')}
            className="bg-brand-neon text-black font-black text-xs py-4 px-10 tracking-widest uppercase hover:bg-brand-neonHover transition-all shadow-[0_0_15px_rgba(124,255,59,0.3)] duration-300"
          >
            START FIT-GOAL RECOMMENDATION WIZARD
          </button>
        </div>
      </section>

      {/* 6. BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center md:text-left mb-10">
          <span className="text-xs font-black tracking-widest text-brand-neon uppercase">COMMUNITY TRUSTED</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-2 uppercase">BEST SELLERS</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <div
              key={product.id}
              className="group border border-brand-border bg-brand-charcoal overflow-hidden flex flex-col h-full"
            >
              {/* Product Image */}
              <div
                onClick={() => navigate(`/product/${product.id}`)}
                className="relative aspect-square w-full bg-brand-black overflow-hidden cursor-pointer flex items-center justify-center p-4 border-b border-brand-border"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <span className={`absolute top-3 left-3 text-[9px] font-black px-2 py-0.5 border rounded-full uppercase tracking-wider ${getStockColor(product.availability)}`}>
                  {product.availability}
                </span>
              </div>

              {/* Product Info */}
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[10px] font-bold text-brand-grey tracking-widest uppercase">{product.brand}</span>
                <h3
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="text-lg font-black text-white mt-1 cursor-pointer hover:text-brand-neon transition-colors truncate"
                >
                  {product.name}
                </h3>
                <p className="text-xs text-brand-grey mt-2 line-clamp-2 flex-1">{product.shortDescription}</p>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 mt-5">
                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="w-full bg-brand-black border border-brand-border text-white text-[10px] font-black py-2.5 tracking-widest uppercase hover:border-brand-neon hover:text-brand-neon transition-all text-center"
                  >
                    DETAILS
                  </button>
                  <button
                    onClick={() => setSelectedProduct({
                      name: product.name,
                      brand: product.brand,
                      category: product.category
                    })}
                    className="w-full bg-brand-neon text-black text-[10px] font-black py-2.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all text-center"
                  >
                    ENQUIRE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. WHY CHOOSE US (ABOUT SECTION) */}
      <section id="about" className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 border-t border-brand-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-black tracking-widest text-brand-neon uppercase">ATHLETIC INTEGRITY</span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase leading-tight">
              YOUR TRUSTED SPORTS NUTRITION PARTNER.
            </h2>
            <p className="text-sm text-brand-grey leading-relaxed">
              We started Pulse Nutrition because the fitness market is flooded with counterfeit products and mislabelled formulas. Our philosophy is absolute transparency. We do not behave like simple warehouse dropshippers.
            </p>
            <p className="text-sm text-brand-grey leading-relaxed">
              We stock only verified global brands with traceable batch numbers, certified direct imports, and full testing clearance. We are coaches, athletes, and trainers helping you achieve concrete physical results.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 border border-brand-neon/20 bg-brand-neon/5 text-brand-neon rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z" /><path d="m9 12 2 2 4-4" /></svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">100% AUTHENTIC</h4>
                  <p className="text-[11px] text-brand-grey mt-0.5">Traceable batch codes and verified import partners.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-2 border border-brand-neon/20 bg-brand-neon/5 text-brand-neon rounded">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">EXPERT ADVICE</h4>
                  <p className="text-[11px] text-brand-grey mt-0.5">Get guidance based on real biochemistry and training.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical / Visual banner side */}
          <div className="relative h-64 sm:h-96 border border-brand-border bg-brand-charcoal overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop"
              alt="Athlete training"
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 grayscale"
            />
            <div className="absolute inset-0 bg-brand-black/35" />
            <div className="absolute bottom-4 left-4 right-4 p-4 sm:bottom-6 sm:left-6 sm:right-6 sm:p-6 border border-brand-border/40 bg-brand-black/90 backdrop-blur-md">
              <span className="text-[9px] font-black text-brand-neon tracking-widest uppercase">QUALITY ASSURED</span>
              <h3 className="text-base sm:text-lg font-black text-white mt-1 uppercase">IMPORTS REGISTERED</h3>
              <p className="text-[10px] sm:text-xs text-brand-grey mt-1">Every tub sold contains a security hologram check code to verify directly with brands like ON, Dymatize and MuscleTech.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="bg-brand-charcoal border-y border-brand-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-black tracking-widest text-brand-neon uppercase">ATHLETE STORIES</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-2 uppercase">VERIFIED TESTIMONIALS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="border border-brand-border bg-brand-black p-6 flex flex-col">
                <div className="flex items-center space-x-1 mb-4 text-brand-neon">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-sm">★</span>
                  ))}
                </div>
                <p className="text-xs text-brand-grey leading-relaxed flex-1 italic">
                  "{t.comment}"
                </p>
                <div className="flex items-center space-x-3 mt-6 border-t border-brand-border pt-4">
                  {t.image ? (
                    <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-brand-border flex items-center justify-center text-xs font-bold text-white">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">{t.name}</h4>
                    <span className="text-[10px] text-brand-neon font-semibold uppercase">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FITNESS ARTICLES */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-black tracking-widest text-brand-neon uppercase">KNOWLEDGE BASE</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-2 uppercase">FITNESS & SCIENCE ARTICLES</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art) => (
            <div key={art.id} className="group border border-brand-border bg-brand-charcoal overflow-hidden flex flex-col h-full">
              <div className="relative aspect-video w-full overflow-hidden bg-brand-black">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-3 left-3 bg-brand-black/80 text-[9px] font-black text-brand-neon border border-brand-border/40 px-2 py-0.5 uppercase tracking-wider">
                  {art.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-[9px] text-brand-grey font-bold tracking-widest uppercase">{art.date} • {art.readTime}</span>
                <h3 className="text-base font-black text-white mt-2 group-hover:text-brand-neon transition-colors leading-snug uppercase line-clamp-2">
                  {art.title}
                </h3>
                <p className="text-xs text-brand-grey mt-2 line-clamp-2 flex-1">{art.excerpt}</p>
                <div
                  onClick={() => navigate('/catalogue')} // redirects to catalogue (as a general view)
                  className="inline-flex items-center text-[10px] font-black tracking-widest text-white hover:text-brand-neon uppercase mt-4 cursor-pointer"
                >
                  <span>BROWSE PRODUCT FIT</span>
                  <ArrowRight size={12} className="ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. CONTACT / QUICK DIRECT LINK */}
      <section id="contact" className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 border-t border-brand-border text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="text-xs font-black tracking-widest text-brand-neon uppercase">VISIT OUR STORES</span>
          <h2 className="text-2xl font-black text-white uppercase">NEED IMMEDIATE ASSISTANCE?</h2>
          <p className="text-xs text-brand-grey">
            Want to see physical tubs? Click below to start a live chat on WhatsApp with our store manager in real-time.
          </p>
          <a
            href={`https://wa.me/${cmsData.settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi Pulse Nutrition, I would like to check current store timings and supplement stock details.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#25D366] text-white text-xs font-black py-3 px-8 tracking-widest uppercase hover:bg-[#20ba56] transition-all duration-300"
          >
            <MessageSquare size={16} />
            <span>CHAT ON WHATSAPP</span>
          </a>
        </div>
      </section>

      {/* Enquiry Modal */}
      {selectedProduct && (
        <EnquiryModal
          isOpen={true}
          productName={selectedProduct.name}
          brandName={selectedProduct.brand}
          categoryName={selectedProduct.category}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};
