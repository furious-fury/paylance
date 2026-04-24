"use client";

import { Wallet, Bell, BarChart3 } from "lucide-react";
import Container from "../components/Container";
import FeatureCard from "../components/FeatureCard";
import AnimatedSection from "../components/AnimatedSection";

const features = [
  {
    icon: Wallet,
    title: "Multi-Currency Wallet",
    description: "Secure multi-currency wallet that auto-converts payments, making global transactions seamless and hassle-free.",
  },
  {
    icon: Bell,
    title: "Instant Activity Updates",
    description: "Get real-time notifications on transactions, account changes, and important financial activities instantly.",
  },
  {
    icon: BarChart3,
    title: "Live Revenue Monitoring",
    description: "Track earnings in real-time with built-in insights for smarter decisions and better financial planning.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-white">
      <Container>
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Powerful Features For{" "}
            <span className="text-blue-600">Simple Finances</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
