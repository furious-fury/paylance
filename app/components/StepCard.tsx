"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StepCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  step: number;
  delay?: number;
  isLast?: boolean;
}

export default function StepCard({ icon: Icon, title, description, step, delay = 0, isLast = false }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="relative flex flex-col items-center text-center"
    >
      {/* Connector line */}
      {!isLast && (
        <div className="hidden lg:block absolute top-8 left-[60%] w-[calc(100%-20px)] h-0.5 bg-slate-200" />
      )}
      
      {/* Step number badge */}
      <div className="relative z-10 w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7 text-blue-600" />
      </div>
      
      {/* Step indicator */}
      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold mb-3">
        {step}
      </div>
      
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm max-w-xs">{description}</p>
    </motion.div>
  );
}
