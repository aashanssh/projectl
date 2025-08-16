export interface Station {
  id: string;
  name: string;
  nameAr: string;
  address: string;
  addressAr: string;
  city: string;
  cityAr: string;
  lat: number;
  lng: number;
  status: 'open' | 'closed' | 'prayer' | 'fueling';
  services: string[];
  workingHours: string;
  phone: string;
}

export interface Service {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  featured: boolean;
}

export interface FranchiseOpportunity {
  id: string;
  location: string;
  locationAr: string;
  city: string;
  cityAr: string;
  status: string;
  statusAr: string;
  progress: number;
  expectedOpening: string;
  area: string;
}

export interface NewsItem {
  id: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  date: string;
  image: string;
  category: string;
}

export interface JobListing {
  id: string;
  title: string;
  titleAr: string;
  department: string;
  departmentAr: string;
  city: string;
  cityAr: string;
  type: 'full-time' | 'part-time' | 'contract';
  description: string;
  descriptionAr: string;
  requirements: string[];
  requirementsAr: string[];
}

export interface Language {
  code: 'en' | 'ar';
  name: string;
  dir: 'ltr' | 'rtl';
}