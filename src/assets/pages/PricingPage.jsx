import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Star } from 'lucide-react';
import { pricingPlans } from '../mock';

const PricingPage = () => {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Header Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
              Choose the perfect automation plan for your business. All plans include 
              our core features with no hidden costs and flexible upgrade options.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.id} 
                className={`relative bg-gray-900 border p-8 rounded-xl transition-all duration-300 hover:shadow-2xl ${
                  plan.popular 
                    ? 'border-cyan-400 bg-gradient-to-b from-cyan-400/10 to-gray-900' 
                    : 'border-gray-800'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-cyan-400 text-black px-4 py-2 text-sm font-semibold inline-flex items-center gap-2 rounded shadow-md">
                      <Star size={16} fill="currentColor" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="space-y-8">
                  {/* Plan Header */}
                  <div className="text-center space-y-4">
                    <h3 className="text-3xl sm:text-4xl text-white">{plan.name}</h3>
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-center space-x-2">
                        <span className="text-4xl font-bold text-white">{plan.price}</span>
                        <span className="text-gray-400">/{plan.period}</span>
                      </div>
                    </div>
                    <p className="text-gray-400">{plan.description}</p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="text-cyan-400 flex-shrink-0 mt-0.5" size={20} />
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4">
                    <Link 
                      to="/contact"
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 shadow-lg font-bold ${
                        plan.popular 
                          ? 'bg-cyan-500 hover:bg-cyan-400 text-black' 
                          : 'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white'
                      }`}
                    >
                      {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Detailed Feature Comparison
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              See exactly what's included in each plan to make the best choice for your business needs.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl shadow-lg">
            <table className="w-full bg-gray-900 border border-gray-800">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left p-6 text-white font-semibold">Features</th>
                  <th className="text-center p-6 text-white font-semibold">Starter</th>
                  <th className="text-center p-6 text-white font-semibold bg-cyan-400/10">
                    Professional
                    <div className="text-xs text-cyan-400 mt-1">Most Popular</div>
                  </th>
                  <th className="text-center p-6 text-white font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[ /* same rows as before */ 
                  { feature: 'Monthly Interactions', starter: '1,000', professional: '10,000', enterprise: 'Unlimited' },
                  { feature: 'AI Chatbot', starter: 'Basic', professional: 'Advanced NLP', enterprise: 'Custom AI' },
                  { feature: 'Workflow Automation', starter: '✗', professional: '✓', enterprise: '✓' },
                  { feature: 'Multi-language Support', starter: '✗', professional: '✓', enterprise: '✓' },
                  { feature: 'Custom Integrations', starter: '✗', professional: '3 Integrations', enterprise: 'Unlimited' },
                  { feature: 'Analytics & Reporting', starter: 'Basic', professional: 'Advanced', enterprise: 'Custom Dashboard' },
                  { feature: 'Support Level', starter: 'Standard', professional: 'Priority', enterprise: '24/7 Dedicated' },
                  { feature: 'API Access', starter: '✗', professional: '✗', enterprise: '✓' },
                  { feature: 'On-premise Deployment', starter: '✗', professional: '✗', enterprise: '✓' }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-gray-800/50">
                    <td className="p-6 text-gray-300 font-medium">{row.feature}</td>
                    <td className="p-6 text-center text-gray-400">{row.starter}</td>
                    <td className="p-6 text-center text-gray-300 bg-cyan-400/5">{row.professional}</td>
                    <td className="p-6 text-center text-gray-400">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Pricing FAQ
            </h2>
          </div>

          <div className="space-y-6">
            {[ /* same FAQs as before */
              { question: "Can I change plans anytime?", answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle." },
              { question: "Is there a setup fee?", answer: "No setup fees for Starter and Professional plans. Enterprise plans may have custom setup costs depending on complexity." },
              { question: "What happens if I exceed my interaction limits?", answer: "We'll notify you when you approach your limits. You can upgrade your plan or purchase additional interactions as needed." },
              { question: "Do you offer refunds?", answer: "We offer a 14-day money-back guarantee for all plans if you're not satisfied with our service." },
              { question: "Can I get a custom quote?", answer: "Absolutely! Contact our sales team for custom enterprise solutions tailored to your specific requirements." }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-900 border border-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl sm:text-2xl text-white mb-3">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to Get Started?
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
              Choose your plan and start automating your business today. 
              Our team is here to help you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-4 flex items-center gap-2 rounded-lg shadow-xl transition-all duration-300"
              >
                Start Free Consultation <ArrowRight size={20} />
              </Link>
              <Link 
                to="/services" 
                className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white font-bold px-6 py-4 flex items-center justify-center rounded-lg shadow-lg transition-all duration-300"
              >
                Learn More About Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
