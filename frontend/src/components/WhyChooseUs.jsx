import React from 'react';
import { Award, Handshake, Target, Star } from 'lucide-react';
import { whyChooseUs } from '../data/mock';

const iconMap = {
  Award, Handshake, Target, Star
};

const WhyChooseUs = () => {
  return (
    <section id="why-choose" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h3 className="text-emerald-600 font-semibold text-lg mb-3">Our Advantage</h3>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Choose Our Expertise
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              In-depth knowledge and deep strategic insights of the food processing ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {whyChooseUs.map((item) => {
              const IconComponent = iconMap[item.icon];
              return (
                <div 
                  key={item.id}
                  className="group relative bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-emerald-200"
                >
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-xl bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 transition-colors duration-300">
                        <IconComponent className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Highlights */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Cultural & Political Insight */}
            <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-8 border border-emerald-100">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Cultural Acumen</h4>
              <p className="text-gray-700 leading-relaxed mb-4">
                We understand that success in the food industry requires deep understanding of cultural nuances and local customs.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span className="text-gray-700">Extensive market knowledge of local consumer preferences</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span className="text-gray-700">Culturally sensitive solutions respecting local traditions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span className="text-gray-700">Active community engagement for lasting relationships</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Political Insight</h4>
              <p className="text-gray-700 leading-relaxed mb-4">
                Strategic political insights help our clients navigate the complex regulatory landscape effectively.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span className="text-gray-700">Deep understanding of local and international regulations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span className="text-gray-700">Active policy advocacy with government bodies</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span className="text-gray-700">Strong relationships with key policymakers</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Regulatory Mastery Banner */}
          <div className="mt-12 relative overflow-hidden rounded-2xl">
            <img 
              src="https://images.unsplash.com/photo-1763739527737-e3626d731072?w=1200&h=300&fit=crop"
              alt="Regulatory Excellence"
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70 flex items-center">
              <div className="container mx-auto px-8">
                <div className="max-w-2xl">
                  <h3 className="text-3xl font-bold text-white mb-3">Regulatory Mastery</h3>
                  <p className="text-gray-200 text-lg">
                    Helping clients navigate the labyrinth of regulations efficiently and ethically with proven expertise
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
