"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, MapPin, TrendingUp, Star, Home, Shield, Clock } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { number: "500+", label: "Properties Sold", icon: Home },
    { number: "$2.5B+", label: "Total Sales Volume", icon: TrendingUp },
    { number: "25+", label: "Years Experience", icon: Clock },
    { number: "98%", label: "Client Satisfaction", icon: Star },
  ];

  const team = [
    {
      name: "Alexandra Sterling",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "With over 20 years in luxury real estate, Alexandra has closed over $1B in high-end property transactions.",
      specialties: ["Luxury Estates", "Investment Properties", "International Sales"]
    },
    {
      name: "Marcus Chen",
      role: "Senior Partner",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Marcus specializes in waterfront properties and has an extensive network in Asia-Pacific markets.",
      specialties: ["Waterfront Properties", "Commercial Real Estate", "Asia-Pacific Markets"]
    },
    {
      name: "Sofia Rodriguez",
      role: "Director of Operations",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Sofia ensures seamless transactions and manages our exclusive client experience programs.",
      specialties: ["Client Relations", "Transaction Management", "Market Analysis"]
    },
    {
      name: "James Wellington",
      role: "Senior Advisor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "James brings decades of experience in luxury markets across Europe and North America.",
      specialties: ["European Markets", "Historic Properties", "Portfolio Management"]
    }
  ];

  const services = [
    {
      title: "Luxury Property Sales",
      description: "Exclusive representation for high-end residential properties with personalized marketing strategies.",
      icon: Home,
      features: ["Private Marketing", "Elite Network Access", "Concierge Service"]
    },
    {
      title: "Investment Consulting",
      description: "Strategic guidance for real estate investments with comprehensive market analysis.",
      icon: TrendingUp,
      features: ["Market Research", "ROI Analysis", "Portfolio Optimization"]
    },
    {
      title: "Global Reach",
      description: "International network spanning major luxury markets worldwide.",
      icon: MapPin,
      features: ["International Partners", "Cross-Border Transactions", "Global Marketing"]
    },
    {
      title: "Trusted Expertise",
      description: "Decades of experience with the highest standards of professionalism and discretion.",
      icon: Shield,
      features: ["Confidential Service", "Expert Negotiation", "Legal Support"]
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white -mt-16">
      {/* Hero Section */}
      <motion.section 
        className="relative bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20 pt-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h1 className="text-5xl font-bold mb-6">
                Redefining Luxury
                <span className="text-amber-400"> Real Estate</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                For over two decades, we&apos;ve been the trusted choice for discerning clients seeking 
                exceptional properties in the world&apos;s most prestigious locations.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="luxury" size="lg" className="px-8 py-3">
                  Discover Our Story
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Luxury property exterior"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        className="py-16 bg-white"
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center"
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <stat.icon className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                    <p className="text-gray-600">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Our Story Section */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-gray-50 to-gray-100"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Luxury interior"
                width={600}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                  Founded in 1999, Luxury Properties began with a simple mission: to provide 
                  unparalleled service in the luxury real estate market. What started as a boutique 
                  firm has grown into one of the most respected names in high-end property sales.
                </p>
                <p className="text-lg leading-relaxed">
                  Our success is built on three pillars: deep market knowledge, exclusive access 
                  to the finest properties, and an unwavering commitment to our clients&apos; dreams 
                  and aspirations.
                </p>
                <p className="text-lg leading-relaxed">
                  Today, we represent some of the world&apos;s most extraordinary properties, 
                  from Manhattan penthouses to Malibu estates, serving clients who demand 
                  nothing but the very best.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section 
        className="py-20 bg-white"
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive luxury real estate services tailored to meet the unique 
              needs of our discerning clientele.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <service.icon className="w-12 h-12 text-amber-600 mb-6 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <Star className="w-4 h-4 text-amber-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-gray-50 to-gray-100"
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced professionals bring decades of expertise and an unmatched 
              commitment to excellence in luxury real estate.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group"
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-amber-600 font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{member.bio}</p>
                    <div className="space-y-1">
                      {member.specialties.map((specialty, idx) => (
                        <span key={idx} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded mr-1">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Awards Section */}
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Recognition & Awards</h2>
            <p className="text-xl text-gray-600">
              Our commitment to excellence has been recognized by industry leaders and clients alike.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { year: "2024", award: "Luxury Real Estate Firm of the Year", org: "Global Real Estate Awards" },
              { year: "2023", award: "Top Producer - Manhattan Market", org: "NYC Real Estate Board" },
              { year: "2022", award: "Client Service Excellence Award", org: "Luxury Property Council" }
            ].map((award, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <Award className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{award.award}</h3>
                    <p className="text-gray-600 mb-2">{award.org}</p>
                    <p className="text-amber-600 font-bold text-lg">{award.year}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-amber-600 to-amber-800 text-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Find Your Dream Property?</h2>
          <p className="text-xl text-amber-100 mb-8">
            Let our experienced team guide you through the luxury real estate market.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="lg" className="bg-white text-amber-800 hover:bg-gray-100 px-8 py-3">
                View Properties
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-amber-800 px-8 py-3">
                Contact Us
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
