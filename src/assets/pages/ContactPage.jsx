// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { ArrowRight, Mail, Phone, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
// import { contactInfo, faqs } from '../mock';
// import { toast } from 'sonner';

// const ContactPage = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     businessType: '',
//     message: '',
//     budget: '',
//     timeline: ''
//   });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Mock form submission
//     toast.success('Thank you for your message! We\'ll get back to you within 24 hours.');
    
//     // Reset form
//     setFormData({
//       name: '',
//       email: '',
//       businessType: '',
//       message: '',
//       budget: '',
//       timeline: ''
//     });
//   };

//   const handleWhatsAppClick = () => {
//     const message = `Hi NavAstra Team! I'm interested in learning more about your AI and automation solutions.`;
//     const whatsappUrl = `https://wa.me/${contactInfo.whatsapp.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
//     window.open(whatsappUrl, '_blank');
//   };

//   return (
//     <div className="min-h-screen bg-black pt-20">
//       {/* Header Section */}
//       <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <div className="space-y-6">
//             <h1 className="display-large text-white">
//               Get Started Today
//             </h1>
//             <p className="body-large text-gray-300 max-w-4xl mx-auto">
//               Ready to transform your business with AI and automation? Let's discuss your 
//               specific needs and design a solution that delivers real results.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Contact Form & Info */}
//       <section className="py-20 bg-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
//             {/* Contact Form */}
//             <div className="bg-gray-900 border border-gray-800 p-8">
//               <div className="space-y-8">
//                 <div className="space-y-4">
//                   <h2 className="display-medium text-white">Send us a Message</h2>
//                   <p className="body-medium text-gray-300">
//                     Fill out the form below and our team will get back to you within 24 hours 
//                     with a personalized consultation.
//                   </p>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div>
//                       <label htmlFor="name" className="block body-small text-gray-300 mb-2">
//                         Full Name *
//                       </label>
//                       <input
//                         type="text"
//                         id="name"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleInputChange}
//                         required
//                         className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition-colors duration-300"
//                         style={{ borderRadius: '0px' }}
//                         placeholder="Enter your full name"
//                       />
//                     </div>

//                     <div>
//                       <label htmlFor="email" className="block body-small text-gray-300 mb-2">
//                         Email Address *
//                       </label>
//                       <input
//                         type="email"
//                         id="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleInputChange}
//                         required
//                         className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition-colors duration-300"
//                         style={{ borderRadius: '0px' }}
//                         placeholder="your.email@company.com"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div>
//                       <label htmlFor="businessType" className="block body-small text-gray-300 mb-2">
//                         Business Type
//                       </label>
//                       <select
//                         id="businessType"
//                         name="businessType"
//                         value={formData.businessType}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-cyan-400 transition-colors duration-300"
//                         style={{ borderRadius: '0px' }}
//                       >
//                         <option value="">Select business type</option>
//                         <option value="restaurant">Restaurant & Food Service</option>
//                         <option value="ecommerce">E-commerce & Retail</option>
//                         <option value="healthcare">Healthcare & Medical</option>
//                         <option value="finance">Finance & Banking</option>
//                         <option value="education">Education & Training</option>
//                         <option value="hospitality">Hospitality & Tourism</option>
//                         <option value="manufacturing">Manufacturing</option>
//                         <option value="other">Other</option>
//                       </select>
//                     </div>

//                     <div>
//                       <label htmlFor="budget" className="block body-small text-gray-300 mb-2">
//                         Budget Range
//                       </label>
//                       <select
//                         id="budget"
//                         name="budget"
//                         value={formData.budget}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-cyan-400 transition-colors duration-300"
//                         style={{ borderRadius: '0px' }}
//                       >
//                         <option value="">Select budget range</option>
//                         <option value="under-25k">Under ₹25,000/month</option>
//                         <option value="25k-75k">₹25,000 - ₹75,000/month</option>
//                         <option value="75k-150k">₹75,000 - ₹1,50,000/month</option>
//                         <option value="150k-plus">₹1,50,000+/month</option>
//                         <option value="custom">Custom Enterprise Solution</option>
//                       </select>
//                     </div>
//                   </div>

