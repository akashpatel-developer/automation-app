import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Workflow, Headphones, ShoppingCart, Cpu, CheckCircle } from 'lucide-react';
import { services } from '../mock';

const iconMap = {
  MessageCircle,
  Workflow,
  Headphones,
  ShoppingCart,
  Cpu,
};

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-950 text-center">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            Our Automation Services
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Smart AI and automation solutions built to elevate productivity,
            enhance customer experience, and unlock growth.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  !isEven ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                {/* Content */}
                <div className={`${!isEven ? "lg:col-start-2" : ""}`}>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30">
                        <IconComponent className="text-cyan-400" size={40} />
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-semibold text-white">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-gray-300 text-lg leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="mt-6 space-y-4">
                    <h3 className="text-2xl font-semibold text-cyan-400">
                      Key Features:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 bg-gray-800/40 p-3 rounded-lg hover:bg-gray-800/70 transition"
                        >
                          <CheckCircle
                            className="text-cyan-400 flex-shrink-0"
                            size={20}
                          />
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      to="/contact"
                      className="px-8 py-3 text-lg font-medium bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-lg hover:shadow-cyan-400/50 transition-transform hover:scale-105 flex items-center gap-2"
                    >
                      Get Started <ArrowRight size={20} />
                    </Link>
                    <button className="px-8 py-3 text-lg font-medium border border-cyan-500 rounded-full text-cyan-400 hover:bg-cyan-500 hover:text-black shadow-lg hover:shadow-cyan-500/40 transition-transform hover:scale-105">
                      Learn More
                    </button>
                  </div>
                </div>

                {/* Visual Section */}
                <div className={`${!isEven ? "lg:col-start-1" : ""}`}>
                  <div className="bg-gray-900/60 rounded-2xl border border-gray-700 shadow-xl p-8 hover:shadow-cyan-500/30 transition">
                    <div className="flex justify-center mb-6">
                      <div className="w-24 h-24 bg-cyan-400/20 rounded-full flex items-center justify-center animate-pulse">
                        <IconComponent className="text-cyan-400" size={48} />
                      </div>
                    </div>

                    <div className="space-y-3">
                      {service.features.slice(0, 3).map((f, i) => (
                        <div
                          key={i}
                          className="flex justify-between items-center bg-gray-800/60 p-4 rounded-lg border border-gray-700"
                        >
                          <span className="text-gray-300">{f}</span>
                          <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-950">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-cyan-400 mb-10">
            Our Implementation Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                step: "01",
                title: "Discovery & Analysis",
                description:
                  "We analyze your current processes and identify automation opportunities.",
              },
              {
                step: "02",
                title: "Solution Design",
                description:
                  "We create a custom automation strategy tailored to your needs.",
              },
              {
                step: "03",
                title: "Development & Testing",
                description:
                  "We ensure high-quality, reliable automations through agile testing.",
              },
              {
                step: "04",
                title: "Deployment & Support",
                description:
                  "We deploy seamlessly and provide continuous optimization.",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="p-6 bg-gray-900/60 rounded-xl border border-gray-700 shadow-lg hover:shadow-cyan-400/30 transition"
              >
                <div className="w-16 h-16 mx-auto bg-cyan-400/20 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-cyan-400">
                    {p.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-400 text-sm">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-cyan-600/20 via-blue-800/20 to-black text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
            Ready to Automate Your Business?
          </h2>
          <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto mb-10">
            Let’s build the future together with smart automation solutions that
            save time, cut costs, and supercharge your performance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 text-lg font-medium bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-xl hover:shadow-cyan-400/50 hover:scale-105 transition"
            >
              Schedule Consultation <ArrowRight size={20} className="inline" />
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-4 text-lg font-medium border border-cyan-500 rounded-full text-cyan-400 hover:bg-cyan-500 hover:text-black shadow-xl hover:shadow-cyan-400/40 hover:scale-105 transition"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
