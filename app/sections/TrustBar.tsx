"use client";

import { motion } from "framer-motion";
import Container from "../components/Container";

// Placeholder company logos
const companies = [
  "Gladia", "Coinbase", "DeFolt", "Formance", "Truvi",
  "POSITIVE", "INFINIT", "OCUS", "minilith", "ScorePlay"
];

export default function TrustBar() {
  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-slate-500 mb-8">Trusted by 5,000+ companies</p>
          
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-6 lg:gap-x-12">
            {companies.map((company, index) => (
              <motion.div
                key={company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <span className="text-lg font-semibold tracking-tight">{company}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
