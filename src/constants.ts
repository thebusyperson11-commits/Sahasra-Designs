import { GalleryItem, Testimonial } from './types';

export const SERVICES = [
  'Full Saree Draping',
  'Pleat Making (Pre-pleating)',
  'Bridal Saree Draping',
  'Saree Draping Tutorial'
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    title: 'Classic Nivi Drape',
    description: 'The timeless and most popular draping style, perfect for any occasion.',
    imageUrl: 'https://images.unsplash.com/photo-1610030469915-9a08fa996e4a?q=80&w=800&auto=format&fit=crop',
    category: 'Traditional'
  },
  {
    id: '2',
    title: 'Pre-Pleated Elegance',
    description: 'Hassle-free pleating done beforehand for a quick and perfect look.',
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    category: 'Service'
  },
  {
    id: '3',
    title: 'Bridal Grandeur',
    description: 'Intricate and secure draping designed to last through the grandest celebrations.',
    imageUrl: 'https://images.unsplash.com/photo-1603969409447-ba8614ad478f?q=80&w=800&auto=format&fit=crop',
    category: 'Bridal'
  },
  {
    id: '4',
    title: 'Modern Fusion',
    description: 'Contemporary styles that blend tradition with modern fashion trends.',
    imageUrl: 'https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=800&auto=format&fit=crop',
    category: 'Modern'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Priyanka R.',
    text: 'Sangeeta did an amazing job! My pleats were so perfectly done, and the saree didn\'t move an inch the whole day.',
    rating: 5
  },
  {
    id: '2',
    name: 'Anjali M.',
    text: 'The pre-pleating service saved me so much time. Highly recommended for busy event mornings!',
    rating: 5
  },
  {
    id: '3',
    name: 'Sneha K.',
    text: 'Beautiful draping. She really understands different fabrics and how to make them look their best.',
    rating: 5
  }
];

export const CONTACT_INFO = {
  name: 'Sangeeta',
  phone: '9901428408',
  address: 'Vidya Nagar, 5th Cross, Near OPD, Bellary',
  tagline: 'Elegance in Every Fold'
};
