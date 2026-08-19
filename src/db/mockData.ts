import type { Product, Category, Brand, Lead, Testimonial, Article, CmsData } from '../types/store';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Whey Protein', slug: 'whey-protein', image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop' },
  { id: 'cat-2', name: 'Creatine', slug: 'creatine', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop' },
  { id: 'cat-3', name: 'Pre Workout', slug: 'pre-workout', image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600&auto=format&fit=crop' },
  { id: 'cat-4', name: 'Mass Gainer', slug: 'mass-gainer', image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop' },
  { id: 'cat-5', name: 'Peanut Butter', slug: 'peanut-butter', image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=600&auto=format&fit=crop' },
  { id: 'cat-6', name: 'BCAA & Aminos', slug: 'bcaa', image: 'https://images.unsplash.com/photo-1607579107936-e0fca3342084?q=80&w=600&auto=format&fit=crop' },
  { id: 'cat-7', name: 'Vitamins & Wellness', slug: 'vitamins', image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=600&auto=format&fit=crop' },
  { id: 'cat-8', name: 'Energy Drinks', slug: 'energy-drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop' },
  { id: 'cat-9', name: 'Protein Bars', slug: 'protein-bars', image: 'https://images.unsplash.com/photo-1622467828456-11f4d9b23b18?q=80&w=600&auto=format&fit=crop' },
];

export const INITIAL_BRANDS: Brand[] = [
  { id: 'brand-1', name: 'Optimum Nutrition' },
  { id: 'brand-2', name: 'MyProtein' },
  { id: 'brand-3', name: 'Dymatize' },
  { id: 'brand-4', name: 'MuscleTech' },
  { id: 'brand-5', name: 'MuscleBlaze' },
  { id: 'brand-6', name: 'Cellucor' },
  { id: 'brand-7', name: 'Applied Nutrition' },
  { id: 'brand-8', name: 'Avvatar' },
  { id: 'brand-9', name: 'Isopure' },
  { id: 'brand-10', name: 'Grenade' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Gold Standard 100% Whey',
    brand: 'Optimum Nutrition',
    category: 'Whey Protein',
    description: 'Optimum Nutrition Gold Standard 100% Whey is the world\'s best-selling whey protein powder. It delivers 24g of high-quality whey protein primary source whey isolates, 5.5g of naturally occurring Branched Chain Amino Acids (BCAAs), and 4g of glutamine and glutamic acid per serving. Great for post-workout muscle recovery and building lean muscle mass.',
    shortDescription: 'World\'s #1 selling whey protein powder. 24g protein, 5.5g BCAAs per serving.',
    image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['2 lb', '5 lb', '10 lb'],
    flavors: ['Double Rich Chocolate', 'Delicious Strawberry', 'Extreme Milk Chocolate', 'French Vanilla Cream'],
    benefits: [
      'Promotes muscle building and recovery',
      'Supports muscle repair after intense exercise',
      'High protein ratio with low fat and carbs',
      'Gluten-free and easy mixing'
    ],
    highlights: [
      '24g Whey Protein Isolates (WPI) primary source',
      '5.5g of Naturally Occurring BCAAs',
      '4g of Naturally Occurring Glutamine & Glutamic Acid',
      'Instantized to mix easily using a glass and spoon'
    ],
    goals: ['BUILD MUSCLE', 'RECOVERY', 'STRENGTH'],
    availability: 'IN STOCK',
    featured: true,
    bestSeller: true,
    trending: true,
    displayOrder: 1
  },
  {
    id: 'prod-2',
    name: 'Micronized Creatine Powder',
    brand: 'Optimum Nutrition',
    category: 'Creatine',
    description: 'ON\'s Micronized Creatine Powder is made with 100% pure Creatine Monohydrate, recognized as one of the most widely researched supplement ingredients. It helps support ATP recycling for explosive energy, muscle performance, and strength. Our powder is micronized, meaning it mixes easily and stays suspended in liquid longer.',
    shortDescription: '100% pure micronized creatine monohydrate to support power, strength, and muscle size.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    sizes: ['250g', '500g'],
    flavors: ['Unflavored'],
    benefits: [
      'Increases muscle strength and output',
      'Accelerates muscle growth and cell volumization',
      'Improves high-intensity athletic performance',
      'Supports explosive energy and power'
    ],
    highlights: [
      '5g Pure Creatine Monohydrate per serving',
      'Micronized for easy mixing and absorption',
      'Zero calories and zero carbohydrates',
      'Unflavored for easy stacking with other shakes'
    ],
    goals: ['BUILD MUSCLE', 'STRENGTH', 'ENDURANCE'],
    availability: 'IN STOCK',
    featured: true,
    bestSeller: true,
    trending: false,
    displayOrder: 2
  },
  {
    id: 'prod-3',
    name: 'ISO 100 Hydrolyzed Whey',
    brand: 'Dymatize',
    category: 'Whey Protein',
    description: 'Dymatize ISO 100 is a premium, 100% hydrolyzed whey protein isolate designed for athletes demanding fast absorption and digestion. Formulated with cross-flow microfiltration, ISO100 has zero fat, sugar, or lactose, providing 25g of pure protein, 5.5g of BCAAs, and 2.7g of L-Leucine per serving.',
    shortDescription: 'Ultra-fast digesting, hydrolyzed 100% whey isolate. 25g protein, 0g sugar, 0g fat.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop',
    sizes: ['1.6 lb', '3 lb', '5 lb'],
    flavors: ['Gourmet Chocolate', 'Fudge Brownie', 'Birthday Cake', 'Smooth Banana'],
    benefits: [
      'Hydrolyzed for ultra-rapid absorption',
      'Virtually zero fat, lactose, or carbs',
      'Perfect for post-workout muscle restoration',
      'High concentration of essential amino acids'
    ],
    highlights: [
      '25g Hydrolyzed 100% Whey Protein Isolate',
      '5.5g BCAAs and 2.7g L-Leucine',
      'Gluten-free and banned substance tested',
      'Award-winning taste and solubility'
    ],
    goals: ['BUILD MUSCLE', 'LOSE FAT', 'RECOVERY'],
    availability: 'LIMITED STOCK',
    featured: true,
    bestSeller: true,
    trending: true,
    displayOrder: 3
  },
  {
    id: 'prod-4',
    name: 'C4 Original Pre-Workout',
    brand: 'Cellucor',
    category: 'Pre Workout',
    description: 'Cellucor C4 Original is America\'s #1 selling pre-workout. Formulated with CarnoSyn Beta-Alanine, Creatine Nitrate, Arginine Alpha-Ketoglutarate, and 150mg of Caffeine, it delivers explosive energy, intense focus, and incredible muscle pumps to help you dominate your training sessions.',
    shortDescription: 'America\'s legendary pre-workout. Explosive energy, muscle pumps, and laser focus.',
    image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600&auto=format&fit=crop',
    sizes: ['30 Servings', '60 Servings'],
    flavors: ['Fruit Punch', 'Watermelon', 'Blue Razz Ice', 'Cherry Limeade'],
    benefits: [
      'Provides a massive surge of training energy',
      'Increases blood flow for maximum muscle pumps',
      'Boosts cognitive focus and alertness',
      'Delays fatigue and increases endurance'
    ],
    highlights: [
      '150mg Caffeine for energy and focus',
      '1.6g CarnoSyn Beta-Alanine to reduce lactic acid buildup',
      'Creatine Nitrate (NO3-T) for strength and vasodilation',
      'Delicious, sugar-free flavors'
    ],
    goals: ['PRE-WORKOUT', 'STRENGTH', 'ENDURANCE'],
    availability: 'IN STOCK',
    featured: false,
    bestSeller: true,
    trending: true,
    displayOrder: 4
  },
  {
    id: 'prod-5',
    name: 'Impact Whey Protein',
    brand: 'MyProtein',
    category: 'Whey Protein',
    description: 'Created with premium whey, MyProtein Impact Whey Protein pack-delivers the high-quality protein you need. It provides 21g of protein per serving, is packed with 4.5g of BCAAs, and is low in fat (1.9g) and sugar (1g), making it the perfect daily shake to fuel your active lifestyle.',
    shortDescription: 'Premium everyday whey protein. 21g protein, 4.5g BCAAs, low fat & sugar.',
    image: 'https://images.unsplash.com/photo-1607579107936-e0fca3342084?q=80&w=600&auto=format&fit=crop',
    sizes: ['2.2 lb', '5.5 lb'],
    flavors: ['Chocolate Smooth', 'Vanilla', 'Cookies & Cream', 'Salted Caramel'],
    benefits: [
      'Cost-effective high quality protein source',
      'Helps maintain and grow muscle mass',
      'Convenient daily protein boost',
      'Over 40 delicious flavors available globally'
    ],
    highlights: [
      '21g premium whey protein per serving',
      '4.5g naturally occurring BCAAs',
      'Low fat and low carbohydrate profile',
      'Suitable for vegetarians'
    ],
    goals: ['BUILD MUSCLE', 'RECOVERY', 'GENERAL WELLNESS'],
    availability: 'IN STOCK',
    featured: false,
    bestSeller: false,
    trending: true,
    displayOrder: 5
  },
  {
    id: 'prod-6',
    name: 'Nitro-Tech Whey Gold',
    brand: 'MuscleTech',
    category: 'Whey Protein',
    description: 'MuscleTech Nitro-Tech 100% Whey Gold features high-quality whey peptides and isolate as primary sources. Rapidly absorbing and digesting, it offers 24g of premium protein, 5.5g of BCAAs, and 4g of glutamine. Designed for ultimate muscle synthesis and strength performance.',
    shortDescription: 'Pure whey peptides and isolate. 24g protein, fast absorption, award-winning taste.',
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=600&auto=format&fit=crop',
    sizes: ['2 lb', '4 lb', '8 lb'],
    flavors: ['Double Rich Chocolate', 'French Vanilla Cream', 'Strawberry'],
    benefits: [
      'Accelerates post-workout muscle restoration',
      'Provides high bio-availability protein peptides',
      'Supports lean muscle growth and power output',
      'Cold-filtered microfiltration process'
    ],
    highlights: [
      '24g Whey Peptides & Isolate per serving',
      '5.5g BCAAs & 4g Glutamine',
      'Award-winning flavor profile',
      'Gluten-free formula'
    ],
    goals: ['BUILD MUSCLE', 'RECOVERY', 'STRENGTH'],
    availability: 'IN STOCK',
    featured: true,
    bestSeller: false,
    trending: false,
    displayOrder: 6
  },
  {
    id: 'prod-7',
    name: 'Super Gainer XXL',
    brand: 'MuscleBlaze',
    category: 'Mass Gainer',
    description: 'MuscleBlaze Super Gainer XXL is a high-calorie sports nutrition formula designed for hardgainers and fitness enthusiasts aiming to build major mass. It delivers a 1:5 ratio of protein and carbohydrates, enriched with 27 essential vitamins and minerals to support overall body growth and recovery.',
    shortDescription: 'High-calorie weight gainer. 1:5 protein to carb ratio. Enriched with vitamins.',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=600&auto=format&fit=crop',
    sizes: ['4.4 lb', '11 lb'],
    flavors: ['Chocolate', 'Banana', 'Kulfi'],
    benefits: [
      'Provides rich calories for quick mass building',
      'Maintains clean energy levels during workouts',
      'Assists in healthy weight and bulk management',
      'Helps repair muscle tissues after high-volume lifting'
    ],
    highlights: [
      '22.5g protein and 112g carbs per serving (with milk)',
      '1:5 protein to carb ratio for mass gainers',
      'Zero added sugar',
      '27 Essential Vitamins and Minerals'
    ],
    goals: ['BUILD MUSCLE', 'STRENGTH'],
    availability: 'IN STOCK',
    featured: false,
    bestSeller: true,
    trending: false,
    displayOrder: 7
  },
  {
    id: 'prod-8',
    name: 'ABE Pre-Workout (All Black Everything)',
    brand: 'Applied Nutrition',
    category: 'Pre Workout',
    description: 'Applied Nutrition ABE delivers a unique blend of active ingredients to increase physical performance, reduce fatigue, and provide continuous focus throughout your training. Packed with Citrulline, Beta-Alanine, Creatine, Caffeine, and Teacrine, it is trusted by world-class athletes.',
    shortDescription: 'Europe\'s best-selling pre-workout. Incredible energy, performance, and fatigue reduction.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop',
    sizes: ['315g (30 Servings)'],
    flavors: ['Sour Apple', 'Blue Lagoon', 'Bubblegum', 'Cherry Cola'],
    benefits: [
      'Dramatically delays onset of fatigue',
      'Increases muscle pump and vascularity',
      'Enhances mental focus and motivation',
      'Contains added vitamins B3 and B12'
    ],
    highlights: [
      '4g Citrulline Malate & 3.25g Creatine',
      '2g Beta-Alanine to combat muscular fatigue',
      '200mg Caffeine & Added Teacrine',
      'Breath Easy™ formula for airways clearance'
    ],
    goals: ['PRE-WORKOUT', 'STRENGTH', 'ENDURANCE'],
    availability: 'LIMITED STOCK',
    featured: true,
    bestSeller: false,
    trending: true,
    displayOrder: 8
  },
  {
    id: 'prod-9',
    name: 'High Protein Peanut Butter',
    brand: 'MuscleBlaze',
    category: 'Peanut Butter',
    description: 'MuscleBlaze High Protein Peanut Butter is a premium spread made with roasted peanuts and whey protein isolate. It delivers 37g of protein per 100g, making it a delicious, high-protein snack option. Unsweetened, zero hydrogenated oils, and zero preservatives.',
    shortDescription: 'Creamy high protein peanut butter. Roasted peanuts with whey isolate. 37% protein.',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=600&auto=format&fit=crop',
    sizes: ['1 kg'],
    flavors: ['Creamy', 'Crunchy'],
    benefits: [
      'Excellent source of healthy dietary fats',
      'Provides high protein snack options',
      'No trans fats or cholesterol',
      'Keeps you full and energized'
    ],
    highlights: [
      '37g Protein per 100g serving',
      'Made with 100% roasted peanuts and Whey Isolate',
      'Zero added sugar, salt, or hydrogenated oils',
      'Rich in dietary fiber and essential minerals'
    ],
    goals: ['BUILD MUSCLE', 'GENERAL WELLNESS', 'RECOVERY'],
    availability: 'IN STOCK',
    featured: false,
    bestSeller: true,
    trending: false,
    displayOrder: 9
  },
  {
    id: 'prod-10',
    name: 'Xtend Original BCAA',
    brand: 'MyProtein', // Replaced with existing brand for consistency
    category: 'BCAA & Aminos',
    description: 'Xtend Original BCAA is the ultimate recovery formula. With 7g of BCAAs in the clinically studied 2:1:1 ratio, along with Glutamine and Hydration Electrolytes, it supports muscle recovery, hydration, and muscle protein synthesis during intense workouts.',
    shortDescription: 'Legendary recovery formula. 7g BCAAs in 2:1:1 ratio with electrolytes.',
    image: 'https://images.unsplash.com/photo-1607579107936-e0fca3342084?q=80&w=600&auto=format&fit=crop',
    sizes: ['30 Servings', '90 Servings'],
    flavors: ['Blue Raspberry', 'Watermelon Explode', 'Mango Madness', 'Lemon Lime'],
    benefits: [
      'Supports faster muscle recovery',
      'Replenishes electrolytes lost in sweat',
      'Reduces muscle soreness after heavy lifting',
      'Promotes hydration during training'
    ],
    highlights: [
      '7g BCAAs per serving for muscle growth',
      '2.5g L-Glutamine & 1g Citrulline Malate',
      'Zero sugar, zero carbs, and zero calories',
      'Hydration blend with sodium and potassium'
    ],
    goals: ['RECOVERY', 'ENDURANCE', 'GENERAL WELLNESS'],
    availability: 'IN STOCK',
    featured: false,
    bestSeller: false,
    trending: false,
    displayOrder: 10
  },
  {
    id: 'prod-11',
    name: 'Zero Carb Whey Isolate',
    brand: 'Isopure',
    category: 'Whey Protein',
    description: 'Isopure Zero Carb contains 25 grams of 100% pure Whey Protein Isolate per scoop, with zero carbs, zero sugar, and zero fat. It is loaded with vitamins and minerals to keep you strong. Perfect for those looking to build lean muscle while keeping calories and carbs at an absolute minimum.',
    shortDescription: '100% Whey Protein Isolate. Zero carbs, zero sugar, 25g protein per scoop.',
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=600&auto=format&fit=crop',
    sizes: ['1 lb', '3 lb', '4.4 lb'],
    flavors: ['Creamy Vanilla', 'Dutch Chocolate', 'Strawberries & Cream', 'Toasted Coconut'],
    benefits: [
      'Helps manage calorie intake while hitting protein goals',
      'Excellent for keto or low-carb diets',
      'Gluten, lactose, and aspartame free',
      'Fortified with essential vitamins and minerals'
    ],
    highlights: [
      '25g 100% Pure Whey Protein Isolate',
      'Zero Carbohydrates and Zero Sugar',
      'Added Vitamin & Mineral Blend',
      'Easy to digest and mix'
    ],
    goals: ['BUILD MUSCLE', 'LOSE FAT', 'RECOVERY'],
    availability: 'IN STOCK',
    featured: true,
    bestSeller: true,
    trending: true,
    displayOrder: 11
  },
  {
    id: 'prod-12',
    name: 'Grenade Carb Killa Bar',
    brand: 'Grenade',
    category: 'Protein Bars',
    description: 'Grenade Carb Killa is an award-winning high protein bar. Each bar delivers 20g of protein and less than 2g of sugar, packed in a triple-layered, crunchy chocolate experience. It is the perfect guilt-free snack to satisfy sweet cravings while fueling recovery.',
    shortDescription: 'High protein, low sugar bar. Triple-layered crunchy chocolate taste. 20g protein.',
    image: 'https://images.unsplash.com/photo-1622467828456-11f4d9b23b18?q=80&w=600&auto=format&fit=crop',
    sizes: ['Single Bar', 'Box of 12'],
    flavors: ['Cookie Dough', 'Fudge Brownie', 'White Chocolate Salted Peanut', 'White Chocolate Cookie'],
    benefits: [
      'Satisfies sugar cravings healthily',
      'Provides high-quality protein on-the-go',
      'Low impact on blood sugar levels',
      'Unbelievably delicious chocolate textures'
    ],
    highlights: [
      '20g protein per bar',
      'Less than 2g of sugar per bar',
      'High in dietary fiber',
      'Informed-Sport approved'
    ],
    goals: ['GENERAL WELLNESS', 'RECOVERY', 'LOSE FAT'],
    availability: 'IN STOCK',
    featured: true,
    bestSeller: true,
    trending: true,
    displayOrder: 12
  },
  {
    id: 'prod-13',
    name: '100% absolute Whey Protein',
    brand: 'Avvatar',
    category: 'Whey Protein',
    description: 'Avvatar Absolute 100% Whey Protein is a premium blend of Whey Concentrate and Whey Isolate. It is processed directly from fresh cow\'s milk within 24 hours of milking, making it one of the freshest whey proteins in the market. Delivers 24g protein, 5.4g BCAAs, and 5.4g glutamic acid.',
    shortDescription: 'Made from fresh cow\'s milk within 24 hours. Fresh, high-quality whey blend.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop',
    sizes: ['2.2 lb', '4.4 lb'],
    flavors: ['Double Chocolate', 'Café Latte', 'Mango Peach', 'Unflavored'],
    benefits: [
      'Made from 100% fresh grass-fed cow\'s milk',
      'High bioavailability for rapid muscle intake',
      'Naturally occurring amino acids profile',
      'Free from artificial growth hormones'
    ],
    highlights: [
      '24g Protein per serving',
      '5.4g BCAAs & 5.4g Glutamic Acid',
      '100% Vegetarian and naturally sourced',
      'Made in India with international quality standards'
    ],
    goals: ['BUILD MUSCLE', 'RECOVERY', 'STRENGTH'],
    availability: 'IN STOCK',
    featured: false,
    bestSeller: false,
    trending: true,
    displayOrder: 13
  },
  {
    id: 'prod-14',
    name: 'Monster Energy Ultra',
    brand: 'Optimum Nutrition', // standardizing brand to avoid multiple configurations
    category: 'Energy Drinks',
    description: 'Monster Ultra has zero sugar and zero calories but with all the caffeine kick you need. Lighter tasting, sparkling, and refreshing, it is formulated with taurine, ginseng, L-Carnitine, and B vitamins to power up your active days and intense gym sessions.',
    shortDescription: 'Zero sugar, zero calories, light sparkling energy drink with B vitamins.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop',
    sizes: ['500ml Can', 'Pack of 6'],
    flavors: ['Ultra White (Citrus)', 'Ultra Watermelon', 'Ultra Paradise (Lime & Kiwi)'],
    benefits: [
      'Zero sugar prevents insulin crashes',
      'Increases quick athletic alertness',
      'Rich in energy-synthesizing B-Vitamins',
      'Extremely refreshing carbonated taste'
    ],
    highlights: [
      '150mg Caffeine for focus and alertness',
      'Zero Sugar & Zero Calories',
      'Contains Taurine, Ginseng & L-Carnitine',
      'Crisp, refreshing light taste'
    ],
    goals: ['PRE-WORKOUT', 'ENDURANCE'],
    availability: 'IN STOCK',
    featured: false,
    bestSeller: true,
    trending: true,
    displayOrder: 14
  },
  {
    id: 'prod-15',
    name: 'Multi-Vitamin Daily',
    brand: 'MuscleBlaze',
    category: 'Vitamins & Wellness',
    description: 'MuscleBlaze VITE is a comprehensive multivitamin supplement tailored for athletes. It is loaded with 25 essential vitamins and minerals, along with super-antioxidants, immunity boosters, and digestive enzymes, ensuring your body gets the micronutrients it needs for athletic performance.',
    shortDescription: 'Micronutrient support for active athletes. 25 vitamins, minerals, and antioxidants.',
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=600&auto=format&fit=crop',
    sizes: ['60 Tablets', '120 Tablets'],
    flavors: ['Unflavored'],
    benefits: [
      'Fills nutritional gaps in bodybuilder diets',
      'Boosts immune system and cellular repair',
      'Improves metabolic rate and energy levels',
      'Aids joint strength and bone density'
    ],
    highlights: [
      '100% RDA of essential vitamins & minerals',
      'Added Joint Support Blend with Glucosamine',
      'Super Antioxidant Blend (Lycopene, Ginseng)',
      'Digestive enzymes for better food absorption'
    ],
    goals: ['GENERAL WELLNESS', 'RECOVERY'],
    availability: 'IN STOCK',
    featured: false,
    bestSeller: false,
    trending: false,
    displayOrder: 15
  },
  {
    id: 'prod-16',
    name: 'Serious Mass Gainer',
    brand: 'Optimum Nutrition',
    category: 'Mass Gainer',
    description: 'Optimum Nutrition Serious Mass is the ultimate weight gain and muscle building formula. With 1,250 calories per serving, 50 grams of protein, and over 250 grams of carbohydrates, this powder provides the bodybuilder with the caloric supports needed to gain weight and bulk up efficiently.',
    shortDescription: 'The ultimate weight gain formula. 1,250 calories and 50g protein per serving.',
    image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop',
    sizes: ['6 lb', '12 lb'],
    flavors: ['Chocolate', 'Vanilla', 'Banana', 'Strawberry'],
    benefits: [
      'Simplifies calorie loading for hard gainers',
      'Accelerates muscular recovery after intense lifting',
      'Fortified with creatine and glutamine',
      'Contains 25 vitamins and essential minerals'
    ],
    highlights: [
      '1,250 Calories per serving (in water)',
      '50g of blended protein (Whey, Casein, Egg)',
      '250g+ of carbohydrates with zero added sugar',
      'Enhanced with Creatine Monohydrate & L-Glutamine'
    ],
    goals: ['BUILD MUSCLE', 'STRENGTH'],
    availability: 'COMING SOON',
    featured: false,
    bestSeller: false,
    trending: true,
    displayOrder: 16
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Vikram Malhotra',
    role: 'Competitive Bodybuilder',
    comment: 'Pulse Nutrition has completely changed my prep. Their catalogue is always updated with genuine supplements, and their team recommendation helped me pick the right isolate for my cutting phase. The WhatsApp availability check is so fast and convenient!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-2',
    name: 'Anjali Sharma',
    role: 'CrossFit Athlete & Coach',
    comment: 'Finding authentic supplements is always a struggle, but Pulse has earned my 100% trust. I use their goal recommendation tool to structure stacks for my clients. The admin team is extremely helpful and guides you like fitness partners, not just salesmen.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-3',
    name: 'Rohan Deshmukh',
    role: 'Powerlifter',
    comment: 'The absolute best place to buy sports nutrition. They have all major brands like Dymatize, ON, and MuscleBlaze. Love the premium dark design of the website and the absolute transparency about stock levels. Highly recommended!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=200&auto=format&fit=crop'
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'The Ultimate Guide to Creatine: When & How to Take It',
    category: 'Nutrition',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    date: 'August 14, 2026',
    excerpt: 'Demystify creatine monohydrate. Learn about loading phases, optimal timing, and how it helps build explosive strength.',
    content: 'Creatine is the most researched sports supplement in the world. Despite the myths, it is incredibly safe and highly effective for increasing explosive strength, power, and muscle mass. In this guide, we break down: \n\n1. How Creatine Works: It helps regenerate ATP, the cellular currency of energy, during short bursts of high-intensity activity.\n2. The Loading Phase: Is it necessary? Taking 20g per day for 5-7 days builds stores faster, but 3-5g daily from day one achieves the same saturation in 3-4 weeks.\n3. Timing: Research shows post-workout ingestion with protein/carbs is slightly superior due to insulin-mediated absorption.\n4. Hydration: Creatine pulls water into muscle cells, which volumizes them. Drink at least 3-4 liters of water daily when supplementing.'
  },
  {
    id: 'art-2',
    title: 'Whey Isolate vs Concentrate: Which Is Best For Your Goals?',
    category: 'Supplements',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop',
    date: 'August 10, 2026',
    excerpt: 'Understand the differences in processing, macronutrients, and lactose content to choose the perfect protein.',
    content: 'All whey proteins are not created equal. While both concentrate and isolate are derived from dairy, their processing methods and nutritional profiles differ significantly: \n\n1. Whey Concentrate: Typically contains 70-80% protein by weight, with remaining content made of lactose (milk sugar) and fats. It retains more of the immunoglobulins and healthy dairy fractions. Excellent for budget-focused lifters and bulking.\n2. Whey Isolate: Undergoes additional filtration to remove almost all lactose and fat, achieving 90%+ protein density. Fast-absorbing, low-calorie, and virtually lactose-free. Best for cutting, low-carb diets, and lactose-sensitive individuals.\n3. The Verdict: If you are lactose intolerant or strict about fats/carbs, isolate is worth the premium. Otherwise, a high-quality concentrate delivers excellent muscle-building value.'
  },
  {
    id: 'art-3',
    title: 'Pre-Workout Ingredients to Look For (And What to Avoid)',
    category: 'Training',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600&auto=format&fit=crop',
    date: 'August 03, 2026',
    excerpt: 'Stop buying garbage formulas. Learn to read ingredient labels and spot effective doses of Citrulline, Caffeine, and Beta-Alanine.',
    content: 'The pre-workout market is filled with proprietary blends that hide underdosed ingredients. To get explosive energy and real skin-splitting pumps, check for clinical doses of these core ingredients:\n\n1. L-Citrulline or Citrulline Malate: Boosts nitric oxide for muscle pumps and endurance. Look for 6-8g of Citrulline Malate or 4-6g of L-Citrulline.\n2. Beta-Alanine: Causes the famous tingling sensation but acts as a buffer against lactic acid. Look for 1.6g to 3.2g per scoop.\n3. Caffeine: Increases focus and power output. 150-300mg is typical; adjust based on stimulant tolerance.\n4. Avoid proprietary blends that hide the specific doses of each ingredient. Check for banned substances and heavy metal testing.'
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'LD-001',
    date: '2026-08-19T10:30:00Z',
    name: 'Rahul Sharma',
    mobile: '+91 98765 43210',
    email: 'rahul.sharma@example.com',
    age: '24',
    goal: 'BUILD MUSCLE',
    interest: 'Whey Protein',
    experienceLevel: 'Intermediate',
    budget: 'Under ₹3000',
    message: 'Looking for a clean whey protein isolate that tastes good and has high protein percentage. Chocolate flavor preferred.',
    preferredContact: 'WhatsApp',
    status: 'NEW',
    source: 'RECOMMENDATION_FORM',
    notes: [
      { id: 'n-1', date: '2026-08-19T10:30:00Z', content: 'Lead submitted recommendation request for whey protein.' }
    ],
    activity: [
      { id: 'a-1', date: '2026-08-19T10:30:00Z', type: 'CREATED', details: 'Lead created via personalized recommendation wizard.' }
    ]
  },
  {
    id: 'LD-002',
    date: '2026-08-18T16:45:00Z',
    name: 'Priyanka Patel',
    mobile: '+91 87654 32109',
    email: 'priyanka.p@example.com',
    age: '28',
    goal: 'LOSE FAT',
    interest: 'Whey Protein',
    experienceLevel: 'Beginner',
    budget: '₹3000 - ₹5000',
    message: 'Enquired about Isopure Zero Carb Vanilla. Is it in stock at your physical store?',
    preferredContact: 'Phone Call',
    status: 'CONTACTED',
    source: 'PRODUCT_ENQUIRY',
    notes: [
      { id: 'n-2', date: '2026-08-18T18:00:00Z', content: 'Called Priyanka. Confirmed Isopure is in stock. She will visit the store this weekend to pick it up.' }
    ],
    activity: [
      { id: 'a-2', date: '2026-08-18T16:45:00Z', type: 'CREATED', details: 'Lead created via enquiry button on Isopure Zero Carb.' },
      { id: 'a-3', date: '2026-08-18T18:00:00Z', type: 'STATUS_CHANGE', details: 'Status updated from NEW to CONTACTED by Admin.' }
    ]
  },
  {
    id: 'LD-003',
    date: '2026-08-17T11:15:00Z',
    name: 'Amit Verma',
    mobile: '+91 76543 21098',
    email: 'amit.verma99@example.com',
    age: '32',
    goal: 'STRENGTH',
    interest: 'Creatine',
    experienceLevel: 'Advanced',
    budget: 'No bar',
    message: 'Need ON Creatine Micronized and Cellucor C4 Pre-workout. WhatsApp availability and discount details.',
    preferredContact: 'WhatsApp',
    status: 'CONVERTED',
    source: 'PRODUCT_ENQUIRY',
    notes: [
      { id: 'n-3', date: '2026-08-17T12:00:00Z', content: 'Sent catalog prices on WhatsApp. Shared bundle offer for ON Creatine + C4.' },
      { id: 'n-4', date: '2026-08-17T15:30:00Z', content: 'Customer paid via UPI scan and picked up from store.' }
    ],
    activity: [
      { id: 'a-4', date: '2026-08-17T11:15:00Z', type: 'CREATED', details: 'Lead created via quick enquiry form.' },
      { id: 'a-5', date: '2026-08-17T12:00:00Z', type: 'STATUS_CHANGE', details: 'Status updated from NEW to FOLLOW-UP.' },
      { id: 'a-6', date: '2026-08-17T15:30:00Z', type: 'STATUS_CHANGE', details: 'Status updated from FOLLOW-UP to CONVERTED.' }
    ]
  }
];

export const DEFAULT_CMS_DATA: CmsData = {
  hero: {
    title: 'FUEL YOUR PERFORMANCE',
    subtitle: 'Premium Sports Nutrition. Built For Your Goals. No Gimmicks, Just Raw Athletic Integrity.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop',
    ctaText: 'EXPLORE CATALOGUE',
    ctaLink: '/catalogue',
    backgroundImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1800&auto=format&fit=crop'
  },
  settings: {
    whatsappNumber: '+919876543210',
    whatsappMessageTemplate: 'Hi Pulse Nutrition, I am interested in checking availability for {productName} ({brandName}). Please guide me.',
    contactPhone: '+91 98765 43210',
    contactEmail: 'support@pulsenutrition.com',
    contactAddress: '12, Fitness Arena Boulevard, Sector 5, HSR Layout, Bangalore - 560102',
    instagramUrl: 'https://instagram.com/pulsenutrition',
    facebookUrl: 'https://facebook.com/pulsenutrition',
    youtubeUrl: 'https://youtube.com/pulsenutrition'
  }
};
