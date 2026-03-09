import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Users, Award, Zap, Globe } from 'lucide-react';
import { companyInfo, teamMembers } from '../mock';

const AboutPage = () => {
  return (
<div className="min-h-screen bg-black pt-20 text-white">

  {/* Hero Section */}
  <section className="py-24 bg-gradient-to-br from-gray-900 to-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Text */}
        <div className="space-y-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
            About NavAstra Automation
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-xl leading-relaxed">
            We are a pioneering AI and automation company transforming 
            how businesses operate. Our mission is to make intelligent automation 
            accessible, practical, and profitable for businesses of all sizes.
          </p>

        
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link to="/services" className="inline-flex items-center justify-center px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg shadow-lg hover:bg-cyan-400 hover:scale-105 transition-all duration-300">
              Our Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 border-2 border-cyan-500 text-cyan-500 font-semibold rounded-lg shadow-lg hover:bg-cyan-500 hover:text-black hover:scale-105 transition-all duration-300">
              Get in Touch
            </Link>
          </div>
        </div>


      {/* Right Stats Cards */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '50+', label: 'Happy Clients' },
              { value: '100+', label: 'Projects Delivered' },
              { value: '24/7', label: 'AI Support' },
              { value: '99.9%', label: 'Uptime' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-cyan-400/20 to-blue-500/20 p-8 border border-cyan-400/30 text-center rounded-xl backdrop-blur-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2">{stat.value}</div>
                <div className="text-sm sm:text-base text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  </section>

  {/* Our Story */}
  <section className="py-24 bg-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Our Story</h2>
        <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed">
          <p>
            Founded to democratize AI and automation, NavAstra Automation empowers businesses of all sizes to access cutting-edge technology that transforms operations.
          </p>
          <p>
            Our journey began when founders realized that manual processes were holding back innovation. Automation could save time, cut costs, and unlock growth.
          </p>
          <p>
            Today, we serve businesses across industries, helping them harness AI to automate workflows, enhance customer experience, and drive measurable results.
          </p>
        </div>
      </div>
      <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&w=600&h=400&fit=crop"
          alt="Our team working together"
          className="w-full h-96 object-cover filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>
    </div>
  </section>

  {/* Vision & Mission */}
  <section className="py-24 bg-gray-900/20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
      
      {[
        {
          icon: <Eye className="text-cyan-400" size={40} />,
          title: 'Our Vision',
          main: companyInfo.vision,
          sub: 'We envision a world where businesses leverage intelligent automation to focus on what they do best.'
        },
        {
          icon: <Target className="text-cyan-400" size={40} />,
          title: 'Our Mission',
          main: companyInfo.mission,
          sub: 'We combine deep technical expertise with genuine care to ensure every solution delivers real value.'
        }
      ].map((item, idx) => (
        <div key={idx} className="bg-gray-800/50 p-12 border border-gray-700 rounded-xl text-center backdrop-blur-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
          <div className="w-20 h-20 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
            {item.icon}
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">{item.title}</h3>
          <p className="text-gray-300 text-lg mb-2">{item.main}</p>
          <p className="text-gray-400">{item.sub}</p>
        </div>
      ))}

    </div>
  </section>

  {/* Core Values */}
  <section className="py-24 bg-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">Our Core Values</h2>
      <p className="text-gray-300 max-w-3xl mx-auto text-lg sm:text-xl mb-16">
        Principles that guide our work and shape our solutions.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <Zap className="text-cyan-400" size={32} />, title: 'Innovation First', desc: 'We push boundaries to deliver cutting-edge solutions.' },
          { icon: <Users className="text-cyan-400" size={32} />, title: 'Client Success', desc: 'We measure performance by tangible results for clients.' },
          { icon: <Award className="text-cyan-400" size={32} />, title: 'Excellence', desc: 'Highest standards in code quality, service, and support.' }
        ].map((value, i) => (
          <div key={i} className="bg-gray-900/50 p-8 rounded-xl border border-gray-800 hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-cyan-400/20 rounded-full">
              {value.icon}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{value.title}</h3>
            <p className="text-gray-400">{value.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Team Section */}
  <section className="py-24 bg-gray-900/20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Meet Our Team</h2>
      <p className="text-gray-300 max-w-3xl mx-auto text-lg sm:text-xl mb-16">
        Our AI experts, automation engineers, and consultants bring decades of experience to deliver exceptional results.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teamMembers.map((member) => (
          <div key={member.id} className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <img src={member.image} alt={member.name} className="w-full h-full rounded-full object-cover filter brightness-90"/>
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">{member.name}</h3>
            <p className="text-cyan-400 font-medium">{member.position}</p>
            <p className="text-gray-400 text-sm sm:text-base">{member.bio}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CTA Section */}
  <section className="py-24 bg-gradient-to-r from-gray-900 to-black text-center">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white">Ready to Transform Your Business?</h2>
      <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto">
        Join our growing family of satisfied clients and experience the power of intelligent automation tailored to your business needs.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
  <Link
    to="/contact"
    className="inline-flex items-center justify-center px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg shadow-lg hover:bg-cyan-400 hover:scale-105 transition-all duration-300"
  >
    Start Your Journey <ArrowRight className="ml-2" size={20} />
  </Link>

  <Link
    to="/services"
    className="inline-flex items-center justify-center px-6 py-3 border-2 border-cyan-500 text-cyan-500 font-semibold rounded-lg shadow-lg hover:bg-cyan-500 hover:text-black hover:scale-105 transition-all duration-300"
  >
    Explore Services
  </Link>
</div>

    </div>
  </section>

</div>
  )
}
export default AboutPage;





// import React from 'react';
// import { Link } from 'react-router-dom';
// import { ArrowRight, Target, Eye, Users, Award, Zap, Globe } from 'lucide-react';
// import {   demoGallery ,companyInfo, teamMembers} from '../mock'; 

// // Agar img7 local image nahi to mock.jsx mein se koi relevant image import kar lo

// const AboutPage = () => {
//   return (
//     <div className="min-h-screen bg-black pt-20 text-white">

//       {/* Hero Section */}
//       <section className="py-24 bg-gradient-to-br from-gray-900 to-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

//             {/* Left Text */}
//             <div className="space-y-8">
//               <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
//                 About NavAstra Automation
//               </h1>
//               <p className="text-gray-300 text-lg sm:text-xl max-w-xl leading-relaxed">
//                 We are a pioneering AI and automation company transforming 
//                 how businesses operate. Our mission is to make intelligent automation 
//                 accessible, practical, and profitable for businesses of all sizes.
//               </p>

//               <div className="flex flex-col sm:flex-row gap-4 mt-4">
//                 <Link 
//                   to="/services" 
//                   className="inline-flex items-center justify-center px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg shadow-lg hover:bg-cyan-400 hover:scale-105 transition-all duration-300"
//                 >
//                   Our Services
//                   <ArrowRight className="ml-2" size={20} />
//                 </Link>
//                 <Link 
//                   to="/contact" 
//                   className="inline-flex items-center justify-center px-6 py-3 border-2 border-cyan-500 text-cyan-500 font-semibold rounded-lg shadow-lg hover:bg-cyan-500 hover:text-black hover:scale-105 transition-all duration-300"
//                 >
//                   Get in Touch
//                 </Link>
//               </div>
//             </div>

//             {/* Right Stats Cards */}
//             <div className="relative">
//               <div className="grid grid-cols-2 gap-4">
//                 {[
//                   { value: '50+', label: 'Happy Clients' },
//                   { value: '100+', label: 'Projects Delivered' },
//                   { value: '24/7', label: 'AI Support' },
//                   { value: '99.9%', label: 'Uptime' },
//                 ].map((stat, index) => (
//                   <div
//                     key={index}
//                     className="bg-gradient-to-br from-cyan-400/20 to-blue-500/20 p-8 border border-cyan-400/30 text-center rounded-xl backdrop-blur-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
//                   >
//                     <div className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2">{stat.value}</div>
//                     <div className="text-sm sm:text-base text-gray-300">{stat.label}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Our Story */}
//       <section className="py-24 bg-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//           <div className="space-y-6">
//             <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Our Story</h2>
//             <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed">
//               <p>
//                 Founded to democratize AI and automation, NavAstra Automation empowers businesses of all sizes to access cutting-edge technology that transforms operations.
//               </p>
//               <p>
//                 Our journey began when founders realized that manual processes were holding back innovation. Automation could save time, cut costs, and unlock growth.
//               </p>
//               <p>
//                 Today, we serve businesses across industries, helping them harness AI to automate workflows, enhance customer experience, and drive measurable results.
//               </p>
//             </div>
//           </div>
//           <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
//             {/* <img
//               src={img7}
//               alt="Our team working together"
//               className="w-full h-96 object-cover filter brightness-75"
//             /> */}

//          {demoGallery.map(({id4, title, description, type, image}) => (
//   <div key={id4}>
//     <img src={image} alt={title || "Demo image"} />
//     <h3>{title}</h3>
//     <p>{description}</p>
//     <span>{type}</span>
//   </div>
// ))}





//             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
//           </div>
//         </div>
//       </section>

//       {/* Vision & Mission */}
//       <section className="py-24 bg-gray-900/20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {[{
//             icon: <Eye className="text-cyan-400" size={40} />,
//             title: 'Our Vision',
//             main: companyInfo.vision,
//             sub: 'We envision a world where businesses leverage intelligent automation to focus on what they do best.'
//           }, {
//             icon: <Target className="text-cyan-400" size={40} />,
//             title: 'Our Mission',
//             main: companyInfo.mission,
//             sub: 'We combine deep technical expertise with genuine care to ensure every solution delivers real value.'
//           }].map((item, idx) => (
//             <div key={idx} className="bg-gray-800/50 p-12 border border-gray-700 rounded-xl text-center backdrop-blur-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
//               <div className="w-20 h-20 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-6">{item.icon}</div>
//               <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">{item.title}</h3>
//               <p className="text-gray-300 text-lg mb-2">{item.main}</p>
//               <p className="text-gray-400">{item.sub}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Core Values */}
//       <section className="py-24 bg-black">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">Our Core Values</h2>
//           <p className="text-gray-300 max-w-3xl mx-auto text-lg sm:text-xl mb-16">
//             Principles that guide our work and shape our solutions.
//           </p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {[{
//               icon: <Zap className="text-cyan-400" size={32} />,
//               title: 'Innovation First',
//               desc: 'We push boundaries to deliver cutting-edge solutions.'
//             }, {
//               icon: <Users className="text-cyan-400" size={32} />,
//               title: 'Client Success',
//               desc: 'We measure performance by tangible results for clients.'
//             }, {
//               icon: <Award className="text-cyan-400" size={32} />,
//               title: 'Excellence',
//               desc: 'Highest standards in code quality, service, and support.'
//             }].map((value, i) => (
//               <div key={i} className="bg-gray-900/50 p-8 rounded-xl border border-gray-800 hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
//                 <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-cyan-400/20 rounded-full">{value.icon}</div>
//                 <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{value.title}</h3>
//                 <p className="text-gray-400">{value.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Team Section */}
//       <section className="py-24 bg-gray-900/20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Meet Our Team</h2>
//           <p className="text-gray-300 max-w-3xl mx-auto text-lg sm:text-xl mb-16">
//             Our AI experts, automation engineers, and consultants bring decades of experience to deliver exceptional results.
//           </p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {teamMembers.map((member) => (
//               <div key={member.id} className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center">
//                 <div className="relative w-32 h-32 mx-auto mb-4">
//                   <img src={member.image} alt={member.name} className="w-full h-full rounded-full object-cover filter brightness-90"/>
//                   <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/30 to-transparent"></div>
//                 </div>
//                 <h3 className="text-xl sm:text-2xl font-bold text-white">{member.name}</h3>
//                 <p className="text-cyan-400 font-medium">{member.position}</p>
//                 <p className="text-gray-400 text-sm sm:text-base">{member.bio}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-24 bg-gradient-to-r from-gray-900 to-black text-center">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
//           <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white">Ready to Transform Your Business?</h2>
//           <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto">
//             Join our growing family of satisfied clients and experience the power of intelligent automation tailored to your business needs.
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
//             <Link
//               to="/contact"
//               className="inline-flex items-center justify-center px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg shadow-lg hover:bg-cyan-400 hover:scale-105 transition-all duration-300"
//             >
//               Start Your Journey <ArrowRight className="ml-2" size={20} />
//             </Link>

//             <Link
//               to="/services"
//               className="inline-flex items-center justify-center px-6 py-3 border-2 border-cyan-500 text-cyan-500 font-semibold rounded-lg shadow-lg hover:bg-cyan-500 hover:text-black hover:scale-105 transition-all duration-300"
//             >
//               Explore Services
//             </Link>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default AboutPage;
