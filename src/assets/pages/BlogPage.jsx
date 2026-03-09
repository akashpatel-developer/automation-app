import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, User, Search } from 'lucide-react';
import { blogPosts } from '../mock';

const BlogPage = () => {
  const categories = ['All', 'AI Trends', 'Case Studies', 'Technology', 'Best Practices', 'Industry Insights'];

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Header Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-4xl font-bold text-white">
              Blog & Resources
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto">
              Stay ahead of the curve with insights on AI, automation trends, and practical 
              guides to transform your business operations.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mt-12">
            <div className="relative shadow-lg">
              <input
                type="text"
                placeholder="Search articles, topics, or keywords..."
                className="w-full px-6 py-4 bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent rounded-lg transition-all duration-300"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-white hover:bg-cyan-500/20 rounded-full transition-all duration-300">
                <Search size={22} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-10 bg-gray-900/30 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-3 text-base font-semibold transition-all duration-300 border ${
                  category === 'All' 
                    ? 'bg-cyan-400 text-black border-cyan-400 shadow-md' 
                    : 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700 hover:text-white hover:shadow-lg'
                } rounded-lg`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Featured Article</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden group rounded-xl shadow-2xl">
              <img 
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="w-full h-96 object-cover filter brightness-75 group-hover:brightness-90 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl"></div>
              <div className="absolute top-6 left-6">
                <span className="px-4 py-2 bg-cyan-400/30 text-cyan-400 text-sm backdrop-blur-sm border border-cyan-400/50 rounded">
                  Featured
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                  <span className="px-3 py-1 bg-gray-800 text-cyan-400 rounded">{blogPosts[0].category}</span>
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} />
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock size={16} />
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold text-white hover:text-cyan-400 transition-colors duration-300 cursor-pointer">
                  {blogPosts[0].title}
                </h3>

                <p className="text-lg text-gray-300">
                  {blogPosts[0].excerpt}
                </p>

                <div className="flex items-center space-x-3">
                  <User className="text-cyan-400" size={16} />
                  <span className="text-gray-400 text-base">By {blogPosts[0].author}</span>
                </div>
              </div>

              <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-3 flex items-center gap-2 rounded-lg shadow-xl transition-all duration-300">
                Read Full Article <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Recent Articles</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Latest insights and practical guides to help you stay ahead in the world of AI and automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogPosts.slice(1).map((post) => (
              <article key={post.id} className="bg-gray-800/50 border border-gray-700 overflow-hidden group rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-56 object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-cyan-400/20 text-cyan-400 text-sm backdrop-blur-sm border border-cyan-400/30 rounded">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <div className="flex items-center space-x-2">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300 cursor-pointer">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                    <div className="flex items-center space-x-2">
                      <User className="text-cyan-400" size={14} />
                      <span className="text-sm text-gray-400">{post.author}</span>
                    </div>
                    <button className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 text-sm font-medium">
                      Read More →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gray-900 border border-gray-800 p-12 space-y-8 rounded-xl shadow-xl">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Stay Updated with Latest Insights
              </h2>
              <p className="text-lg text-gray-300">
                Get weekly insights on AI trends, automation best practices, and industry updates 
                delivered straight to your inbox.
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent rounded-lg transition-all duration-300"
                />
                <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-3 rounded-lg shadow-lg transition-all duration-300">
                  Subscribe
                </button>
              </div>
              <p className="text-sm text-gray-400 mt-3">
                No spam. Unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Tags */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Popular Topics</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              'AI Automation', 'Business Intelligence', 'Chatbots', 'Machine Learning',
              'Process Optimization', 'Digital Transformation', 'ROI Analysis', 'Customer Experience',
              'Workflow Automation', 'Data Analytics', 'Industry 4.0', 'Enterprise AI'
            ].map((tag, index) => (
              <button
                key={index}
                className="px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 hover:bg-gray-700 hover:text-white hover:border-cyan-400 transition-all duration-300 text-sm rounded-lg"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to Implement What You've Learned?
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Transform insights into action. Let's discuss how our automation solutions 
              can help you achieve the results you've read about.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-4 flex items-center gap-2 rounded-lg shadow-xl transition-all duration-300"
              >
                Start Your Automation Journey <ArrowRight size={20} />
              </Link>
              <Link 
                to="/services" 
                className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white font-bold px-6 py-4 flex items-center justify-center rounded-lg shadow-lg transition-all duration-300"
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

export default BlogPage;
