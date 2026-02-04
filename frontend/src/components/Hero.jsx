import React from 'react';
import { ArrowRight, Star, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { companyInfo } from '../data/mock';

const Hero = () => {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${companyInfo.whatsappNumber}`, '_blank');
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-100/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">{companyInfo.rating}</span>
              <span className="text-sm text-gray-500">• Trusted by business owners</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Strategic Advisory Solutions for
                <span className="block text-emerald-600 mt-2">Food Processing & Regulatory Success</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
                Expert business consulting for the food industry. Navigate regulations, scale your business, and achieve sustainable growth with proven strategies.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToContact}
                size="lg" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Book a Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                onClick={handleWhatsApp}
                size="lg" 
                variant="outline" 
                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 text-lg px-8 py-6"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Now
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">17+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">100+</div>
                <div className="text-sm text-gray-600">Clients Served</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">5.0</div>
                <div className="text-sm text-gray-600">Google Rating</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative lg:pl-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1758519289967-3f64f17fec1e?w=800&h=900&fit=crop"
                alt="Professional Food Processing Consulting"
                className="w-full h-[500px] object-cover"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 rounded-lg p-3">
                    <Star className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Proven Track Record</div>
                    <div className="text-sm text-gray-600 mt-1">Trusted by industry leaders and former government officials</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-6 hidden lg:block">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">2+</div>
                <div className="text-sm text-gray-600 mt-1">5-Star Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
