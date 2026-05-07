import { GalleryItem, Testimonial } from './types';

export const SERVICES = [
  'Full Saree Draping & Styling',
  'Pre-pleating (Box Folding)',
  'Professional Makeup Services',
  'Wedding Hairstyles',
  'Marriage Gifts & Trousseau',
  'Bridal Packages'
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    title: 'Classic Nivi Drape',
    description: 'The timeless and most popular draping style, perfectly fitted to your silhouette.',
    imageUrl: 'https://images.unsplash.com/photo-1610030469915-9a08fa996e4a?q=80&w=800&auto=format&fit=crop',
    category: 'Saree Draping'
  },
  {
    id: '2',
    title: 'Bridal Makeup & Hair',
    description: 'Exquisite makeup and traditional hairstyles to complete your wedding look.',
    imageUrl: 'https://images.unsplash.com/photo-1620912189865-1e34927a4b64?q=80&w=800&auto=format&fit=crop',
    category: 'Beauty'
  },
  {
    id: '3',
    title: 'Bespoke Marriage Gifts',
    description: 'Curated gift hampers and traditional return gifts for your special guests.',
    imageUrl: 'https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=800&auto=format&fit=crop',
    category: 'Gifts'
  },
  {
    id: '4',
    title: 'Pre-Pleated Perfection',
    description: 'Hassle-free pre-pleating services for quick draping on event days.',
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    category: 'Pleating'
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
  tagline: 'Elegance in Every Fold',
  instagram: 'https://www.instagram.com/sahasra.designs.pleates'
};
