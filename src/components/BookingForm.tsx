import React, { useId, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Phone, User, MessageSquare, CheckCircle } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../constants';
import { db, auth, serverTimestamp } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    service: SERVICES[0],
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const path = 'appointments';
    try {
      await addDoc(collection(db, path), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="gold-border p-8 text-center rounded-2xl bg-brand-surface max-w-md mx-auto"
      >
        <div className="w-16 h-16 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-brand-gold w-8 h-8" />
        </div>
        <h3 className="font-serif text-2xl mb-2">Booking Received!</h3>
        <p className="text-white/60 mb-6 font-light">
          Thank you for choosing Sahasra. {CONTACT_INFO.name} will contact you shortly to confirm your appointment and share payment details via {CONTACT_INFO.phone}.
        </p>
        <button 
          onClick={() => {
            setIsSuccess(false);
            setFormData({ name: '', phone: '', date: '', service: SERVICES[0], notes: '' });
          }}
          className="bg-brand-gold text-brand-black px-6 py-2 rounded-full font-bold hover:bg-white transition-colors"
        >
          Book Another
        </button>
      </motion.div>
    );
  }

  return (
    <div id="booking" className="max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="font-serif text-4xl mb-4">Book an Appointment</h2>
        <p className="text-white/60 font-light">Professional draping services at your convenience.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-bold ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/50" />
              <input 
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text" 
                placeholder="Ex: Priya Sharma"
                className="w-full bg-brand-surface border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none transition-all text-sm"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-bold ml-1">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/50" />
              <input 
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel" 
                placeholder="Ex: 99014 28408"
                className="w-full bg-brand-surface border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none transition-all text-sm"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-bold ml-1">Preferred Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/50" />
              <input 
                required
                name="date"
                value={formData.date}
                onChange={handleChange}
                type="date" 
                className="w-full bg-brand-surface border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none transition-all text-sm"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-bold ml-1">Service</label>
            <select 
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full bg-brand-surface border border-white/10 rounded-xl py-3 px-4 focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none transition-all appearance-none cursor-pointer text-sm"
            >
              {SERVICES.map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-bold ml-1">Additional Notes</label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-brand-gold/50" />
            <textarea 
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Any special requests or event details..."
              className="w-full bg-brand-surface border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none transition-all resize-none text-sm"
            />
          </div>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-gold text-brand-black font-bold py-4 rounded-xl shadow-lg shadow-brand-gold/20 hover:bg-white transition-all disabled:opacity-50"
        >
          {isSubmitting ? 'Processing...' : 'Request Appointment'}
        </motion.button>
        
        <p className="text-center text-[10px] text-white/40 italic">
          * Note: Payments are coordinated via phone to ensure a personalized experience.
        </p>
      </form>
    </div>
  );
}
