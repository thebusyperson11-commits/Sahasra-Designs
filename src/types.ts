export interface Appointment {
  id?: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  service: string;
  notes?: string;
  createdAt: any;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}
