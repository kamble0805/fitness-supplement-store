import type { Product, Category, Brand, Lead, Testimonial, Article, CmsData, LeadStatus, LeadNote, LeadActivity } from '../types/store';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_CATEGORIES, 
  INITIAL_BRANDS, 
  INITIAL_LEADS, 
  INITIAL_TESTIMONIALS, 
  INITIAL_ARTICLES, 
  DEFAULT_CMS_DATA 
} from '../db/mockData';

const KEYS = {
  PRODUCTS: 'pulse_db_products',
  CATEGORIES: 'pulse_db_categories',
  BRANDS: 'pulse_db_brands',
  LEADS: 'pulse_db_leads',
  TESTIMONIALS: 'pulse_db_testimonials',
  ARTICLES: 'pulse_db_articles',
  CMS: 'pulse_db_cms'
};

// Seed database on first load
export const initDb = (): void => {
  if (!localStorage.getItem(KEYS.PRODUCTS)) {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
  }
  if (!localStorage.getItem(KEYS.CATEGORIES)) {
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
  }
  if (!localStorage.getItem(KEYS.BRANDS)) {
    localStorage.setItem(KEYS.BRANDS, JSON.stringify(INITIAL_BRANDS));
  }
  if (!localStorage.getItem(KEYS.LEADS)) {
    localStorage.setItem(KEYS.LEADS, JSON.stringify(INITIAL_LEADS));
  }
  if (!localStorage.getItem(KEYS.TESTIMONIALS)) {
    localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(INITIAL_TESTIMONIALS));
  }
  if (!localStorage.getItem(KEYS.ARTICLES)) {
    localStorage.setItem(KEYS.ARTICLES, JSON.stringify(INITIAL_ARTICLES));
  }
  if (!localStorage.getItem(KEYS.CMS)) {
    localStorage.setItem(KEYS.CMS, JSON.stringify(DEFAULT_CMS_DATA));
  }
};

// Initialize DB immediately
initDb();

const getFromStorage = <T>(key: string): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : ([] as unknown as T);
};

const saveToStorage = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// --- PRODUCTS ---
export const getProducts = (): Product[] => {
  return getFromStorage<Product[]>(KEYS.PRODUCTS).sort((a, b) => a.displayOrder - b.displayOrder);
};

export const getProductById = (id: string): Product | undefined => {
  return getProducts().find(p => p.id === id);
};

export const saveProduct = (product: Omit<Product, 'id'> & { id?: string }): Product => {
  const products = getProducts();
  let finalProduct: Product;
  
  if (product.id) {
    // Update
    const idx = products.findIndex(p => p.id === product.id);
    finalProduct = { ...products[idx], ...product } as Product;
    products[idx] = finalProduct;
  } else {
    // Create
    finalProduct = {
      ...product,
      id: `prod-${Date.now()}`,
      displayOrder: products.length + 1
    } as Product;
    products.push(finalProduct);
  }
  
  saveToStorage(KEYS.PRODUCTS, products);
  return finalProduct;
};

export const deleteProduct = (id: string): void => {
  const products = getProducts().filter(p => p.id !== id);
  saveToStorage(KEYS.PRODUCTS, products);
};

// --- CATEGORIES ---
export const getCategories = (): Category[] => {
  return getFromStorage<Category[]>(KEYS.CATEGORIES);
};

export const saveCategory = (category: Omit<Category, 'id'> & { id?: string }): Category => {
  const categories = getCategories();
  let finalCategory: Category;

  if (category.id) {
    const idx = categories.findIndex(c => c.id === category.id);
    finalCategory = { ...categories[idx], ...category } as Category;
    categories[idx] = finalCategory;
  } else {
    finalCategory = {
      ...category,
      id: `cat-${Date.now()}`
    } as Category;
    categories.push(finalCategory);
  }

  saveToStorage(KEYS.CATEGORIES, categories);
  return finalCategory;
};

