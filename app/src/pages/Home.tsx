import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BrandCarousel from "@/components/BrandCarousel";
import appScreenshot1 from "@/assets/screenshots/app-home.png";
import appScreenshot2 from "@/assets/screenshots/app-offers.png";
import {
  Sparkles,
  TrendingUp,
  Tag,
  Users,
  Smartphone,
  Bell,
  Shield,
  Wallet,
  Heart,
  CheckCircle,
  Download,
  Apple,
  Play,
  Star,
} from "lucide-react";

const Home = () => {
  const stats = [
    { label: "Active Offers", value: "500+", icon: Tag },
    { label: "Happy Users", value: "10K+", icon: Users },
    { label: "Partner Brands", value: "200+", icon: Sparkles },
    { label: "Avg Savings", value: "35%", icon: TrendingUp },
  ];

  const appStoreUrl = "#"; // Replace with actual App Store URL
  const playStoreUrl = "#"; // Replace with actual Play Store URL

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero Section - App Focused */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 bg-black">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#1CE783] rounded-full mix-blend-screen filter blur-xl opacity-10 animate-blob" />
        <div className="absolute top-40 left-10 w-72 h-72 bg-[#17c972] rounded-full mix-blend-screen filter blur-xl opacity-10 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-[#4DF09E] rounded-full mix-blend-screen filter blur-xl opacity-10 animate-blob animation-delay-4000" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center my-12">
            {/* Left: Hero Content */}
            <div className="text-center lg:text-left space-y-8 order-2 lg:order-1">
              <Badge className="bg-[#1CE783]/20 text-[#1CE783] border-0 px-4 py-2">
                <Smartphone className="w-4 h-4 mr-2" />
                Your Smart Savings App
              </Badge>

              <h1 className="text-5xl md:text-6xl font-bold text-[#1CE783] leading-tight">
                Save Money
                <br />
                <span className="text-white">Effortlessly</span>
              </h1>

              <p className="text-xl text-gray-300 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Discover exclusive offers, promo codes, and cashback deals from 
                top brands worldwide. All in one beautiful app.
              </p>

              {/* Download Buttons - Primary CTA */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#1CE783] text-black hover:bg-[#17c972] font-semibold px-8 py-7 rounded-xl text-lg"
                  >
                    <Apple className="w-6 h-6 mr-3" />
                    Download on App Store
                  </Button>
                </a>
                <a href={playStoreUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-[#1CE783]/10 text-[#1CE783] border-[#1CE783]/30 hover:bg-[#1CE783]/20 px-8 py-7 rounded-xl text-lg backdrop-blur-sm"
                  >
                    <Play className="w-6 h-6 mr-3" />
                    Get on Google Play
                  </Button>
                </a>
              </div>

              <p className="text-gray-400 text-sm">
                ✓ Free to download &nbsp; ✓ No hidden fees &nbsp; ✓ 10K+ happy users
              </p>
            </div>

            {/* Right: App Screenshots */}
            <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="flex gap-4 md:gap-6">
                {/* First Phone */}
                <div className="relative w-[180px] sm:w-[220px] md:w-[240px]">
                  <div className="absolute -inset-4 bg-[#1CE783] rounded-[3rem] blur-2xl opacity-20" />
                  <div className="relative bg-gray-900 rounded-[2.5rem] p-1.5 shadow-2xl border-2 border-gray-800">
                    <div className="bg-black rounded-[2rem] overflow-hidden">
                      <div className="aspect-[9/19.5] relative overflow-hidden">
                        <img
                          src={appScreenshot1}
                          alt="Savv8 Mobile App Home Screen"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Second Phone */}
                <div className="relative w-[180px] sm:w-[220px] md:w-[240px] translate-y-8 hidden sm:block">
                  <div className="absolute -inset-4 bg-[#1CE783] rounded-[3rem] blur-2xl opacity-20" />
                  <div className="relative bg-gray-900 rounded-[2.5rem] p-1.5 shadow-2xl border-2 border-gray-800">
                    <div className="bg-black rounded-[2rem] overflow-hidden">
                      <div className="aspect-[9/19.5] relative overflow-hidden">
                        <img
                          src={appScreenshot2}
                          alt="Savv8 Mobile App Offers Screen"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="border-0 bg-white/10 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all"
              >
                <CardContent className="p-6 text-center">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-[#1CE783]" />
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What is Savv8 Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="bg-[#E6FFF2] text-black border-0 mb-3">
              <Sparkles className="w-3 h-3 mr-1" />
              What We Do
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Your Smart Savings Companion
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Savv8 is your all-in-one mobile app for discovering and managing exclusive discounts,
              promo codes, and cashback deals from top brands worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#E6FFF2] to-[#4DF09E] flex items-center justify-center">
                  <Bell className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Real-Time Alerts</h3>
                <p className="text-gray-600 text-sm">
                  Get instant notifications when new deals match your interests
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#4DF09E] to-[#1CE783] flex items-center justify-center">
                  <Shield className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Verified Deals</h3>
                <p className="text-gray-600 text-sm">
                  All offers are verified and tested to ensure they work
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#1CE783] to-[#17c972] flex items-center justify-center">
                  <Wallet className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Track Savings</h3>
                <p className="text-gray-600 text-sm">
                  Monitor how much you've saved with detailed analytics
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#E6FFF2] to-[#4DF09E] flex items-center justify-center">
                  <Heart className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Personalized</h3>
                <p className="text-gray-600 text-sm">
                  AI-powered recommendations based on your preferences
                </p>
              </CardContent>
            </Card>
          </div>

          {/* How It Works */}
          <div className="bg-gradient-to-br from-[#E6FFF2] to-[#4DF09E] rounded-3xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-3">How Savv8 Works</h3>
              <p className="text-gray-600">Get started in three simple steps</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-black text-[#1CE783] flex items-center justify-center text-3xl font-bold shadow-lg">
                  1
                </div>
                <h4 className="font-semibold text-xl mb-3">Download the App</h4>
                <p className="text-gray-600">
                  Get Savv8 free on the App Store or Google Play
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-black text-[#1CE783] flex items-center justify-center text-3xl font-bold shadow-lg">
                  2
                </div>
                <h4 className="font-semibold text-xl mb-3">Set Your Preferences</h4>
                <p className="text-gray-600">
                  Tell us your favorite brands and categories
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-black text-[#1CE783] flex items-center justify-center text-3xl font-bold shadow-lg">
                  3
                </div>
                <h4 className="font-semibold text-xl mb-3">Start Saving</h4>
                <p className="text-gray-600">
                  Browse deals and watch your savings grow
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Features Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-black via-[#1a1a1a] to-black text-white overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: App Info */}
            <div>
              <Badge className="bg-[#1CE783]/20 text-[#1CE783] border-0 mb-4">
                <Download className="w-3 h-3 mr-1" />
                Mobile App
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1CE783]">
                Why Choose Our App?
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Experience the best way to save money. Our mobile app gives you 
                access to exclusive deals you won't find anywhere else.
              </p>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#1CE783] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Mobile-Exclusive Deals</h4>
                    <p className="text-gray-400 text-sm">
                      Access special offers only available on the app
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#1CE783] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Push Notifications</h4>
                    <p className="text-gray-400 text-sm">
                      Never miss a deal with smart, personalized alerts
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#1CE783] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">One-Tap Redemption</h4>
                    <p className="text-gray-400 text-sm">
                      Redeem offers instantly with a single tap
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#1CE783] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Offline Access</h4>
                    <p className="text-gray-400 text-sm">
                      View saved offers even without internet
                    </p>
                  </div>
                </div>
              </div>

              {/* Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#1CE783] text-black hover:bg-[#17c972] font-semibold px-6 py-6 rounded-xl"
                  >
                    <Apple className="w-5 h-5 mr-2" />
                    App Store
                  </Button>
                </a>
                <a href={playStoreUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-[#1CE783]/10 text-[#1CE783] border-[#1CE783]/30 hover:bg-[#1CE783]/20 px-6 py-6 rounded-xl backdrop-blur-sm"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Google Play
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: App Screenshots */}
            <div className="relative">
              <div className="relative z-10 flex gap-6 justify-center">
                {/* Phone */}
                <div className="relative w-[240px] md:w-[280px]">
                  <div className="absolute inset-0 bg-[#1CE783] rounded-[3rem] blur-2xl opacity-30" />
                  <div className="relative bg-gray-900 rounded-[3rem] p-2 shadow-2xl border-4 border-gray-800">
                    <div className="bg-black rounded-[2.5rem] overflow-hidden">
                      <div className="bg-black aspect-[9/19.5] relative overflow-hidden">
                        <img
                          src={appScreenshot1}
                          alt="Savv8 Mobile App"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Second Phone - hidden on mobile */}
                <div className="relative w-[240px] md:w-[280px] hidden md:block translate-y-12">
                  <div className="absolute inset-0 bg-[#1CE783] rounded-[3rem] blur-2xl opacity-30" />
                  <div className="relative bg-gray-900 rounded-[3rem] p-2 shadow-2xl border-4 border-gray-800">
                    <div className="bg-black rounded-[2.5rem] overflow-hidden">
                      <div className="bg-black aspect-[9/19.5] relative overflow-hidden">
                        <img
                          src={appScreenshot2}
                          alt="Savv8 Mobile App Offers"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Brands Section with Carousel */}
      <section className="py-20 px-4 bg-white overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge className="bg-purple-100 text-purple-700 border-0 mb-3">
              <Sparkles className="w-3 h-3 mr-1" />
              Partners
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900">Brands You'll Love</h2>
            <p className="text-gray-600 mt-2">
              Access exclusive deals from 200+ top brands in the app
            </p>
          </div>

          {/* Infinite scrolling brand carousel */}
          <BrandCarousel speed={40} pauseOnHover={true} />

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              And many more brands available exclusively in the app!
            </p>
          </div>
        </div>
      </section>

      {/* Who Can Save Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#E6FFF2] to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              Who Can Save with Savv8?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Savv8 is for everyone! Whether you're a frontline hero, a student, or simply
              looking to save money, we have exclusive discounts tailored for you.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "Students & Graduates",
              "Healthcare Workers",
              "Emergency Services",
              "Armed Forces & Veterans",
              "Teachers & Educators",
              "Social Care Workers",
              "Families & Parents",
              "Young Professionals",
              "Seniors & Retirees",
              "Small Business Owners",
              "Freelancers",
              "Everyone Else",
            ].map((group, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-4 bg-white rounded-xl border border-[#1CE783]/20 hover:border-[#1CE783] transition-all hover:shadow-lg"
              >
                <CheckCircle className="w-5 h-5 text-[#17c972] flex-shrink-0" />
                <span className="text-sm font-medium text-gray-800">{group}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge className="bg-[#E6FFF2] text-black border-0 mb-3">
              <Star className="w-3 h-3 mr-1" />
              User Reviews
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900">What Our Users Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah M.",
                review:
                  "Saved over £200 in my first month! The app makes it so easy to find deals I actually want.",
                rating: 5,
              },
              {
                name: "James K.",
                review:
                  "As a healthcare worker, I love the exclusive discounts. The notifications are really helpful too.",
                rating: 5,
              },
              {
                name: "Emily R.",
                review:
                  "Best savings app I've used. Clean design and the deals are always verified and working.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.review}"</p>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-black via-[#1a1a1a] to-black">
        <div className="container mx-auto max-w-4xl text-center text-white">
          <Sparkles className="w-16 h-16 mx-auto mb-6 animate-pulse text-[#1CE783]" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1CE783]">
            Ready to Start Saving?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join thousands of savvy shoppers and get access to exclusive deals
            tailored just for you. Download the app now — it's free!
          </p>

          {/* Download Buttons - Final CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-[#1CE783] text-black hover:bg-[#17c972] font-semibold px-10 py-7 rounded-xl text-lg"
              >
                <Apple className="w-6 h-6 mr-3" />
                Download on App Store
              </Button>
            </a>
            <a href={playStoreUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-[#1CE783]/10 text-[#1CE783] border-[#1CE783]/30 hover:bg-[#1CE783]/20 px-10 py-7 rounded-xl text-lg backdrop-blur-sm"
              >
                <Play className="w-6 h-6 mr-3" />
                Get on Google Play
              </Button>
            </a>
          </div>

          <p className="text-gray-500 text-sm mt-8">
            Free to download • No hidden fees • Cancel anytime
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
