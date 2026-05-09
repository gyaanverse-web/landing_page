import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export default function Pricing() {
  const { t } = useTranslation();

  const plans = [
    {
      name: t('pricing.plan_starter_name'),
      price: "₹2,999",
      period: t('pricing.plan_starter_period'),
      description: t('pricing.plan_starter_desc'),
      features: [
        t('pricing.f_100_students'),
        t('pricing.f_live_vod_100'),
        t('pricing.f_basic_fee'),
        t('pricing.f_obj_test'),
        t('pricing.f_email_support')
      ]
    },
    {
      name: t('pricing.plan_growth_name'),
      price: "₹7,999",
      period: t('pricing.plan_growth_period'),
      description: t('pricing.plan_growth_desc'),
      features: [
        t('pricing.f_500_students'),
        t('pricing.f_unlimited_vod'),
        t('pricing.f_payroll_crm'),
        t('pricing.f_1000_eval'),
        t('pricing.f_custom_app'),
        t('pricing.f_priority_phone')
      ],
      popular: true,
    },
    {
      name: t('pricing.plan_enterprise_name'),
      price: "Custom",
      period: "",
      description: t('pricing.plan_enterprise_desc'),
      features: [
        t('pricing.f_unlimited_students'),
        t('pricing.f_unlimited_eval'),
        t('pricing.f_erp_api'),
        t('pricing.f_white_label'),
        t('pricing.f_ded_manager'),
        t('pricing.f_on_prem')
      ]
    }
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 bg-zinc-50 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
           <h2 className="text-4xl font-bold tracking-tighter text-zinc-950 mb-4">
            {t('pricing.title_pt1')} <span className="text-brand-600 italic font-serif">{t('pricing.title_pt2')}</span>
          </h2>
          <p className="text-lg text-zinc-500">
            {t('pricing.desc')}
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
                  {t('pricing.most_popular')}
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
                {plan.price === "Custom" ? t('pricing.contact_sales') : t('pricing.start_trial')}
              </button>
              
              <div className="flex-1">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-950 mb-4">{t('pricing.features_included')}</p>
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
