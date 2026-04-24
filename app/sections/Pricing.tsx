"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../components/Container";
import PricingCard from "../components/PricingCard";
import AnimatedSection from "../components/AnimatedSection";

const plans = [
  {
    name: "Starter Plan",
    description: "Perfect for personal use",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Up to 100 transactions/month",
      "Basic security protection",
      "Email support",
    ],
  },
  {
    name: "Pro Plan",
    description: "For growing users and advanced needs",
    monthlyPrice: 19,
    yearlyPrice: 190,
    features: [
      "Up to 500 transactions/month",
      "Enhanced security",
      "Detailed transaction reports",
      "Priority email & chat support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise Plan",
    description: "For high-volume business operations",
    monthlyPrice: 29,
    yearlyPrice: 290,
    features: [
      "Unlimited transactions",
      "Premium security & fraud protection",
      "Advanced transaction analytics",
      "Priority email & chat support",
    ],
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 lg:py-32 bg-white">
      <Container>
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Pick A Plan To Manage{" "}
            <span className="text-blue-600">Your Money Smarter</span>
          </h2>
        </AnimatedSection>

        {/* Toggle */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center bg-slate-100 rounded-full p-1.5">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                !isAnnual 
                  ? "bg-white text-slate-900 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                isAnnual 
                  ? "bg-white text-slate-900 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Annual
              <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.name}
              name={plan.name}
              description={plan.description}
              price={isAnnual ? plan.yearlyPrice : plan.monthlyPrice}
              period={isAnnual ? "year" : "month"}
              features={plan.features}
              highlighted={plan.highlighted}
              delay={index * 0.1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
