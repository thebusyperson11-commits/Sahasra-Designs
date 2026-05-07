/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans">
      {/* Background grain/texture effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Hero />
        
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <Gallery />
        </motion.section>

        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <Testimonials />
        </motion.section>

        <div className="py-24">
          <BookingForm />
        </div>
      </main>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Footer />
      </div>
    </div>
  );
}
