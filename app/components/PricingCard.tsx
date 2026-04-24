"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  description: string;
  price: number;
  period: string;
  features: string[];
  highlighted?: boolean;
  delay?: number;
}

export default function PricingCard({ 
  name, 
  description, 
  price, 
  period, 
  features, 
  highlighted = false,
  delay = 0 
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
      className={`relative rounded-2xl p-6 border transition-all duration-300 ${
        highlighted 
          ? "bg-gradient-to-b from-blue-600 to-blue-800 text-white border-blue-600 shadow-xl shadow-blue-900/20" 
          : "bg-white border-slate-200 shadow-sm hover:shadow-lg"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
          Most Popular
        </div>
      )}
      
      <div className="mb-4">
        <h3 className={`text-lg font-semibold ${highlighted ? "text-white" : "text-slate-900"}`}>
          {name}
        </h3>
        <p className={`text-sm mt-1 ${highlighted ? "text-blue-100" : "text-slate-500"}`}>
          {description}
        </p>
      </div>
      
      <div className="mb-6">
        <span className={`text-4xl font-bold ${highlighted ? "text-white" : "text-slate-900"}`}>
          ${price}
        </span>
        <span className={`text-sm ${highlighted ? "text-blue-200" : "text-slate-500"}`}>
          /{period}
        </span>
      </div>
      
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
              highlighted ? "bg-blue-500" : "bg-blue-100"
            }`}>
              <Check className={`w-3 h-3 ${highlighted ? "text-white" : "text-blue-600"}`} />
            </div>
            <span className={`text-sm ${highlighted ? "text-blue-100" : "text-slate-600"}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      
      <button 
        className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
          highlighted 
            ? "bg-white text-blue-600 hover:bg-blue-50" 
            : "bg-slate-900 text-white hover:bg-slate-800"
        }`}
      >
        Get {name}
      </button>
    </motion.div>
  );
}
