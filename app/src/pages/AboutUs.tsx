import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Target,
  Heart,
  Users,
  Sparkles,
  TrendingUp,
  Shield,
  Zap,
  Globe,
  Award,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Handshake,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

const AboutUs = () => {
  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "We put our users at the heart of everything we do, ensuring they get the best deals and experience.",
    },
    {
      icon: Shield,
      title: "Trust & Transparency",
      description: "All our deals are verified and authentic. We believe in honest communication and data protection.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We continuously innovate to bring you smarter ways to save money and discover great offers.",
    },
    {
      icon: Handshake,
      title: "Partnership",
      description: "We build strong relationships with brands to bring exclusive deals that benefit everyone.",
    },
  ];

  const milestones = [
    {
      year: "2024",
      title: "Savv8 Founded",
      description: "Started with a vision to revolutionize how people discover and save on everyday purchases.",
    },
    {
      year: "2024",
      title: "10K+ Users",
      description: "Reached our first major milestone with thousands of users saving money daily.",
    },
    {
      year: "2024",
      title: "200+ Brand Partners",
      description: "Partnered with major brands across multiple categories to offer exclusive deals.",
    },
    {
      year: "2025",
      title: "Expanding Globally",
      description: "Launching in new markets to help more people around the world save smarter.",
    },
  ];

  const teamHighlights = [
    {
      icon: Users,
      stat: "50+",
      label: "Team Members",
    },
    {
      icon: Globe,
      stat: "10+",
      label: "Countries Served",
    },
    {
      icon: Award,
      stat: "15+",
      label: "Industry Awards",
    },
    {
      icon: TrendingUp,
      stat: "98%",
      label: "User Satisfaction",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4 bg-gradient-to-br from-black via-[#1a1a1a] to-black text-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#1CE783] rounded-full mix-blend-screen filter blur-xl opacity-10 animate-blob" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#17c972] rounded-full mix-blend-screen filter blur-xl opacity-10 animate-blob animation-delay-2000" />
        
        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          <Badge className="bg-[#1CE783]/20 text-[#1CE783] border-0 mb-6 text-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            About Savv8
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[#1CE783]">
            Empowering Smarter Savings for Everyone
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            At Savv8, we believe everyone deserves access to great deals and exclusive discounts. 
            We're on a mission to make saving money simple, transparent, and rewarding.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#E6FFF2] to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#1CE783] to-[#17c972] rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-black" />
                </div>
                <h2 className="text-3xl font-bold mb-4 text-gray-900">Our Mission</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  To democratize access to exclusive deals and discounts, making it easier for everyone 
                  to save money on the products and services they love.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  We connect consumers with verified offers from trusted brands, creating a win-win 
                  ecosystem where everyone benefits - shoppers save money, and businesses reach engaged customers.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#4DF09E] to-[#1CE783] rounded-2xl flex items-center justify-center mb-6">
                  <Sparkles className="w-8 h-8 text-black" />
                </div>
                <h2 className="text-3xl font-bold mb-4 text-gray-900">Our Vision</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  To become the world's most trusted and comprehensive platform for discovering, 
                  managing, and maximizing savings across all aspects of daily life.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  We envision a future where every person has the tools and knowledge to make informed 
                  purchasing decisions and get the best value for their money, effortlessly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-700 border-0 mb-4">
              <Zap className="w-4 h-4 mr-2" />
              What We Do
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Complete Savings Solution
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Savv8 is more than just a deals platform - we're your personal savings companion
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-[#E6FFF2] to-[#4DF09E] rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Curated Deals</h3>
                <p className="text-gray-600 leading-relaxed">
                  We handpick and verify thousands of exclusive offers from top brands across 
                  electronics, fashion, food, travel, and more.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-[#4DF09E] to-[#1CE783] rounded-xl flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Personalized Recommendations</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our AI-powered platform learns your preferences and shopping habits to suggest 
                  deals that matter most to you.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-[#1CE783] to-[#17c972] rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Verified & Secure</h3>
                <p className="text-gray-600 leading-relaxed">
                  Every deal is thoroughly vetted and tested. We prioritize your security and 
                  privacy with enterprise-grade protection.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-[#E6FFF2] to-[#4DF09E] rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Savings Tracking</h3>
                <p className="text-gray-600 leading-relaxed">
                  Monitor your total savings over time with detailed analytics and insights into 
                  your spending and saving patterns.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-[#4DF09E] to-[#1CE783] rounded-xl flex items-center justify-center mb-6">
                  <Globe className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Global Partnerships</h3>
                <p className="text-gray-600 leading-relaxed">
                  We partner with 200+ brands worldwide to bring you exclusive deals you won't 
                  find anywhere else.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-[#1CE783] to-[#17c972] rounded-xl flex items-center justify-center mb-6">
                  <Star className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Community-Driven</h3>
                <p className="text-gray-600 leading-relaxed">
                  Join thousands of savvy shoppers sharing tips, reviews, and recommendations 
                  to help everyone save more.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-4 bg-gradient-to-br from-black via-[#1a1a1a] to-black text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="bg-[#1CE783]/20 text-[#1CE783] border-0 mb-4">
              <Heart className="w-4 h-4 mr-2" />
              Our Values
            </Badge>
            <h2 className="text-4xl font-bold mb-4 text-[#1CE783]">
              What We Stand For
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our core values guide everything we do and shape how we serve our community
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-0 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#1CE783] to-[#17c972] rounded-xl flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-7 h-7 text-black" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-white">{value.title}</h3>
                      <p className="text-gray-300 leading-relaxed text-lg">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 border-0 mb-4">
              <Award className="w-4 h-4 mr-2" />
              Our Journey
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Growing Together
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to becoming a trusted savings platform
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-[#1CE783] to-[#17c972]" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1">
                    <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
                      <CardContent className="p-8">
                        <div className="text-[#17c972] text-4xl font-bold mb-3">
                          {milestone.year}
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-900">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-lg">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="hidden md:flex w-12 h-12 bg-gradient-to-br from-[#1CE783] to-[#17c972] rounded-full items-center justify-center flex-shrink-0 shadow-lg relative z-10">
                    <CheckCircle className="w-6 h-6 text-black" />
                  </div>
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#E6FFF2] to-[#4DF09E]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Powered by Passion
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Our diverse team of experts works tirelessly to bring you the best deals
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {teamHighlights.map((highlight, index) => (
              <Card key={index} className="border-0 bg-white shadow-lg hover:shadow-xl transition-all">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#1CE783] to-[#17c972] rounded-full flex items-center justify-center">
                    <highlight.icon className="w-8 h-8 text-black" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {highlight.stat}
                  </div>
                  <div className="text-gray-600 font-medium">{highlight.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-black via-[#1a1a1a] to-black text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6 animate-pulse text-[#1CE783]" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1CE783]">
            Join Our Savings Revolution
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of a community that's changing the way people save money. 
            Start your savings journey with Savv8 today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/offers">
              <Button
                size="lg"
                className="bg-[#1CE783] text-black hover:bg-[#17c972] px-8 py-6 rounded-xl font-semibold text-lg"
              >
                Explore Deals
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/contact-support">
              <Button
                size="lg"
                variant="outline"
                className="bg-[#1CE783]/10 text-[#1CE783] border-[#1CE783]/30 hover:bg-[#1CE783]/20 px-8 py-6 rounded-xl backdrop-blur-sm font-semibold text-lg"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
