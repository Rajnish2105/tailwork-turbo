"use client";

import Navbar from "@/components/nav";
import { Check, Sparkles, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const plans = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for getting started",
    icon: Sparkles,
    features: [
      "Up to 10 projects",
      "5GB storage",
      "Basic analytics",
      "Community support",
      "Monthly updates",
    ],
    cta: "Get Started",
    highlighted: false,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Professional",
    price: "$79",
    description: "For growing teams",
    icon: Zap,
    features: [
      "Unlimited projects",
      "100GB storage",
      "Advanced analytics",
      "Priority support",
      "Weekly updates",
      "Custom integrations",
      "Team collaboration",
    ],
    cta: "Start Free Trial",
    highlighted: true,
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations",
    icon: Shield,
    features: [
      "Everything in Professional",
      "Unlimited storage",
      "Custom analytics",
      "24/7 dedicated support",
      "Real-time updates",
      "Advanced security",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    highlighted: false,
    color: "from-blue-500 to-purple-500",
  },
];

const faqs = [
  {
    q: "Can I change plans anytime?",
    a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.",
  },
  {
    q: "Do you offer discounts for annual billing?",
    a: "Yes! Save 20% when you choose annual billing instead of monthly. Contact our sales team for custom enterprise pricing.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards, PayPal, and wire transfers for enterprise customers.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes, the Professional plan includes a 14-day free trial. No credit card required to get started.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <Navbar />

      {/* Hero Section */}
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Badge
            variant="outline"
            className="mb-4 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
          >
            Pricing Plans
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Always flexible to scale.
          </p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <Card
                key={plan.name}
                className={`relative backdrop-blur-xl border-2 transition-all duration-300 ${
                  plan.highlighted
                    ? "border-cyan-500/50 bg-linear-to-br from-cyan-500/10 via-blue-500/10 to-transparent shadow-2xl shadow-cyan-500/20 lg:scale-105 hover:shadow-cyan-500/30"
                    : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 shadow-xl"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-linear-to-r from-cyan-500 to-blue-500 text-black font-semibold border-0 shadow-lg">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-linear-to-br ${plan.color} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <div>
                    <CardTitle className="text-2xl font-bold text-white">
                      {plan.name}
                    </CardTitle>
                    <CardDescription className="text-slate-400 mt-2">
                      {plan.description}
                    </CardDescription>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold bg-linear-to-r from-white to-slate-300 bg-clip-text text-transparent">
                      {plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="text-slate-400 text-sm">/month</span>
                    )}
                  </div>
                </CardHeader>

                <CardContent>
                  <Button
                    className={`w-full py-6 text-base font-semibold transition-all ${
                      plan.highlighted
                        ? "bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105"
                        : "bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40"
                    }`}
                  >
                    {plan.cta}
                  </Button>

                  <Separator className="my-6 bg-white/10" />

                  <div className="space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 rounded-full p-0.5 ${
                            plan.highlighted
                              ? "bg-linear-to-r from-cyan-500 to-blue-500"
                              : "bg-white/20"
                          }`}
                        >
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm text-slate-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-5xl mx-auto px-4 pb-20">
        <Card className="backdrop-blur-xl bg-white/5 border-white/10 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {faqs.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-white mb-3">
                  {item.q}
                </h3>
                <p className="text-slate-400 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* CTA Section */}
      <div className="max-w-5xl mx-auto px-4 pb-20">
        <Card className="backdrop-blur-xl bg-linear-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border-cyan-500/50 shadow-2xl shadow-cyan-500/20">
          <CardContent className="p-12 text-center">
            <h2 className="text-4xl font-bold mb-4 bg-linear-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Ready to Get Started?
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of developers who are already building amazing
              projects with TailWork.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105 transition-all"
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 hover:border-white/40 font-semibold"
              >
                Contact Sales
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
