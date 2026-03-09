
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { ArrowRight, ExternalLink, Calendar, TrendingUp, CheckCircle } from 'lucide-react';
// import { projects, testimonials } from '../mock';

// const PortfolioPage = () => {
//   return (
//     <div className="min-h-screen bg-black pt-20">

//       {/* Header Section */}
//       <section className="py-24 bg-gradient-to-br from-gray-900 to-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <div className="space-y-8">
//             <h1 className="text-4xl md:text-5xl lg:text-4xl font-bold text-white">
//               Our Portfolio & Success Stories
//             </h1>
//             <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
//               Explore our proven track record of delivering transformational automation 
//               solutions that drive real business results across diverse industries.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Featured Projects */}
//       <section className="py-24 bg-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-20">
//             <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
//               Featured Case Studies
//             </h2>
//             <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
//               Detailed analysis of our most impactful automation projects and their measurable outcomes.
//             </p>
//           </div>

//           <div className="space-y-24">
//             {projects.map((project, index) => {
//               const isEven = index % 2 === 0;

//               return (
//                 <div key={project.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                  
//                   {/* Project Image */}
//                   <div className={`relative ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
//                     <div className="relative overflow-hidden group rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-500">
//                       <img 
//                         src={project.image} 
//                         alt={project.title}
//                         className="w-full h-96 md:h-[28rem] object-cover filter brightness-75 group-hover:brightness-90 transition-all duration-500"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-2xl"></div>
//                       <div className="absolute bottom-6 left-6 right-6">
//                         <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h3>
//                         <p className="text-lg text-cyan-400 font-medium">{project.client}</p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Project Details */}
//                   <div className={`space-y-10 ${!isEven ? 'lg:col-start-2' : ''}`}>
//                     <div className="space-y-4">
//                       <div className="flex items-center space-x-3">
//                         <Calendar className="text-cyan-400" size={24} />
//                         <span className="text-lg text-gray-400">Case Study</span>
//                       </div>
//                       <p className="text-lg md:text-xl text-gray-300">{project.description}</p>
//                     </div>

//                     {/* Technologies Used */}
//                     <div className="space-y-4">
//                       <h4 className="text-2xl font-semibold text-white">Technologies Used:</h4>
//                       <div className="flex flex-wrap gap-3">
//                         {project.technologies.map((tech, techIndex) => (
//                           <span 
//                             key={techIndex}
//                             className="px-4 py-2 bg-cyan-400/20 text-cyan-400 text-sm md:text-base font-medium border border-cyan-400/30 rounded-lg"
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Results */}
//                     <div className="bg-gray-900/50 p-8 border border-gray-800 rounded-xl space-y-6 shadow-inner">
//                       <h4 className="text-2xl font-semibold text-white flex items-center space-x-3">
//                         <TrendingUp className="text-cyan-400" size={24} />
//                         <span>Results Achieved</span>
//                       </h4>
                      
//                       <div className="space-y-6">
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                           <div className="space-y-2">
//                             <h5 className="text-lg text-gray-400 font-medium">Before Automation:</h5>
//                             <p className="text-base text-gray-300">{project.results.before}</p>
//                           </div>
//                           <div className="space-y-2">
//                             <h5 className="text-lg text-gray-400 font-medium">After Automation:</h5>
//                             <p className="text-base text-gray-300">{project.results.after}</p>
//                           </div>
//                         </div>
                        
//                         <div className="border-t border-gray-700 pt-4">
//                           <div className="flex items-center space-x-3">
//                             <CheckCircle className="text-cyan-400" size={24} />
//                             <span className="text-lg text-cyan-400 font-semibold">{project.results.savings}</span>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Buttons */}
//                     <div className="flex flex-col sm:flex-row gap-4">
//                       <Link 
//                         to="/contact" 
//                         className="bg-cyan-400 hover:bg-cyan-500 text-black font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 text-lg"
//                       >
//                         Discuss Similar Project
//                         <ArrowRight size={20} />
//                       </Link>
//                       <button 
//                         className="bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg"
//                       >
//                         View Full Case Study
//                         <ExternalLink size={20} />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Client Testimonials */}
//       <section className="py-24 bg-gray-900/30">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-20">
//             <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
//               What Our Clients Say
//             </h2>
//             <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
//               Real feedback from business leaders who have transformed their operations with our solutions.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
//             {testimonials.map((testimonial) => (
//               <div key={testimonial.id} className="bg-gray-900 border border-gray-800 p-8 space-y-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
//                 <div className="flex mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <div key={i} className="w-5 h-5 bg-yellow-400 rounded-full mr-1"></div>
//                   ))}
//                 </div>
                
//                 <blockquote className="text-lg md:text-xl text-gray-300 italic">
//                   "{testimonial.testimonial}"
//                 </blockquote>
                
