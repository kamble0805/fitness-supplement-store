import React, { useState, useEffect } from 'react';
import { ArrowLeft, MessageSquare, CheckCircle2, ShoppingBag } from 'lucide-react';
import { getProductById, getProducts, getCmsData } from '../services/storeDb';
import type { Product, AvailabilityStatus } from '../types/store';
import { EnquiryModal } from '../components/EnquiryModal';

interface ProductDetailsProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ currentPath, navigate }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  const cmsData = getCmsData();

  useEffect(() => {
    // Parse product ID from path, e.g. "/product/prod-1"
    const pathParts = currentPath.split('/product/');
    if (pathParts.length > 1) {
      const productId = pathParts[1].split('?')[0]; // strip query parameters
      const foundProduct = getProductById(productId);
      if (foundProduct) {
        setProduct(foundProduct);
        setSelectedSize(foundProduct.sizes[0] || '');
        setSelectedFlavor(foundProduct.flavors[0] || '');

        // Fetch related products of same category
        const allProducts = getProducts();
        const related = allProducts
          .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
          .slice(0, 4);
        setRelatedProducts(related);
      } else {
        setProduct(null);
      }
    }
  }, [currentPath]);

  if (!product) {
    return (
      <div className="bg-brand-black min-h-screen flex flex-col items-center justify-center text-white px-4">
        <h2 className="text-2xl font-black uppercase tracking-tight">PRODUCT NOT FOUND</h2>
        <p className="text-sm text-brand-grey mt-2">The supplement you are looking for does not exist or has been disabled.</p>
        <button
          onClick={() => navigate('/catalogue')}
          className="bg-brand-neon text-black font-black text-xs py-3 px-6 tracking-widest uppercase mt-6 hover:bg-brand-neonHover transition-all"
        >
          RETURN TO CATALOGUE
        </button>
      </div>
    );
  }

  const getStockBadgeColor = (status: AvailabilityStatus) => {
    switch (status) {
      case 'IN STOCK': return 'bg-[#7CFF3B]/10 text-[#7CFF3B] border-[#7CFF3B]/20';
      case 'LIMITED STOCK': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'OUT OF STOCK': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'COMING SOON': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    }
  };

  const handleWhatsAppEnquiry = () => {
    const waNum = cmsData.settings.whatsappNumber.replace(/[^0-9]/g, '');
    const message = `Hi Pulse Nutrition, I'm checking availability for *${product.brand} ${product.name}*.\n\n*Selected Size:* ${selectedSize}\n*Selected Flavor:* ${selectedFlavor}\nIs this in stock at the store?`;
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-brand-black min-h-screen text-white pb-24">
      {/* 1. BACK BAR */}
      <section className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/catalogue')}
          className="flex items-center space-x-2 text-xs font-black tracking-widest text-brand-grey hover:text-white uppercase transition-colors"
        >
          <ArrowLeft size={16} />
          <span>BACK TO CATALOGUE</span>
        </button>
      </section>

      {/* 2. CORE INFO SPLIT CONTAINER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Image box */}
        <div className="border border-brand-border bg-brand-charcoal p-8 flex items-center justify-center h-[450px] lg:h-[550px] relative select-none">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-500"
          />
          <span className={`absolute top-4 left-4 text-xs font-black px-3 py-1 border rounded-full uppercase tracking-wider ${getStockBadgeColor(product.availability)}`}>
            {product.availability}
          </span>
        </div>

        {/* Right Column: Descriptions & Actions */}
        <div className="flex flex-col">
          {/* Category & Brand tags */}
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-xs font-black tracking-widest text-brand-neon uppercase">{product.brand}</span>
            <span className="text-brand-border">•</span>
            <span className="bg-brand-charcoal text-[10px] text-brand-grey border border-brand-border px-2 py-0.5 uppercase tracking-wider">{product.category}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 select-none leading-none">
            {product.name}
          </h1>

          <p className="text-sm text-brand-grey leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Size Selectors */}
          <div className="mb-6 border-t border-brand-border/60 pt-6">
            <h3 className="text-xs font-bold tracking-widest text-white uppercase mb-3">SELECT SIZE:</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 px-4 text-xs font-bold border transition-all ${selectedSize === size
                      ? 'border-brand-neon text-brand-neon bg-brand-neon/5'
                      : 'border-brand-border text-brand-grey hover:text-white bg-brand-charcoal'
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Flavor Selectors */}
          {product.flavors.length > 0 && product.flavors[0] !== 'Unflavored' && (
            <div className="mb-8">
              <h3 className="text-xs font-bold tracking-widest text-white uppercase mb-3">SELECT FLAVOR:</h3>
              <div className="flex flex-wrap gap-2">
                {product.flavors.map((flavor) => (
                  <button
                    key={flavor}
                    onClick={() => setSelectedFlavor(flavor)}
                    className={`py-2 px-4 text-xs font-bold border transition-all ${selectedFlavor === flavor
                        ? 'border-brand-neon text-brand-neon bg-brand-neon/5'
                        : 'border-brand-border text-brand-grey hover:text-white bg-brand-charcoal'
                      }`}
                  >
                    {flavor}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Business Policy Note (NO CHECKOUT/CART) */}
          <div className="bg-brand-charcoal border border-brand-border p-4 mb-8 flex items-start space-x-3 text-xs text-brand-grey">
            <ShoppingBag size={18} className="text-brand-neon shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white uppercase tracking-wider block">IMPORTANT NOTIFICATION</span>
              This is a digital product directory. To secure this item, submit an enquiry or chat directly via WhatsApp. We do not support online payment flows to safeguard customer authenticity.
            </div>
          </div>

          {/* Core Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
            {/* Action 1: Form Enquiry */}
            <button
              onClick={() => setShowEnquiryModal(true)}
              className="bg-brand-charcoal border border-brand-border hover:border-brand-neon text-white hover:text-brand-neon font-black text-xs py-4 px-8 tracking-widest uppercase transition-all duration-300"
            >
              ENQUIRE ABOUT PRODUCT
            </button>

            {/* Action 2: WhatsApp direct */}
            <button
              onClick={handleWhatsAppEnquiry}
              className="bg-brand-neon text-black font-black text-xs py-4 px-8 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(124,255,59,0.3)] duration-300"
            >
              <MessageSquare size={16} />
              <span>CHECK AVAILABILITY</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT HIGHLIGHTS & BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-brand-border/60 mt-16">
        {/* Left: Benefits bullet list */}
        <div>
          <span className="text-xs font-black tracking-widest text-brand-neon uppercase">KEY ADVANTAGES</span>
          <h2 className="text-2xl font-black text-white uppercase mt-1 mb-6">PRODUCT BENEFITS</h2>
          <div className="space-y-4">
            {product.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-sm text-brand-grey leading-relaxed">
                <CheckCircle2 size={18} className="text-brand-neon shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Technical Highlights */}
        <div>
          <span className="text-xs font-black tracking-widest text-brand-neon uppercase">SPECIFICATIONS</span>
          <h2 className="text-2xl font-black text-white uppercase mt-1 mb-6">FORMULA HIGHLIGHTS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {product.highlights.map((highlight, idx) => (
              <div key={idx} className="border border-brand-border bg-brand-charcoal p-4 flex flex-col justify-center">
                <span className="text-[10px] font-bold text-brand-grey uppercase tracking-wider">ELEMENT #{idx + 1}</span>
                <span className="text-sm font-black text-white mt-1 uppercase">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-brand-border/60 pt-16">
          <div className="text-center md:text-left mb-10">
            <span className="text-xs font-black tracking-widest text-brand-neon uppercase">SAME LINE RANGE</span>
            <h2 className="text-3xl font-black text-white uppercase mt-1">RELATED PRODUCTS</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                className="group border border-brand-border bg-brand-charcoal overflow-hidden flex flex-col h-full"
              >
                {/* Related Image */}
                <div
                  onClick={() => navigate(`/product/${p.id}`)}
                  className="relative aspect-square w-full bg-brand-black overflow-hidden cursor-pointer flex items-center justify-center p-4 border-b border-brand-border"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className={`absolute top-3 left-3 text-[9px] font-black px-2 py-0.5 border rounded-full uppercase tracking-wider ${getStockBadgeColor(p.availability)}`}>
                    {p.availability}
                  </span>
                </div>

                {/* Related Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[10px] font-bold text-brand-grey tracking-widest uppercase">{p.brand}</span>
                  <h3
                    onClick={() => navigate(`/product/${p.id}`)}
                    className="text-base font-black text-white mt-1 cursor-pointer hover:text-brand-neon transition-colors truncate"
                  >
                    {p.name}
                  </h3>
                  <p className="text-xs text-brand-grey line-clamp-2 mt-2 flex-1">{p.shortDescription}</p>

                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <button
                      onClick={() => navigate(`/product/${p.id}`)}
                      className="w-full bg-brand-black border border-brand-border text-white text-[10px] font-black py-2 tracking-widest uppercase hover:border-brand-neon hover:text-brand-neon transition-all text-center"
                    >
                      DETAILS
                    </button>
                    <button
                      onClick={() => {
                        setProduct(p);
                        navigate(`/product/${p.id}`);
                      }}
                      className="w-full bg-brand-neon text-black text-[10px] font-black py-2 tracking-widest uppercase hover:bg-brand-neonHover transition-all text-center"
                    >
                      VIEW
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Auth verification shield */}
      <section className="max-w-xl mx-auto px-4 mt-20 text-center text-xs text-brand-grey">
        <div className="inline-flex p-2 bg-brand-charcoal border border-brand-border rounded mb-3 text-brand-neon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z" /><path d="m9 12 2 2 4-4" /></svg>
        </div>
        <p className="font-bold text-white uppercase tracking-wider">GUARANTEED GENUINE PRODUCTS</p>
        <p className="mt-1">All products in our catalogue are sourced directly from authorized importers and come with batch codes and authentication marks.</p>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={showEnquiryModal}
        productName={product.name}
        brandName={product.brand}
        categoryName={product.category}
        onClose={() => setShowEnquiryModal(false)}
      />
    </div>
  );
};
