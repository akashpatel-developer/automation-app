import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Clock, Users, DollarSign } from 'lucide-react';
import { useCases } from '../mock';

const SolutionsPage = () => {
  return (
    <div className="min-h-screen bg-black text-white font-sans pt-20">
      {/* Header Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-black text-center">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-cyan-400 drop-shadow-lg">
            Industry Solutions & Use Cases
          </h1>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Discover how businesses across industries are using our AI and automation
            solutions to boost efficiency, cut costs, and elevate customer experiences.
          </p>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {useCases.map((useCase, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={useCase.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  !isEven ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative group overflow-hidden rounded-2xl ${
                    !isEven ? "lg:col-start-1 lg:row-start-1" : ""
                  }`}
                >
                  <img
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full h-96 object-cover brightness-75 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="px-5 py-2 bg-cyan-500/20 text-cyan-400 border border-cyan-400/40 font-semibold rounded-full backdrop-blur-md text-sm">
                      {useCase.industry}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`space-y-8 ${!isEven ? "lg:col-start-2" : ""}`}>
                  <h2 className="text-3xl md:text-4xl font-bold text-cyan-300">
                    {useCase.title}
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {useCase.description}
                  </p>

                  {/* Metrics */}
                  <div className="bg-gray-900/60 p-6 border border-gray-800 rounded-xl shadow-md hover:shadow-cyan-400/20 transition-shadow">
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="text-cyan-400" size={26} />
                      <span className="text-cyan-400 font-semibold text-lg">
                        {useCase.metrics}
                      </span>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { icon: Clock, label: "Time Saved" },
                      { icon: DollarSign, label: "Cost Reduced" },
                      { icon: Users, label: "Better UX" },
                      { icon: TrendingUp, label: "Scalability" },
                    ].map(({ icon: Icon, label }, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-center sm:justify-start space-x-2 p-3 bg-gray-800/50 border border-gray-700 rounded-lg hover:border-cyan-400/40 transition"
                      >
                        <Icon className="text-cyan-400" size={20} />
                        <span className="text-gray-300 text-sm">{label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 mt-6">
                    <Link
                      to="/contact"
                      className="px-6 py-3 text-lg font-semibold bg-cyan-500 hover:bg-cyan-400 text-black rounded-full shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 transition transform hover:scale-105 flex items-center justify-center gap-2"
                    >
                      Implement Similar Solution
                      <ArrowRight size={20} />
                    </Link>
                    <Link
                      to="/portfolio"
                      className="px-6 py-3 text-lg font-semibold border border-cyan-400 text-cyan-400 rounded-full hover:bg-cyan-400 hover:text-black transition transform hover:scale-105"
                    >
                      View Case Study
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cross-Industry Benefits */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-cyan-400 mb-6">
            Cross-Industry Benefits
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-16">
            Our automation solutions consistently deliver measurable value across industries.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Clock, stat: "40–60%", desc: "Time Saved on Routine Tasks" },
              { icon: DollarSign, stat: "30–50%", desc: "Cost Reduction" },
              { icon: Users, stat: "80%+", desc: "Customer Satisfaction" },
              { icon: TrendingUp, stat: "2–5x", desc: "ROI in First Year" },
            ].map(({ icon: Icon, stat, desc }, i) => (
              <div
                key={i}
                className="p-8 bg-gray-800/50 border border-gray-700 rounded-2xl hover:border-cyan-400/40 hover:shadow-cyan-400/20 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-4">
                  <Icon className="text-cyan-400" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">{stat}</h3>
                <p className="text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-cyan-900/20 to-black text-center">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-300">
            Ready to Transform Your Industry Operations?
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Join industry leaders already revolutionizing their processes through automation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black rounded-full text-lg font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 transition transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Discuss Your Use Case
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-4 border border-cyan-400 text-cyan-400 rounded-full hover:bg-cyan-400 hover:text-black transition transform hover:scale-105 text-lg font-semibold"
            >
              View More Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionsPage;