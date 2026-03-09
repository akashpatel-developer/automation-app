import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Zap,
  Shield,
  Users,
  Star,
  CheckCircle,
} from "lucide-react";
import Spline from "@splinetool/react-spline";
import { companyInfo, services, testimonials, useCases } from "../mock";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center pt-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        {/* Left */}
        <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
            {companyInfo.tagline}
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-lg mx-auto lg:mx-0">
            Transform your business operations with cutting-edge AI and
            automation solutions. Save time, reduce costs, and scale efficiently
            with our intelligent systems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              to="/contact"
              className="btn btn-primary btn-lg flex items-center gap-2 justify-center px-6 py-3 text-lg"
            >
              Get Started <ArrowRight size={20} />
            </Link>
            <Link
              to= "/contact"
             className="btn btn-secondary btn-lg px-6 py-3 text-lg">
              Book a Demo
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8 max-w-md mx-auto lg:mx-0">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-1">
                50+
              </div>
              <div className="text-sm text-gray-400">Clients Served</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-1">
                40%
              </div>
              <div className="text-sm text-gray-400">Cost Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-1">
                24/7
              </div>
              <div className="text-sm text-gray-400">AI Support</div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="w-full lg:w-1/2 flex justify-center mt-12 lg:mt-0">
          <div className="w-[90%] sm:w-[400px] md:w-[500px] lg:w-[600px] xl:w-[700px] h-[400px] sm:h-[500px] md:h-[600px]">
            <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900/50 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-6">
            Why Choose NavAstra Automation?
          </h2>
          <p className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            We combine cutting-edge AI technology with deep business expertise
            to deliver automation solutions that actually work for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {[
            { icon: Bot, title: "AI-Powered", desc: "Advanced AI algorithms that learn and adapt to your business needs" },
            { icon: Zap, title: "Lightning Fast", desc: "Rapid deployment with instant results and measurable ROI" },
            { icon: Shield, title: "Secure & Reliable", desc: "Enterprise-grade security with 99.9% uptime guarantee" },
            { icon: Users, title: "Expert Support", desc: "24/7 dedicated support team with automation expertise" },
          ].map((feature, i) => (
            <div key={i} className="text-center space-y-4 p-6 bg-gray-800/70 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-cyan-400/20 hover:border-cyan-400 transition-all duration-300">
              <div className="w-16 h-16 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto">
                <feature.icon className="text-cyan-400" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="text-gray-300 text-sm sm:text-base">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-black px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-6">
            Our Automation Solutions
          </h2>
          <p className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            From AI chatbots to complete workflow automation, we provide comprehensive solutions tailored to your industry needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.slice(0,3).map((service) => (
            <div key={service.id} className="bg-gray-900 border border-gray-800 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-cyan-400/20 hover:border-cyan-400 transition-all duration-300 p-8 flex flex-col">
              <div className="flex-1 space-y-6">
                <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center">
                  <Bot className="text-cyan-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                </div>
                <div className="space-y-2">
                  {service.features.slice(0,2).map((feature, i) => (
                    <div key={i} className="flex items-center space-x-2 text-gray-300 text-sm sm:text-base">
                      <CheckCircle className="text-cyan-400" size={16}/> <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <Link to="/services" className="w-full inline-block text-center px-5 py-3 rounded-xl font-medium text-white bg-cyan-500 hover:bg-cyan-400 active:bg-cyan-600 transition-colors duration-300">
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link to="/services" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg hover:from-cyan-400 hover:to-blue-500 active:from-cyan-600 active:to-blue-700 transition-all duration-300">
            View All Services <ArrowRight size={22} />
          </Link>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gray-900/30 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-6">Industry Solutions</h2>
          <p className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            See how businesses across different industries are transforming their operations with our AI and automation solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {useCases.slice(0,3).map((useCase) => (
            <div key={useCase.id} className="group cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-cyan-400/20 transition-all duration-200 bg-gray-900 border border-gray-800">
              <div className="relative overflow-hidden">
                <img src={useCase.image} alt={useCase.title} className="w-full h-56 sm:h-64 md:h-72 object-cover filter brightness-75 group-hover:brightness-100 group-hover:scale-105 transition-all duration-200" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="inline-block px-3 py-1 bg-cyan-400/20 text-cyan-400 text-sm font-medium rounded-full">
                    {useCase.industry}
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors duration-200">{useCase.title}</h3>
                <p className="text-gray-400 text-sm sm:text-base">{useCase.description}</p>
                <div className="text-cyan-400 font-medium text-sm sm:text-base">{useCase.metrics}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link to="/solutions" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg hover:from-cyan-400 hover:to-blue-500 active:from-cyan-600 active:to-blue-700 transition-all duration-200">
            Explore All Solutions <ArrowRight size={22} />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-black px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-6">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-gray-900 border border-gray-800 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-cyan-400/20 transition-all duration-200 p-8 flex flex-col">
              <div className="flex mb-4">{[...Array(t.rating)].map((_, i) => <Star key={i} className="text-yellow-400 fill-current" size={20} />)}</div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-6 italic flex-1">"{t.testimonial}"</p>
              <div className="flex items-center space-x-4 mt-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover"/>
                <div>
                  <div className="font-semibold text-white text-sm sm:text-base">{t.name}</div>
                  <div className="text-gray-400 text-xs sm:text-sm">{t.position}</div>
                  <div className="text-cyan-400 text-xs sm:text-sm">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-center px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            Ready to Transform Your Business?
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Join hundreds of businesses that have already automated their operations with our AI solutions.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium bg-cyan-500 hover:bg-cyan-400 text-black transition-all">
              Start Your Automation Journey <ArrowRight size={20} />
            </Link>
            <Link to="/pricing" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium bg-gray-800 hover:bg-gray-700 text-white transition-all">
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage;



