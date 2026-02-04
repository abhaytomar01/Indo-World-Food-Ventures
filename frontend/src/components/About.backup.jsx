import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { aboutContent } from '../data/mock';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h3 className="text-emerald-600 font-semibold text-lg mb-3">Who We Are</h3>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Navigating Success In The Food Sector
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1617448570768-09ae7a069496?w=800&h=600&fit=crop"
                  alt="Food Processing Consulting"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-6 hidden lg:block">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">17+</div>
                  <div className="text-sm text-gray-600 mt-1">Years of<br/>Experience</div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                {aboutContent.mission}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {aboutContent.vision}
              </p>

              {/* Values List */}
              <div className="space-y-4 pt-4">
                {aboutContent.values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">{value}</p>
                  </div>
                ))}
              </div>

              {/* Highlight Box */}
              <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 mt-8 border border-emerald-100">
                <h4 className="text-xl font-bold text-gray-900 mb-3">Our Commitment</h4>
                <p className="text-gray-700">
                  With years of experience and unwavering commitment to excellence, we tackle industry challenges, influence policy, and catalyze positive change for the growth and prosperity of the Indian economy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
