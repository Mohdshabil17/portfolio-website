import { motion } from "framer-motion";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Hero />
    </motion.div>
  );
}
