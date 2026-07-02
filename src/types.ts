export interface ThemeContent {
  brandName: string;
  brandTagline: string;
  heroTagline: string;
  heroHeadingLine1: string;
  heroHeadingLine2: string;
  heroSubheading: string;
  heroCTA: string;
  
  navItems: { name: string; href: string }[];
  
  storyHeading: string;
  storyText: string;
  
  explosionHeading: string;
  explosionItems: { title: string; desc: string }[];
  
  viewerTag: string;
  viewerHeading: string;
  viewerText: string;
  
  explodedTag: string;
  explodedHeading: string;
  explodedSubheading: string;
  explodedLayers: string[];
  explodedActiveTitle: string;
  explodedActiveDesc: string;
  explodedReadyTitle: string;
  explodedReadyDesc: string;
  
  techHeading: string;
  techItems: string[];
  
  variantsTag: string;
  variantsHeading: string;
  variantsSubheading: string;
  variants: {
    name: string;
    desc: string;
    calories: string;
    spicyLevel: string;
  }[];
  
  statsTag: string;
  statsHeading: string;
  statsSubheading: string;
  stats: { label: string; value: string; suffix: string; desc: string }[];
  
  reviewsHeading: string;
  reviews: { text: string; author: string }[];
  
  ctaHeading: string;
  ctaSubheading: string;
  ctaButton: string;
  ctaSecondary: string;
  
  footerText: string;
}

export interface AppTheme {
  id: number;
  content: ThemeContent;
  outerBg: string; // Pastel/tinted version
}
