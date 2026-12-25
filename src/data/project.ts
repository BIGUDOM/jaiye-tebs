export type ProjectCategory = "commissioned" | "personal";
export type ProjectSubcategory = 
  | "Residential Architecture"
  | "Commercial Architecture"
  | "Residential Interior Design"
  | "Commercial Interior Design"
  | "Luxury Residential Interiors"
  | "Hospitality and Restaurant Interiors"
  | "Real Estate Developments"
  | "Architectural Animation and Walkthroughs"
  | "Personal Study";

export type MediaType = {
  type: "image" | "video";
  src: string;
  alt?: string;
  poster?: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  subcategory: ProjectSubcategory;
  location?: string;
  description: string;
  credits?: {
    architecture?: string;
    interiorDesign?: string;
    cgi: string;
    software: string;
  };
  coverImage: string;
  media: MediaType[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "p1",
    slug: "luxury-residential-villa",
    title: "Luxury Residential Villa.",
    category: "commissioned",
    subcategory: "Luxury Residential Interiors",
    location: "Lagos, Nigeria",
    description: "[PLACEHOLDER: PROJECT DESCRIPTION] A comprehensive visualization of a high-end residential property, focusing on material realism and natural lighting.",
    credits: { cgi: "Jaiye Tebs", software: "3ds Max, Corona Renderer, Photoshop" },
    coverImage: "/assets/images/mock-luxury-interior-01.jpg",
    media: [
      { type: "image", src: "/assets/images/mock-luxury-interior-01.jpg", alt: "[PLACEHOLDER: PROJECT IMAGE]" },
      { type: "image", src: "/assets/images/mock-luxury-interior-02.jpg", alt: "[PLACEHOLDER: PROJECT IMAGE]" },
    ],
    featured: true
  },
  {
    id: "p2",
    slug: "commercial-office-complex",
    title: "Commercial Office Complex.",
    category: "commissioned",
    subcategory: "Commercial Architecture",
    location: "Abuja, Nigeria",
    description: "[PLACEHOLDER: PROJECT DESCRIPTION] Exterior and interior visualization for a modern commercial development.",
    credits: { architecture: "Client Architecture Firm", cgi: "Jaiye Tebs", software: "3ds Max, V-Ray, Photoshop" },
    coverImage: "/assets/images/mock-commercial-building-01.jpg",
    media: [
      { type: "image", src: "/assets/images/mock-commercial-building-01.jpg", alt: "[PLACEHOLDER: PROJECT IMAGE]" },
      { type: "video", src: "/assets/videos/mock-architectural-walkthrough-01.mp4", poster: "/assets/images/mock-commercial-building-01.jpg" }
    ]
  },
  {
    id: "p3",
    slug: "minimalist-apartment-study",
    title: "Minimalist Apartment Study.",
    category: "personal",
    subcategory: "Personal Study",
    location: "Lagos, Nigeria",
    description: "[PLACEHOLDER: PROJECT DESCRIPTION] A personal creative study exploring minimalist interior design principles and volumetric lighting.",
    credits: { cgi: "Jaiye Tebs", software: "Blender, Unreal Engine" },
    coverImage: "/assets/images/mock-residential-exterior-01.jpg",
    media: [
      { type: "image", src: "/assets/images/mock-residential-exterior-01.jpg", alt: "[PLACEHOLDER: PROJECT IMAGE]" }
    ]
  }
];