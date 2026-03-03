import { motion } from 'framer-motion';
import Hero from '../components/landing/Hero';
import NewArrivals from '../components/landing/NewArrivals';
import CuratedCollections from '../components/landing/CuratedCollections';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <NewArrivals />
      <CuratedCollections />
    </motion.div>
  );
}