export const deleteCategory = (id: string): void => {
  const categories = getCategories().filter(c => c.id !== id);
  saveToStorage(KEYS.CATEGORIES, categories);
};

// --- BRANDS ---
export const getBrands = (): Brand[] => {
  return getFromStorage<Brand[]>(KEYS.BRANDS);
};

export const saveBrand = (brand: Omit<Brand, 'id'> & { id?: string }): Brand => {
  const brands = getBrands();
  let finalBrand: Brand;

  if (brand.id) {
    const idx = brands.findIndex(b => b.id === brand.id);
    finalBrand = { ...brands[idx], ...brand } as Brand;
    brands[idx] = finalBrand;
  } else {
    finalBrand = {
      ...brand,
      id: `brand-${Date.now()}`
    } as Brand;
    brands.push(finalBrand);
  }

  saveToStorage(KEYS.BRANDS, brands);
  return finalBrand;
};

export const deleteBrand = (id: string): void => {
  const brands = getBrands().filter(b => b.id !== id);
  saveToStorage(KEYS.BRANDS, brands);
};

// --- LEADS ---
export const getLeads = (): Lead[] => {
  return getFromStorage<Lead[]>(KEYS.LEADS).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getLeadById = (id: string): Lead | undefined => {
  return getLeads().find(l => l.id === id);
};

export const addLead = (leadData: Omit<Lead, 'id' | 'date' | 'status' | 'notes' | 'activity'>): Lead => {
  const leads = getLeads();
  const dateStr = new Date().toISOString();
  
  const leadId = `LD-${String(leads.length + 1).padStart(3, '0')}`;
  
  const initialActivity: LeadActivity[] = [
    {
      id: `act-${Date.now()}-1`,
      date: dateStr,
      type: 'CREATED',
      details: leadData.source === 'PRODUCT_ENQUIRY' 
        ? `Lead generated for product enquiry: ${leadData.interest}.`
        : 'Lead created via Fit-Goal personalized recommendation wizard.'
    }
  ];

  const initialNote: LeadNote[] = [
    {
      id: `note-${Date.now()}-1`,
      date: dateStr,
      content: leadData.message || 'No requirement message entered.'
    }
  ];

  const newLead: Lead = {
    ...leadData,
    id: leadId,
    date: dateStr,
    status: 'NEW',
    notes: initialNote,
    activity: initialActivity
  };

  leads.unshift(newLead);
  saveToStorage(KEYS.LEADS, leads);
  return newLead;
};

export const updateLeadStatus = (id: string, status: LeadStatus, details?: string): Lead => {
  const leads = getLeads();
  const idx = leads.findIndex(l => l.id === id);
  if (idx === -1) throw new Error('Lead not found');

  const oldStatus = leads[idx].status;
  leads[idx].status = status;
  leads[idx].lastContact = new Date().toISOString();

  // Add activity
  const newActivity: LeadActivity = {
    id: `act-${Date.now()}`,
    date: new Date().toISOString(),
    type: 'STATUS_CHANGE',
    details: details || `Status changed from ${oldStatus} to ${status}.`
  };
  leads[idx].activity.unshift(newActivity);

  saveToStorage(KEYS.LEADS, leads);
  return leads[idx];
};

export const addLeadNote = (id: string, noteText: string): Lead => {
  const leads = getLeads();
  const idx = leads.findIndex(l => l.id === id);
  if (idx === -1) throw new Error('Lead not found');

  const dateStr = new Date().toISOString();
  const newNote: LeadNote = {
    id: `note-${Date.now()}`,
    date: dateStr,
    content: noteText
  };
  leads[idx].notes.unshift(newNote);

  // Add activity
  const newActivity: LeadActivity = {
    id: `act-${Date.now()}`,
    date: dateStr,
    type: 'NOTE_ADDED',
    details: `Added new user note: "${noteText.length > 30 ? noteText.slice(0, 30) + '...' : noteText}".`
  };
  leads[idx].activity.unshift(newActivity);

  saveToStorage(KEYS.LEADS, leads);
  return leads[idx];
};

export const assignLead = (id: string, staffName: string): Lead => {
  const leads = getLeads();
  const idx = leads.findIndex(l => l.id === id);
  if (idx === -1) throw new Error('Lead not found');

  leads[idx].assignedTo = staffName;

  // Add activity
  const newActivity: LeadActivity = {
    id: `act-${Date.now()}`,
    date: new Date().toISOString(),
    type: 'ASSIGNED',
    details: `Lead assigned to ${staffName}.`
  };
  leads[idx].activity.unshift(newActivity);

  saveToStorage(KEYS.LEADS, leads);
  return leads[idx];
};

export const scheduleFollowUp = (id: string, date: string): Lead => {
  const leads = getLeads();
  const idx = leads.findIndex(l => l.id === id);
  if (idx === -1) throw new Error('Lead not found');

  leads[idx].followUpDate = date;

  // Add activity
  const newActivity: LeadActivity = {
    id: `act-${Date.now()}`,
    date: new Date().toISOString(),
    type: 'FOLLOW_UP_SCHEDULED',
    details: `Follow up scheduled for ${new Date(date).toLocaleDateString()}.`
  };
  leads[idx].activity.unshift(newActivity);

  saveToStorage(KEYS.LEADS, leads);
  return leads[idx];
};

export const deleteLead = (id: string): void => {
  const leads = getLeads().filter(l => l.id !== id);
  saveToStorage(KEYS.LEADS, leads);
};

// --- CMS & SETTINGS ---
export const getCmsData = (): CmsData => {
  const data = localStorage.getItem(KEYS.CMS);
  return data ? JSON.parse(data) : DEFAULT_CMS_DATA;
};

export const saveCmsData = (cms: CmsData): void => {
  saveToStorage(KEYS.CMS, cms);
};

// --- TESTIMONIALS ---
export const getTestimonials = (): Testimonial[] => {
  return getFromStorage<Testimonial[]>(KEYS.TESTIMONIALS);
};

export const saveTestimonial = (t: Omit<Testimonial, 'id'> & { id?: string }): Testimonial => {
  const testimonials = getTestimonials();
  let finalTestimonial: Testimonial;

  if (t.id) {
    const idx = testimonials.findIndex(item => item.id === t.id);
    finalTestimonial = { ...testimonials[idx], ...t } as Testimonial;
    testimonials[idx] = finalTestimonial;
  } else {
    finalTestimonial = {
      ...t,
      id: `test-${Date.now()}`
    } as Testimonial;
    testimonials.push(finalTestimonial);
  }

  saveToStorage(KEYS.TESTIMONIALS, testimonials);
  return finalTestimonial;
};

export const deleteTestimonial = (id: string): void => {
  const testimonials = getTestimonials().filter(t => t.id !== id);
  saveToStorage(KEYS.TESTIMONIALS, testimonials);
};

// --- ARTICLES ---
export const getArticles = (): Article[] => {
  return getFromStorage<Article[]>(KEYS.ARTICLES);
};

export const saveArticle = (a: Omit<Article, 'id'> & { id?: string }): Article => {
  const articles = getArticles();
  let finalArticle: Article;

  if (a.id) {
    const idx = articles.findIndex(item => item.id === a.id);
    finalArticle = { ...articles[idx], ...a } as Article;
    articles[idx] = finalArticle;
  } else {
    finalArticle = {
      ...a,
      id: `art-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    } as Article;
    articles.push(finalArticle);
  }

  saveToStorage(KEYS.ARTICLES, articles);
  return finalArticle;
};

export const deleteArticle = (id: string): void => {
  const articles = getArticles().filter(a => a.id !== id);
  saveToStorage(KEYS.ARTICLES, articles);
};
