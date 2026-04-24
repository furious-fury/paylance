"use client";

import Container from "../components/Container";
import TestimonialCard from "../components/TestimonialCard";
import AnimatedSection from "../components/AnimatedSection";

const testimonials = [
  {
    quote: "Running a business means every financial decision matters. This platform gives me real-time insights into cash flow and spending, helping me plan ahead with confidence.",
    author: "Cody Loo",
    role: "Chief Financial Officer",
    rating: 4.8,
  },
  {
    quote: "The analytics & reports make tax season so much easier. I can track expenses, categorize transactions, and export everything with just a few clicks.",
    author: "Anika",
    role: "Agency Business",
    rating: 4.5,
  },
  {
    quote: "I love how intuitive the dashboard is. I can see all my accounts in one place, transfer money instantly, and the mobile app is just as powerful.",
    author: "Marcus Chen",
    role: "Startup Founder",
    rating: 4.9,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-slate-50">
      <Container>
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Trusted By People{" "}
            <span className="text-blue-600">Like You</span>
          </h2>
          <p className="text-slate-600">
            Thousands of users rely on us every day to manage their money with confidence and ease.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.author}
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
              rating={testimonial.rating}
              delay={index * 0.1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
