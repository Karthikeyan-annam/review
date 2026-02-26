import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { 
  ArrowRight, 
  Home, 
  TrendingUp, 
  IndianRupee, 
  CheckCircle2, 
  Star,
  Building2,
  PaintBucket,
  Lightbulb,
  Shield
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * Landing page component
 * Showcases the value proposition for Indian homeowners
 */
const LandingPage = () => {
  const navigate = useNavigate();

  // Features section data
  const features = [
    {
      icon: TrendingUp,
      title: "Maximize Property Value",
      description: "Data-driven recommendations to increase your home's market value by 15-30%",
    },
    {
      icon: IndianRupee,
      title: "Budget-Friendly Solutions",
      description: "Improvements tailored to Indian middle-class budgets, from ₹50K to ₹10L+",
    },
    {
      icon: CheckCircle2,
      title: "Personalized Recommendations",
      description: "AI-powered suggestions based on your location, property type, and goals",
    },
    {
      icon: Shield,
      title: "Trusted Insights",
      description: "Recommendations backed by real estate experts and market research",
    },
  ];

  // How it works steps
  const steps = [
    {
      number: "01",
      title: "Submit Your Property",
      description: "Share details about your home's location, type, condition, and improvement budget",
    },
    {
      number: "02",
      title: "Get Personalized Plan",
      description: "Receive curated recommendations ranked by ROI and aligned with your budget",
    },
    {
      number: "03",
      title: "Increase Value",
      description: "Implement improvements and watch your property value grow",
    },
  ];

  // Improvement categories
  const categories = [
    { icon: PaintBucket, name: "Interior Design", count: "25+ ideas" },
    { icon: Building2, name: "Structural", count: "18+ ideas" },
    { icon: Lightbulb, name: "Smart Home", count: "15+ ideas" },
    { icon: Home, name: "Exterior", count: "20+ ideas" },
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Noida, UP",
      rating: 5,
      text: "PropertyPro helped us prioritize renovations. We spent ₹3 lakhs and our property value increased by ₹15 lakhs!",
      property: "3 BHK Apartment",
    },
    {
      name: "Rajesh Menon",
      location: "Kochi, Kerala",
      rating: 5,
      text: "The recommendations were spot-on for Kerala climate. Modular kitchen upgrade was the best decision.",
      property: "Independent House",
    },
    {
      name: "Anita Desai",
      location: "Pune, Maharashtra",
      rating: 5,
      text: "As a first-time homeowner, I was confused about where to invest. PropertyPro made it simple.",
      property: "2 BHK Apartment",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-background to-muted">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMDA4IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8 animate-fade-up">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Star className="w-4 h-4" />
                Trusted by 10,000+ Indian Homeowners
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Unlock Your Home's{" "}
                <span className="text-gradient">Hidden Value</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Smart, budget-friendly property improvements tailored for Indian homes. 
                Get personalized recommendations to maximize your property's worth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="xl" onClick={() => navigate("/signup")}>
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="xl" onClick={() => navigate("/login")}>
                  I Have an Account
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div>
                  <p className="text-3xl font-bold text-primary">15-30%</p>
                  <p className="text-sm text-muted-foreground">Avg. Value Increase</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">50+</p>
                  <p className="text-sm text-muted-foreground">Improvement Ideas</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">10K+</p>
                  <p className="text-sm text-muted-foreground">Happy Homeowners</p>
                </div>
              </div>
            </div>

            {/* Hero Image/Cards */}
            <div className="relative hidden lg:block">
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -left-4 w-48 h-48 bg-accent/30 rounded-full blur-2xl" />
              
              <div className="relative space-y-4">
                <Card variant="elevated" className="animate-float">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-success/10 flex items-center justify-center">
                        <TrendingUp className="w-7 h-7 text-success" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Property Value Increased</p>
                        <p className="text-2xl font-bold text-success">+₹18,50,000</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card variant="elevated" className="ml-12 animate-float" style={{ animationDelay: "0.5s" }}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Investment Made</p>
                        <p className="text-2xl font-bold text-foreground">₹3,25,000</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card variant="elevated" className="animate-float" style={{ animationDelay: "1s" }}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Star className="w-7 h-7 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Return on Investment</p>
                        <p className="text-2xl font-bold text-accent">5.7x ROI</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose PropertyPro?
            </h2>
            <p className="text-lg text-muted-foreground">
              We understand the unique needs of Indian homeowners and deliver solutions that work.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                variant="elevated"
                className="text-center animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-8 pb-6 px-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Get personalized recommendations in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div 
                key={step.number} 
                className="relative animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
                <div className="text-center">
                  <div className="text-6xl font-bold text-primary/20 mb-4">{step.number}</div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="hero" size="lg" onClick={() => navigate("/signup")}>
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Improvement Categories
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our comprehensive library of property enhancement ideas
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <Card 
                key={category.name} 
                variant="elevated"
                className="cursor-pointer group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                    <category.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What Homeowners Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Real stories from Indian homeowners who transformed their properties
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={testimonial.name} 
                variant="elevated"
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>
                  
                  {/* Author */}
                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.property} • {testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Increase Your Property Value?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of Indian homeowners who are making smart improvements. 
            Get your personalized recommendations today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="accent" 
              size="xl" 
              onClick={() => navigate("/signup")}
            >
              Get Started — It's Free
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LandingPage;