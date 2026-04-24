"use client";

import { UserPlus, Link2, LineChart } from "lucide-react";
import Container from "../components/Container";
import StepCard from "../components/StepCard";
import AnimatedSection from "../components/AnimatedSection";

const steps = [
  {
    icon: UserPlus,
    title: "Sign Up",
    description: "Create your account in just 2 minutes with a simple, hassle-free signup process.",
  },
  {
    icon: Link2,
    title: "Connect Bank/Wallet",
    description: "Securely link your bank or wallet in one click for safe transactions.",
  },
  {
    icon: LineChart,
    title: "Start Tracking & Managing",
    description: "Get a clear view of all your finances in one smart, easy-to-use dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-slate-50">
      <Container>
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Manage Finances In{" "}
            <span className="text-blue-600">Just A Few Steps</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <StepCard
              key={step.title}
              icon={step.icon}
              title={step.title}
              description={step.description}
              step={index + 1}
              delay={index * 0.15}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
