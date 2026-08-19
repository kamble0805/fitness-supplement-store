import React, { useState, useEffect } from 'react';
import { Search, Filter, X, Tag } from 'lucide-react';
import {
  getProducts,
  getCategories,
  getBrands
} from '../services/storeDb';
import type { Product, FitnessGoal, AvailabilityStatus } from '../types/store';
import { EnquiryModal } from '../components/EnquiryModal';

interface CatalogueProps {
  navigate: (path: string) => void;
}

export const Catalogue: React.FC<CatalogueProps> = ({ navigate }) => {
  const allProducts = getProducts();
  const allCategories = getCategories();
  const allBrands = getBrands();

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Enquiry modal state
  const [selectedProductForEnquiry, setSelectedProductForEnquiry] = useState<Product | null>(null);

  // Parse URL search parameters on load / pathname change
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);

    const catParam = searchParams.get('category');
    setSelectedCategory(catParam || '');

    const goalParam = searchParams.get('goal');
    setSelectedGoal(goalParam || '');

    const brandParam = searchParams.get('brand');
    setSelectedBrand(brandParam || '');
  }, [window.location.search]);

  // Apply filters
  const filteredProducts = allProducts.filter((product) => {
    // Search match
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Category match
    const matchesCategory = selectedCategory ? product.category === selectedCategory : true;

    // Brand match
    const matchesBrand = selectedBrand ? product.brand === selectedBrand : true;

    // Goal match
    const matchesGoal = selectedGoal ? product.goals.includes(selectedGoal as FitnessGoal) : true;

    // Availability match
    const matchesAvailability = selectedAvailability ? product.availability === selectedAvailability : true;

    // Size match
    const matchesSize = selectedSize ? product.sizes.includes(selectedSize) : true;

    return matchesSearch && matchesCategory && matchesBrand && matchesGoal && matchesAvailability && matchesSize;
  });

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrand('');
    setSelectedGoal('');
    setSelectedAvailability('');
    setSelectedSize('');
    navigate('/catalogue'); // clear query parameters
  };

  const getStockBadgeClass = (status: AvailabilityStatus) => {
    switch (status) {
      case 'IN STOCK': return 'bg-[#7CFF3B]/10 text-[#7CFF3B] border-[#7CFF3B]/20';
      case 'LIMITED STOCK': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'OUT OF STOCK': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'COMING SOON': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    }
  };

  // Collect all unique sizes for filter
  const allSizes = Array.from(new Set(allProducts.flatMap(p => p.sizes)));

  const goalsList: FitnessGoal[] = [
    'BUILD MUSCLE',
    'LOSE FAT',
    'PRE-WORKOUT',
    'RECOVERY',
    'STRENGTH',
    'ENDURANCE',
    'GENERAL WELLNESS'
  ];

  return (
    <div className="bg-brand-black min-h-screen text-white">
      {/* Header Banner */}
      <section className="bg-brand-charcoal border-b border-brand-border py-12 px-4 select-none">
        <div className="max-w-7xl mx-auto text-center md:text-left">
          <span className="text-xs font-black tracking-widest text-brand-neon uppercase">STORE DIRECTORY</span>
          <h1 className="text-4xl md:text-6xl font-black text-white mt-1 uppercase tracking-tight">PRODUCT CATALOGUE</h1>
          <p className="text-xs md:text-sm text-brand-grey mt-2">
            No shopping cart. No online checkout. 100% authentic international supplement stock available immediately at store.
          </p>
        </div>
      </section>

      {/* Main Layout Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* 1. FILTER SIDEBAR (DESKTOP) */}
          <aside className="hidden lg:block w-64 shrink-0 bg-brand-charcoal border border-brand-border p-6 h-fit sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-brand-border mb-6">
              <span className="text-sm font-black tracking-widest uppercase">FILTERS</span>
              <button
                onClick={clearAllFilters}
                className="text-[10px] font-black text-brand-neon hover:text-brand-neonHover uppercase tracking-wider"
              >
                RESET ALL
              </button>
            </div>

            {/* Filter: Category */}
            <div className="mb-6">
              <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-3">CATEGORY</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left text-xs py-1 px-2 rounded-sm transition-all ${selectedCategory === '' ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                    }`}
                >
                  All Categories
                </button>
                {allCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`w-full text-left text-xs py-1 px-2 rounded-sm transition-all truncate block ${selectedCategory === cat.name ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                      }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter: Brand */}
            <div className="mb-6">
              <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-3">BRAND</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedBrand('')}
                  className={`w-full text-left text-xs py-1 px-2 rounded-sm transition-all ${selectedBrand === '' ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                    }`}
                >
                  All Brands
                </button>
                {allBrands.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBrand(b.name)}
                    className={`w-full text-left text-xs py-1 px-2 rounded-sm transition-all truncate block ${selectedBrand === b.name ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                      }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter: Goal */}
            <div className="mb-6">
              <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-3">FITNESS GOAL</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedGoal('')}
                  className={`w-full text-left text-xs py-1 px-2 rounded-sm transition-all ${selectedGoal === '' ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                    }`}
                >
                  All Goals
                </button>
                {goalsList.map((goal) => (
                  <button
                    key={goal}
                    onClick={() => setSelectedGoal(goal)}
                    className={`w-full text-left text-xs py-1 px-2 rounded-sm transition-all truncate block ${selectedGoal === goal ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                      }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter: Availability */}
            <div className="mb-6">
              <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-3">AVAILABILITY</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedAvailability('')}
                  className={`w-full text-left text-xs py-1 px-2 rounded-sm transition-all ${selectedAvailability === '' ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                    }`}
                >
                  All Statuses
                </button>
                {['IN STOCK', 'LIMITED STOCK', 'OUT OF STOCK', 'COMING SOON'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedAvailability(status)}
                    className={`w-full text-left text-xs py-1 px-2 rounded-sm transition-all truncate block ${selectedAvailability === status ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                      }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter: Sizes */}
            <div>
              <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-3">SIZES</h4>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedSize('')}
                  className={`py-1 px-2.5 text-[10px] font-bold border transition-all ${selectedSize === '' ? 'border-brand-neon text-brand-neon bg-brand-neon/5' : 'border-brand-border text-brand-grey hover:text-white font-sans'
                    }`}
                >
                  ALL
                </button>
                {allSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-1 px-2.5 text-[10px] font-bold border transition-all ${selectedSize === size ? 'border-brand-neon text-brand-neon bg-brand-neon/5' : 'border-brand-border text-brand-grey hover:text-white font-sans'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* 2. RESULTS CONTAINER */}
          <main className="flex-1">
            {/* Top Toolbar (Search and Mobile Filters Toggle) */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              {/* Search input */}
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-grey" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-brand-charcoal border border-brand-border rounded-none pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:border-brand-neon transition-all"
                  placeholder="Search supplements, brands, descriptions, categories..."
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-grey hover:text-white"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Mobile filter button */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center justify-center space-x-2 border border-brand-border bg-brand-charcoal text-white text-xs font-black py-3 px-6 tracking-widest uppercase hover:border-brand-neon"
              >
                <Filter size={16} />
                <span>FILTERS</span>
              </button>
            </div>

            {/* Active Tags Overview */}
            {(selectedCategory || selectedBrand || selectedGoal || selectedAvailability || selectedSize) && (
              <div className="flex flex-wrap gap-2 items-center mb-6 py-2 border-y border-brand-border/40">
                <span className="text-[10px] font-bold text-brand-grey uppercase tracking-wider mr-1">ACTIVE FILTERS:</span>

                {selectedCategory && (
                  <span className="inline-flex items-center space-x-1 bg-brand-charcoal border border-brand-border text-xs px-2.5 py-1 text-white">
                    <span>Category: {selectedCategory}</span>
                    <button onClick={() => setSelectedCategory('')}><X size={12} className="hover:text-brand-neon" /></button>
                  </span>
                )}
                {selectedBrand && (
                  <span className="inline-flex items-center space-x-1 bg-brand-charcoal border border-brand-border text-xs px-2.5 py-1 text-white">
                    <span>Brand: {selectedBrand}</span>
                    <button onClick={() => setSelectedBrand('')}><X size={12} className="hover:text-brand-neon" /></button>
                  </span>
                )}
                {selectedGoal && (
                  <span className="inline-flex items-center space-x-1 bg-brand-charcoal border border-brand-border text-xs px-2.5 py-1 text-white">
                    <span>Goal: {selectedGoal}</span>
                    <button onClick={() => setSelectedGoal('')}><X size={12} className="hover:text-brand-neon" /></button>
                  </span>
                )}
                {selectedAvailability && (
                  <span className="inline-flex items-center space-x-1 bg-brand-charcoal border border-brand-border text-xs px-2.5 py-1 text-white">
                    <span>Stock: {selectedAvailability}</span>
                    <button onClick={() => setSelectedAvailability('')}><X size={12} className="hover:text-brand-neon" /></button>
                  </span>
                )}
                {selectedSize && (
                  <span className="inline-flex items-center space-x-1 bg-brand-charcoal border border-brand-border text-xs px-2.5 py-1 text-white">
                    <span>Size: {selectedSize}</span>
                    <button onClick={() => setSelectedSize('')}><X size={12} className="hover:text-brand-neon" /></button>
                  </span>
                )}

                <button
                  onClick={clearAllFilters}
                  className="text-[10px] font-black text-brand-neon hover:underline uppercase tracking-wider ml-auto"
                >
                  CLEAR ALL
                </button>
              </div>
            )}

            {/* Results Count */}
            <div className="text-xs text-brand-grey mb-6 flex justify-between items-center">
              <span>SHOWING {filteredProducts.length} OF {allProducts.length} PRODUCTS</span>
              {filteredProducts.length === 0 && <span className="text-red-500 font-bold">Try adjusting filters</span>}
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group border border-brand-border bg-brand-charcoal overflow-hidden flex flex-col h-full hover:border-brand-border transition-colors"
                  >
                    {/* Product Image Box */}
                    <div
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="relative aspect-square w-full bg-brand-black overflow-hidden cursor-pointer flex items-center justify-center p-4 border-b border-brand-border"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className={`absolute top-3 left-3 text-[9px] font-black px-2.5 py-0.5 border rounded-full uppercase tracking-wider ${getStockBadgeClass(product.availability)}`}>
                        {product.availability}
                      </span>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-[10px] font-bold text-brand-grey tracking-widest uppercase">{product.brand}</span>
                      <h3
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="text-lg font-black text-white mt-1 cursor-pointer hover:text-brand-neon transition-colors truncate"
                      >
                        {product.name}
                      </h3>

                      {/* Short Specifications snippet */}
                      <div className="flex flex-wrap gap-1 mt-2 mb-3">
                        <span className="bg-brand-black text-[9px] text-brand-grey border border-brand-border px-2 py-0.5 uppercase tracking-wider">{product.category}</span>
                        {product.sizes.slice(0, 2).map((s) => (
                          <span key={s} className="bg-brand-black text-[9px] text-brand-grey border border-brand-border px-2 py-0.5 uppercase tracking-wider">{s}</span>
                        ))}
                      </div>

                      <p className="text-xs text-brand-grey line-clamp-2 flex-1 mt-1 leading-relaxed">{product.shortDescription}</p>

                      {/* Actions */}
                      <div className="grid grid-cols-2 gap-2 mt-5">
                        <button
                          onClick={() => navigate(`/product/${product.id}`)}
                          className="w-full bg-brand-black border border-brand-border text-white text-[10px] font-black py-2.5 tracking-widest uppercase hover:border-brand-neon hover:text-brand-neon transition-all"
                        >
                          VIEW DETAILS
                        </button>
                        <button
                          onClick={() => setSelectedProductForEnquiry(product)}
                          className="w-full bg-brand-neon text-black text-[10px] font-black py-2.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all shadow-[0_0_8px_rgba(124,255,59,0.2)]"
                        >
                          ENQUIRE
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center border border-brand-border bg-brand-charcoal">
                <Tag size={40} className="text-brand-grey mx-auto mb-4" />
                <h3 className="text-xl font-black text-white uppercase tracking-tight">NO PRODUCTS MATCH FILTERS</h3>
                <p className="text-sm text-brand-grey mt-2 max-w-sm mx-auto">
                  Try clearing some categories, brands, or search terms to browse the full directory.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-brand-neon text-black font-black text-xs py-3 px-6 tracking-widest uppercase mt-6 hover:bg-brand-neonHover transition-all"
                >
                  RESET DIRECTORY
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* 3. MOBILE FILTERS OVERLAY */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 bg-black/90 lg:hidden flex justify-end">
          <div className="w-80 bg-brand-charcoal h-full p-6 border-l border-brand-border overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-brand-border mb-6">
              <span className="text-sm font-black tracking-widest uppercase">FILTERS</span>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="text-brand-grey hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Mobile filters sections */}
            <div className="flex-1 space-y-6">
              {/* Category */}
              <div>
                <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-3">CATEGORY</h4>
                <div className="space-y-2">
                  {['', ...allCategories.map(c => c.name)].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left text-xs py-2 px-3 rounded-sm transition-all truncate block ${selectedCategory === cat ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                        }`}
                    >
                      {cat === '' ? 'All Categories' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div>
                <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-3">BRAND</h4>
                <div className="space-y-2">
                  {['', ...allBrands.map(b => b.name)].map((b) => (
                    <button
                      key={b}
                      onClick={() => setSelectedBrand(b)}
                      className={`w-full text-left text-xs py-2 px-3 rounded-sm transition-all truncate block ${selectedBrand === b ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                        }`}
                    >
                      {b === '' ? 'All Brands' : b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Goal */}
              <div>
                <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-3">FITNESS GOAL</h4>
                <div className="space-y-2">
                  {['', ...goalsList].map((goal) => (
                    <button
                      key={goal}
                      onClick={() => setSelectedGoal(goal)}
                      className={`w-full text-left text-xs py-2 px-3 rounded-sm transition-all truncate block ${selectedGoal === goal ? 'bg-brand-neon/10 text-brand-neon font-bold' : 'text-brand-grey hover:text-white'
                        }`}
                    >
                      {goal === '' ? 'All Goals' : goal}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions for Mobile */}
            <div className="border-t border-brand-border pt-4 mt-6 space-y-2">
              <button
                onClick={() => {
                  clearAllFilters();
                  setShowMobileFilters(false);
                }}
                className="w-full bg-brand-black text-white font-bold text-xs py-3 tracking-widest uppercase hover:bg-brand-border transition-all"
              >
                RESET ALL
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-brand-neon text-black font-black text-xs py-3 tracking-widest uppercase hover:bg-brand-neonHover transition-all"
              >
                APPLY FILTERS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enquiry Modal */}
      {selectedProductForEnquiry && (
        <EnquiryModal
          isOpen={true}
          productName={selectedProductForEnquiry.name}
          brandName={selectedProductForEnquiry.brand}
          categoryName={selectedProductForEnquiry.category}
          onClose={() => setSelectedProductForEnquiry(null)}
        />
      )}
    </div>
  );
};
