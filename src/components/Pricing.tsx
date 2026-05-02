import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    name: "Starter",
    price: "₹2,999",
    period: "/month",
    description: "Perfect for independent tutors and small coaching centers.",
    features: [
      "Up to 100 Students",
      "Live Classes & VOD (100 GB)",
      "Basic Fee Collection",
      "Objective Test Engine",
      "Email Support"
    ]
  },
  {
    name: "Growth",
    price: "₹7,999",
    period: "/month",
    description: "Ideal for growing institutions with multiple batches and teachers.",
    features: [
      "Up to 500 Students",
      "Unlimited VOD Storage",
      "Automated Payroll & CRM",
      "1,000 AI Paper Evaluations/mo",
      "Custom Branded App",
      "Priority Phone Support"
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large scale institutions needing custom integrations and dedicated support.",
    features: [
      "Unlimited Students",
      "Unlimited AI Paper Evaluations",
      "ERP Integration API",
      "White-labeled Platform",
      "Dedicated Account Manager",
      "On-premise Deployment Auth"
    ]
  }
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-zinc-50 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
           <h2 className="text-4xl font-bold tracking-tighter text-zinc-950 mb-4">
            Reasonable pricing for every <span className="text-brand-600 italic font-serif">stage.</span>
          </h2>
          <p className="text-lg text-zinc-500">
            Enterprise-grade infrastructure without the enterprise price tag. Simple, transparent, and scalable.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div 
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative bg-white rounded-3xl p-6 md:p-8 border ${plan.popular ? "border-brand-500 shadow-xl shadow-brand-500/10" : "border-zinc-200"} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-600 text-white text-[10px] font-bold uppercase tracking-[0.2em] py-1 px-3 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold tracking-tight text-zinc-950 mb-2 uppercase">{plan.name}</h3>
                <p className="text-sm text-zinc-500 h-10">{plan.description}</p>
              </div>
              
              <div className="mb-8 flex items-end gap-1">
                <span className="text-5xl font-bold tracking-tighter text-zinc-950">{plan.price}</span>
                <span className="text-zinc-500 pb-1 font-medium">{plan.period}</span>
              </div>
              
              <button className={`w-full py-4 rounded-xl font-medium transition-colors mb-8 ${
                plan.popular 
                  ? "bg-brand-600 text-white hover:bg-brand-700" 
                  : "bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
              }`}>
                {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
              </button>
              
              <div className="flex-1">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-950 mb-4">Features included</p>
                <ul className="space-y-3 pl-0">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0" />
                      <span className="text-zinc-600 text-sm leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