//                   <div>
//                     <label htmlFor="timeline" className="block body-small text-gray-300 mb-2">
//                       Project Timeline
//                     </label>
//                     <select
//                       id="timeline"
//                       name="timeline"
//                       value={formData.timeline}
//                       onChange={handleInputChange}
//                       className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-cyan-400 transition-colors duration-300"
//                       style={{ borderRadius: '0px' }}
//                     >
//                       <option value="">Select timeline</option>
//                       <option value="immediate">Immediate (Within 1 month)</option>
//                       <option value="short">Short-term (1-3 months)</option>
//                       <option value="medium">Medium-term (3-6 months)</option>
//                       <option value="long">Long-term (6+ months)</option>
//                       <option value="exploring">Just exploring options</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label htmlFor="message" className="block body-small text-gray-300 mb-2">
//                       Project Details *
//                     </label>
//                     <textarea
//                       id="message"
//                       name="message"
//                       value={formData.message}
//                       onChange={handleInputChange}
//                       required
//                       rows="6"
//                       className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition-colors duration-300 resize-vertical"
//                       style={{ borderRadius: '0px' }}
//                       placeholder="Please describe your current challenges, automation goals, and any specific requirements..."
//                     />
//                   </div>

//                   <button type="submit" className="btn-primary w-full">
//                     Send Message
//                     <Send size={20} />
//                   </button>
//                 </form>
//               </div>
//             </div>

//             {/* Contact Information */}
//             <div className="space-y-8">
//               <div className="space-y-6">
//                 <h2 className="display-medium text-white">Get in Touch</h2>
//                 <p className="body-medium text-gray-300">
//                   Prefer to speak directly? Reach out to us through any of these channels 
//                   for immediate assistance.
//                 </p>
//               </div>

//               {/* Contact Methods */}
//               <div className="space-y-6">
//                 <a 
//                   href={`mailto:${contactInfo.email}`}
//                   className="flex items-start space-x-4 p-6 bg-gray-900 border border-gray-800 hover:border-cyan-400 transition-colors duration-300 group"
//                 >
//                   <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center group-hover:bg-cyan-400/30 transition-colors duration-300">
//                     <Mail className="text-cyan-400" size={24} />
//                   </div>
//                   <div className="space-y-1">
//                     <h3 className="heading-3 text-white">Email Us</h3>
//                     <p className="body-small text-gray-400">Send us an email anytime</p>
//                     <p className="body-small text-cyan-400">{contactInfo.email}</p>
//                   </div>
//                 </a>

//                 <a 
//                   href={`tel:${contactInfo.phone}`}
//                   className="flex items-start space-x-4 p-6 bg-gray-900 border border-gray-800 hover:border-cyan-400 transition-colors duration-300 group"
//                 >
//                   <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center group-hover:bg-cyan-400/30 transition-colors duration-300">
//                     <Phone className="text-cyan-400" size={24} />
//                   </div>
//                   <div className="space-y-1">
//                     <h3 className="heading-3 text-white">Call Us</h3>
//                     <p className="body-small text-gray-400">Mon-Fri, 9 AM - 7 PM IST</p>
//                     <p className="body-small text-cyan-400">{contactInfo.phone}</p>
//                   </div>
//                 </a>

//                 <button 
//                   onClick={handleWhatsAppClick}
//                   className="flex items-start space-x-4 p-6 bg-gray-900 border border-gray-800 hover:border-cyan-400 transition-colors duration-300 group w-full text-left"
//                 >
//                   <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center group-hover:bg-cyan-400/30 transition-colors duration-300">
//                     <MessageCircle className="text-cyan-400" size={24} />
//                   </div>
//                   <div className="space-y-1">
//                     <h3 className="heading-3 text-white">WhatsApp</h3>
//                     <p className="body-small text-gray-400">Quick chat for immediate queries</p>
//                     <p className="body-small text-cyan-400">{contactInfo.whatsapp}</p>
//                   </div>
//                 </button>