//                 <div className="flex items-center space-x-4 pt-4 border-t border-gray-800">
//                   <img 
//                     src={testimonial.image} 
//                     alt={testimonial.name}
//                     className="w-16 h-16 rounded-full object-cover"
//                   />
//                   <div>
//                     <div className="text-xl md:text-2xl font-semibold text-white">{testimonial.name}</div>
//                     <div className="text-sm md:text-base text-gray-400">{testimonial.position}</div>
//                     <div className="text-sm md:text-base text-cyan-400">{testimonial.company}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Project Metrics */}
//       <section className="py-24 bg-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Track Record</h2>
//           <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12">
//             Numbers that speak to our commitment to delivering exceptional results.
//           </p>

//           <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
//             <div className="text-center space-y-4">
//               <div className="text-3xl md:text-4xl font-bold text-cyan-400">50+</div>
//               <div className="text-lg md:text-xl text-gray-400">Projects Delivered</div>
//             </div>
//             <div className="text-center space-y-4">
//               <div className="text-3xl md:text-4xl font-bold text-cyan-400">98%</div>
//               <div className="text-lg md:text-xl text-gray-400">Client Satisfaction</div>
//             </div>
//             <div className="text-center space-y-4">
//               <div className="text-3xl md:text-4xl font-bold text-cyan-400">40%</div>
//               <div className="text-lg md:text-xl text-gray-400">Avg. Cost Reduction</div>
//             </div>
//             <div className="text-center space-y-4">
//               <div className="text-3xl md:text-4xl font-bold text-cyan-400">6 Months</div>
//               <div className="text-lg md:text-xl text-gray-400">Avg. ROI Timeline</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Demo Gallery */}
//       <section className="py-24 bg-gray-900/30">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-20">
//             <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
//               Interactive Demos
//             </h2>
//             <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
//               Experience our automation solutions firsthand with these interactive demonstrations.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               {
//                 title: "AI Chatbot Demo",
//                 description: "Experience our multilingual AI chatbot in action",
//                 type: "Interactive Demo",
//                 image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
//               },
//               {
//                 title: "Workflow Automation",
//                 description: "See how we automate complex business processes",
//                 type: "Video Walkthrough",
//                 image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
//               },
//               {
//                 title: "Analytics Dashboard",
//                 description: "Explore our real-time automation analytics",
//                 type: "Live Dashboard",
//                 image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
//               }
//             ].map((demo, index) => (
//               <div key={index} className="group cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
//                 <div className="relative">
//                   <img 
//                     src={demo.image} 
//                     alt={demo.title}
//                     className="w-full h-48 md:h-56 object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-500"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
//                   <div className="absolute top-4 left-4">
//                     <span className="px-3 py-1 bg-cyan-400/20 text-cyan-400 text-sm backdrop-blur-sm border border-cyan-400/30 rounded-md">
//                       {demo.type}
//                     </span>
//                   </div>
//                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                     <div className="w-16 h-16 bg-cyan-400/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-cyan-400/30">
//                       <ExternalLink className="text-cyan-400" size={24} />
//                     </div>
//                   </div>
//                 </div>
//                 <div className="p-4 space-y-2">
//                   <h3 className="text-xl md:text-2xl font-semibold group-hover:text-cyan-400 transition-colors duration-300">{demo.title}</h3>
//                   <p className="text-sm md:text-base text-gray-400">{demo.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-24 bg-gradient-to-r from-gray-900 to-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <div className="space-y-8">
//             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
//               Ready to Join Our Success Stories?
//             </h2>
//             <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
//               Let's discuss how we can create a similar success story for your business 
//               with our proven automation solutions.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-6 justify-center mt-6">
//               <Link 
//                 to="/contact" 
//                 className="bg-cyan-400 hover:bg-cyan-500 text-black font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 text-lg md:text-xl"
//               >
//                 Start Your Project
//                 <ArrowRight size={22} />
//               </Link>
//               <Link 
//                 to="/services" 
//                 className="bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-bold px-8 py-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg md:text-xl"
//               >
//                 Explore Our Services
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default PortfolioPage;







import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Calendar, TrendingUp, CheckCircle } from 'lucide-react';
import { projects, testimonials, demoGallery } from '../mock';


