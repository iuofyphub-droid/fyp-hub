import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiArrowRight, FiAward, FiBarChart2, FiShield } from 'react-icons/fi';
import { publicService } from '../services/api';

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProjects();
  }, []);

  const loadFeaturedProjects = async () => {
    try {
      setLoading(true);
      const res = await publicService.getPublicProjects({ limit: 3, page: 1 });
      if (res && res.projects) {
        setFeaturedProjects(res.projects || []);
      }
    } catch (error) {
      console.error('Error loading projects:', error);
      // Continue without featured projects - don't block rendering
      setFeaturedProjects([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="watermark-bg">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-900 via-primary-800 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                IUO FYP Hub
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Igbinedion University's centralized repository for Final Year Projects. Share, discover, and celebrate academic excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="px-8 py-4 bg-secondary text-primary-900 rounded-lg font-bold hover:bg-yellow-500 transition-all inline-flex items-center justify-center space-x-2"
                >
                  <span>Get Started</span>
                  <FiArrowRight />
                </Link>
                <Link
                  to="/search"
                  className="px-8 py-4 border-2 border-white text-white rounded-lg font-bold hover:bg-white hover:text-primary-900 transition-all"
                >
                  Browse Projects
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-20">
                <div className="space-y-4">
                  <div className="h-4 bg-white bg-opacity-30 rounded w-3/4"></div>
                  <div className="h-4 bg-white bg-opacity-30 rounded"></div>
                  <div className="h-4 bg-white bg-opacity-30 rounded w-5/6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-900">Why IUO FYP Hub?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FiAward,
                title: 'Quality Assured',
                description: 'All projects are reviewed and approved by faculty members'
              },
              {
                icon: FiBarChart2,
                title: 'Comprehensive',
                description: 'Browse projects across all faculties and departments'
              },
              {
                icon: FiShield,
                title: 'Secure & Private',
                description: 'Secure authentication and controlled access'
              }
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="card card-hover">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                    <Icon className="text-primary-900" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-primary-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-16 text-primary-900">Recently Approved Projects</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {featuredProjects.map(project => (
                <div key={project._id} className="card card-hover">
                  <h3 className="text-lg font-bold text-primary-900 mb-2 line-clamp-2">{project.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{project.abstract}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{project.faculty?.name}</span>
                    <span>{project.year}</span>
                  </div>
                  <Link
                    to={`/search?project=${project._id}`}
                    className="text-primary-900 font-semibold hover:text-secondary transition-colors"
                  >
                    View Details →
                  </Link>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link
                to="/search"
                className="px-8 py-3 bg-primary-900 text-white rounded-lg font-semibold hover:bg-primary-800 transition-all inline-flex items-center space-x-2"
              >
                <span>Explore All Projects</span>
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-900 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Share Your Project?</h2>
          <p className="text-blue-100 mb-8">Join thousands of students uploading and sharing their research</p>
          <Link
            to="/register"
            className="px-8 py-4 bg-secondary text-primary-900 rounded-lg font-bold hover:bg-yellow-500 transition-all inline-block"
          >
            Create an Account
          </Link>
        </div>
      </section>
    </div>
  );
}