//                 <div className="flex items-start space-x-4 p-6 bg-gray-900 border border-gray-800">
//                   <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center">
//                     <MapPin className="text-cyan-400" size={24} />
//                   </div>
//                   <div className="space-y-1">
//                     <h3 className="heading-3 text-white">Visit Us</h3>
//                     <p className="body-small text-gray-400">Our office location</p>
//                     <p className="body-small text-gray-300">{contactInfo.address}</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Business Hours */}
//               <div className="bg-gray-900 border border-gray-800 p-6">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center">
//                     <Clock className="text-cyan-400" size={24} />
//                   </div>
//                   <div className="space-y-3">
//                     <h3 className="heading-3 text-white">Business Hours</h3>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex justify-between">
//                         <span className="text-gray-400">Monday - Friday:</span>
//                         <span className="text-gray-300">9:00 AM - 7:00 PM IST</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-400">Saturday:</span>
//                         <span className="text-gray-300">10:00 AM - 4:00 PM IST</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-400">Sunday:</span>
//                         <span className="text-gray-300">Closed</span>
//                       </div>
//                     </div>
//                     <p className="body-small text-cyan-400">Emergency support available 24/7</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-20 bg-gray-900/30">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="display-medium text-white mb-6">
//               Frequently Asked Questions
//             </h2>
//             <p className="body-large text-gray-300 max-w-3xl mx-auto">
//               Get quick answers to common questions about our automation solutions and services.
//             </p>
//           </div>

//           <Accordion type="single" collapsible className="space-y-4">
//             {faqs.map((faq) => (
//               <AccordionItem 
//                 key={faq.id} 
//                 value={`item-${faq.id}`}
//                 className="bg-gray-900 border border-gray-800 px-6"
//               >
//                 <AccordionTrigger className="text-left hover:text-cyan-400 transition-colors duration-300 py-6">
//                   <span className="heading-3 text-white">{faq.question}</span>
//                 </AccordionTrigger>
//                 <AccordionContent className="pb-6">
//                   <p className="body-medium text-gray-300">{faq.answer}</p>
//                 </AccordionContent>
//               </AccordionItem>
//             ))}
//           </Accordion>

//           <div className="text-center mt-12">
//             <p className="body-medium text-gray-300 mb-6">
//               Still have questions? We're here to help!
//             </p>
//             <Link to="/blog" className="btn-secondary">
//               Visit Our Blog for More Insights
//               <ArrowRight size={20} />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Map Section */}
//       <section className="py-20 bg-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="display-medium text-white mb-6">Find Us</h2>
//             <p className="body-large text-gray-300">
//               Located in the heart of Gurugram's tech hub
//             </p>
//           </div>

//           <div className="bg-gray-900 border border-gray-800 p-8">
//             <div className="aspect-w-16 aspect-h-9 bg-gray-800 flex items-center justify-center">
//               <div className="text-center space-y-4">
//                 <MapPin className="text-cyan-400 mx-auto" size={48} />
//                 <div className="space-y-2">
//                   <h3 className="heading-3 text-white">Our Office Location</h3>
//                   <p className="body-medium text-gray-300">{contactInfo.address}</p>
//                   <p className="body-small text-gray-400">
//                     Interactive map integration available in full implementation
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default ContactPage;


