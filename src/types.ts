export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  results: string[];
  clientName?: string;
  duration?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  detailsList: string[];
  toolsUsed: string[];
}

export interface Testimonial {
  id: string;
  stars: number;
  comment: string;
  clientName: string;
  clientRole: string;
}

export interface LeadSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  projectType: string;
  projectDetails: string;
  timestamp: string;
  status: 'new' | 'contacted' | 'archived';
}