const PortfolioPage = () => {
  return (
    <div className="min-h-screen bg-black pt-20">

      {/* Header Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-4xl font-bold text-white">
              Our Portfolio & Success Stories
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
              Explore our proven track record of delivering transformational automation 
              solutions that drive real business results across diverse industries.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Featured Case Studies
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Detailed analysis of our most impactful automation projects and their measurable outcomes.
            </p>
          </div>

          <div className="space-y-24">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={project.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                  
                  {/* Project Image */}
                  <div className={`relative ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div className="relative overflow-hidden group rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-500">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-96 md:h-[28rem] object-cover filter brightness-75 group-hover:brightness-90 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-2xl"></div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h3>
                        <p className="text-lg text-cyan-400 font-medium">{project.client}</p>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className={`space-y-10 ${!isEven ? 'lg:col-start-2' : ''}`}>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Calendar className="text-cyan-400" size={24} />
                        <span className="text-lg text-gray-400">Case Study</span>
                      </div>
                      <p className="text-lg md:text-xl text-gray-300">{project.description}</p>
                    </div>

                    {/* Technologies Used */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-semibold text-white">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-3">
                        {project.technologies.map((tech, techIndex) => (
                          <span 
                            key={techIndex}
                            className="px-4 py-2 bg-cyan-400/20 text-cyan-400 text-sm md:text-base font-medium border border-cyan-400/30 rounded-lg"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Results */}
                    <div className="bg-gray-900/50 p-8 border border-gray-800 rounded-xl space-y-6 shadow-inner">
                      <h4 className="text-2xl font-semibold text-white flex items-center space-x-3">
                        <TrendingUp className="text-cyan-400" size={24} />
                        <span>Results Achieved</span>
                      </h4>
                      
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <h5 className="text-lg text-gray-400 font-medium">Before Automation:</h5>
                            <p className="text-base text-gray-300">{project.results.before}</p>
                          </div>
                          <div className="space-y-2">
                            <h5 className="text-lg text-gray-400 font-medium">After Automation:</h5>
                            <p className="text-base text-gray-300">{project.results.after}</p>
                          </div>
                        </div>
                        
                        <div className="border-t border-gray-700 pt-4">
                          <div className="flex items-center space-x-3">
                            <CheckCircle className="text-cyan-400" size={24} />
                            <span className="text-lg text-cyan-400 font-semibold">{project.results.savings}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link 
                        to="/contact" 
                        className="bg-cyan-400 hover:bg-cyan-500 text-black font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 text-lg"
                      >
                        Discuss Similar Project
                        <ArrowRight size={20} />
                      </Link>
                      <button 
                        className="bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg"
                      >
                        View Full Case Study
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              What Our Clients Say
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Real feedback from business leaders who have transformed their operations with our solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-900 border border-gray-800 p-8 space-y-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="w-5 h-5 bg-yellow-400 rounded-full mr-1"></div>
                  ))}
                </div>
                
                <blockquote className="text-lg md:text-xl text-gray-300 italic">
                  "{testimonial.testimonial}"
                </blockquote>
                
                <div className="flex items-center space-x-4 pt-4 border-t border-gray-800">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-xl md:text-2xl font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm md:text-base text-gray-400">{testimonial.position}</div>
                    <div className="text-sm md:text-base text-cyan-400">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Metrics */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Track Record</h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Numbers that speak to our commitment to delivering exceptional results.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="text-center space-y-4">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">50+</div>
              <div className="text-lg md:text-xl text-gray-400">Projects Delivered</div>
            </div>
            <div className="text-center space-y-4">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">98%</div>
              <div className="text-lg md:text-xl text-gray-400">Client Satisfaction</div>
            </div>
            <div className="text-center space-y-4">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">40%</div>
              <div className="text-lg md:text-xl text-gray-400">Avg. Cost Reduction</div>
            </div>
            <div className="text-center space-y-4">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">6 Months</div>
              <div className="text-lg md:text-xl text-gray-400">Avg. ROI Timeline</div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Gallery */}
      
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Interactive Demos
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Experience our automation solutions firsthand with these interactive demonstrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demoGallery.map((demo) => (
              <div key={demo.id} className="group cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
                <div className="relative">
                  <img 
                    src={demo.image}
                    alt={demo.title}
                    className="w-full h-48 md:h-56 object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-cyan-400/20 text-cyan-400 text-sm backdrop-blur-sm border border-cyan-400/30 rounded-md">
                      {demo.type}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-cyan-400/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-cyan-400/30">
                      <ExternalLink className="text-cyan-400" size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="text-xl md:text-2xl font-semibold group-hover:text-cyan-400 transition-colors duration-300">{demo.title}</h3>
                  <p className="text-sm md:text-base text-gray-400">{demo.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}

      <section className="py-24 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Let's discuss how we can create a similar success story for your business 
              with our proven automation solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mt-6">
              <Link 
                to="/contact" 
                className="bg-cyan-400 hover:bg-cyan-500 text-black font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 text-lg md:text-xl"
              >
                Start Your Project
                <ArrowRight size={22} />
              </Link>
              <Link 
                to="/services" 
                className="bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-bold px-8 py-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg md:text-xl"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PortfolioPage;