import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { contactInfo, faqs } from "../mock";
import { toast } from "sonner";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessType: "",
    message: "",
    budget: "",
    timeline: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thank you for your message! We'll get back to you within 24 hours.");
    setFormData({
      name: "",
      email: "",
      businessType: "",
      message: "",
      budget: "",
      timeline: "",
    });
  };

  const handleWhatsAppClick = () => {
    const message = `Hi NavAstra Team! I'm interested in learning more about your AI and automation solutions.`;
    const whatsappUrl = `https://wa.me/${contactInfo.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Header */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-black text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">
            Get Started Today
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to transform your business with AI and automation? Let’s
            discuss your specific needs and design a solution that delivers
            results.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 shadow-xl">
            <h2 className="text-3xl sm:text-4xl text-white mb-6">
              Send us a Message
            </h2>
            <p className="text-gray-400 mb-10">
              Fill out the form below and our team will get back to you within
              24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Full Name *"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:border-cyan-400 focus:outline-none transition"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Email Address *"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:border-cyan-400 focus:outline-none transition"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:border-cyan-400 focus:outline-none transition"
                >
                  <option value="">Select Business Type</option>
                  <option>Restaurant & Food Service</option>
                  <option>E-commerce & Retail</option>
                  <option>Healthcare & Medical</option>
                  <option>Finance & Banking</option>
                  <option>Education & Training</option>
                  <option>Hospitality & Tourism</option>
                  <option>Manufacturing</option>
                  <option>Other</option>
                </select>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:border-cyan-400 focus:outline-none transition"
                >
                  <option value="">Select Budget Range</option>
                  <option>Under ₹25,000/month</option>
                  <option>₹25,000 - ₹75,000/month</option>
                  <option>₹75,000 - ₹1,50,000/month</option>
                  <option>₹1,50,000+/month</option>
                  <option>Custom Enterprise Solution</option>
                </select>
              </div>

              <select
                name="timeline"
                value={formData.timeline}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:border-cyan-400 focus:outline-none transition"
              >
                <option value="">Select Project Timeline</option>
                <option>Immediate (1 month)</option>
                <option>Short-term (1-3 months)</option>
                <option>Medium-term (3-6 months)</option>
                <option>Long-term (6+ months)</option>
                <option>Exploring options</option>
              </select>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows="5"
                placeholder="Describe your project goals or challenges *"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:border-cyan-400 focus:outline-none transition"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-4 rounded-lg shadow-lg transition-transform hover:scale-105 duration-300"
              >
                Send Message <Send size={20} />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl text-white mb-4">
                Get in Touch
              </h2>
              <p className="text-gray-400 mb-6">
                Prefer to speak directly? Reach out via email, phone, or WhatsApp.
              </p>
            </div>

            {/* Email */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-start gap-4 p-6 bg-gray-900 border border-gray-800 rounded-lg hover:border-cyan-400 transition"
            >
              <Mail className="text-cyan-400" size={28} />
              <div>
                <h3 className="text-white text-xl">Email Us</h3>
                <p className="text-gray-400">{contactInfo.email}</p>
              </div>
            </a>

            {/* Phone */}
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-start gap-4 p-6 bg-gray-900 border border-gray-800 rounded-lg hover:border-cyan-400 transition"
            >
              <Phone className="text-cyan-400" size={28} />
              <div>
                <h3 className="text-white text-xl">Call Us</h3>
                <p className="text-gray-400">{contactInfo.phone}</p>
              </div>
            </a>

            {/* WhatsApp */}
            <button
              onClick={handleWhatsAppClick}
              className="flex items-start gap-4 p-6 bg-gray-900 border border-gray-800 rounded-lg hover:border-cyan-400 transition w-full text-left"
            >
              <MessageCircle className="text-cyan-400" size={28} />
              <div>
                <h3 className="text-white text-xl">WhatsApp</h3>
                <p className="text-gray-400">{contactInfo.whatsapp}</p>
              </div>
            </button>

            {/* Location */}
            <div className="flex items-start gap-4 p-6 bg-gray-900 border border-gray-800 rounded-lg">
              <MapPin className="text-cyan-400" size={28} />
              <div>
                <h3 className="text-white text-xl">Visit Us</h3>
                <p className="text-gray-400">{contactInfo.address}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-5xl text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-300 mb-12">
            Get quick answers to common questions about our automation solutions.
          </p>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={`item-${faq.id}`}
                className="bg-gray-900 border border-gray-800 rounded-lg px-6"
              >
                <AccordionTrigger className="text-left text-white py-5 hover:text-cyan-400 transition">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-gray-400">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12">
            <p className="text-gray-300 mb-6">
              Still have questions? We're here to help!
            </p>
            <Link
              to="/blog"
              className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 mx-auto w-fit transition-all duration-300"
            >
              Visit Our Blog <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gray-900 to-black text-center">
        <h2 className="text-4xl sm:text-5xl text-white mb-6">
          Let’s Build Something Amazing
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10">
          Contact us to start your automation journey today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-4 flex items-center justify-center gap-2 rounded-lg shadow-lg transition-transform hover:scale-105"
          >
            Start Free Consultation <ArrowRight size={20} />
          </Link>
          <Link
            to="/services"
            className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white font-bold px-6 py-4 flex items-center justify-center rounded-lg shadow-lg transition-transform hover:scale-105"
          >
            Explore Services
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
