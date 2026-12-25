export type MediaType = { type: 'image' | 'video'; src: string; alt?: string; poster?: string };

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: 'commissioned' | 'personal' | 'photography';
  subcategory: string;
  location?: string;
  description: string[];            // now multiple paragraphs
  credits?: { architecture?: string; interiorDesign?: string; cgi?: string; photography?: string; setup?: string; software?: string };
  coverImage: string;
  film?: { src: string; poster: string };   // WATCH THE FILM
  media: MediaType[];
  rounded?: boolean;                 // photography uses rounded corners
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'p1', slug: 'luxury-residential-villa', title: 'Luxury Residential Villa.',
    category: 'commissioned', subcategory: 'Luxury Residential Interiors', location: 'Lagos, Nigeria',
    description: [
      '[PLACEHOLDER: PROJECT DESCRIPTION] A comprehensive visualization of a high-end residential property, focusing on material realism and natural lighting.',
      'Interiors shift to a warmer register, where low sunlight, timber, and tactile materials define a quiet, lived-in atmosphere.',
    ],
    credits: { cgi: 'Jaiye Tebs', software: '3ds Max, Corona Renderer, Photoshop' },
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
    film: { src: '/assets/videos/mock-architectural-walkthrough-01.mp4', poster: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop' },
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600', alt: '[PLACEHOLDER: PROJECT IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600', alt: '[PLACEHOLDER: PROJECT IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1600', alt: '[PLACEHOLDER: PROJECT IMAGE]' },
    ], featured: true,
  },
  {
    id: 'p2', slug: 'commercial-office-complex', title: 'Commercial Office Complex.',
    category: 'commissioned', subcategory: 'Commercial Architecture', location: 'Abuja, Nigeria',
    description: ['[PLACEHOLDER: PROJECT DESCRIPTION] Exterior and interior visualization for a modern commercial development.'],
    credits: { architecture: 'Client Architecture Firm', cgi: 'Jaiye Tebs', software: '3ds Max, V-Ray, Photoshop' },
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1c0?q=80&w=1600',
    film: { src: '/assets/videos/mock-architectural-walkthrough-01.mp4', poster: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1c0?q=80&w=1600' },
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1c0?q=80&w=1600', alt: '[PLACEHOLDER: PROJECT IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600', alt: '[PLACEHOLDER: PROJECT IMAGE]' },
    ],
  },
  {
    id: 'p3', slug: 'minimalist-apartment-study', title: 'Minimalist Apartment Study.',
    category: 'personal', subcategory: 'Personal Study', location: 'Lagos, Nigeria',
    description: ['[PLACEHOLDER: PROJECT DESCRIPTION] A personal creative study exploring minimalist interior design and volumetric lighting.'],
    credits: { cgi: 'Jaiye Tebs', software: 'Blender, Unreal Engine' },
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600',
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600', alt: '[PLACEHOLDER: PROJECT IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600', alt: '[PLACEHOLDER: PROJECT IMAGE]' },
    ],
  },
  {
    id: 'ph1', slug: 'budapest-trip', title: 'Budapest Trip.',
    category: 'photography', subcategory: 'Architecture & Urban Photography', location: 'Budapest, Hungary',
    description: ['A walk through Budapest — parks, monuments, and squares caught between daylight and dusk. Sunlight filtering through trees, silhouettes framed by shadow, and the city turning golden before the night lights take over.'],
    credits: { photography: 'Jaiye Tebs', setup: 'Canon T3i, 35mm' },
    coverImage: 'https://images.unsplash.com/photo-1541849546-216549ae217d?q=80&w=1600',
    rounded: true,
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1541849546-216549ae217d?q=80&w=1600', alt: '[PLACEHOLDER: PHOTOGRAPHY IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1565432837731-d750ebb5e713?q=80&w=1600', alt: '[PLACEHOLDER: PHOTOGRAPHY IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa348?q=80&w=1600', alt: '[PLACEHOLDER: PHOTOGRAPHY IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1555990538-1e6d870c5a3c?q=80&w=1600', alt: '[PLACEHOLDER: PHOTOGRAPHY IMAGE]' },
    ],
  },
  {
    id: 'ph2', slug: 'vienna-trip', title: 'Vienna Trip.',
    category: 'photography', subcategory: 'Architecture & Urban Photography', location: 'Vienna, Austria',
    description: ['[PLACEHOLDER: COLLECTION DESCRIPTION] Facades, courtyards and quiet streets photographed across Vienna.'],
    credits: { photography: 'Jaiye Tebs', setup: 'Canon T3i, 35mm' },
    coverImage: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=1600',
    rounded: true,
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=1600', alt: '[PLACEHOLDER: PHOTOGRAPHY IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1516550893923-42d28e56770b?q=80&w=1600', alt: '[PLACEHOLDER: PHOTOGRAPHY IMAGE]' },
    ],
  },
  {
    id: 'ph3', slug: 'lagos-urban', title: 'Lagos Urban.',
    category: 'photography', subcategory: 'Architecture & Urban Photography', location: 'Lagos, Nigeria',
    description: ['[PLACEHOLDER: COLLECTION DESCRIPTION] An ongoing study of Lagos — light, structure and movement across the city.'],
    credits: { photography: 'Jaiye Tebs', setup: 'Canon T3i, 35mm' },
    coverImage: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=1600',
    rounded: true,
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=1600', alt: '[PLACEHOLDER: PHOTOGRAPHY IMAGE]' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1601285862137-12e0e2f4b014?q=80&w=1600', alt: '[PLACEHOLDER: PHOTOGRAPHY IMAGE]' },
    ],
  },
];