import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useNavigate } from "react-router-dom";
import { Sparkles, Target, Utensils, TrendingUp, Brain, CheckCircle2, ArrowRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Intelligence",
      description: "Advanced algorithms analyze your unique profile to create the perfect nutrition plan",
    },
    {
      icon: Target,
      title: "Goal-Specific Plans",
      description: "Whether bulking, cutting, or maintaining - get a plan tailored to your exact fitness goals",
    },
    {
      icon: Utensils,
      title: "Regional Customization",
      description: "Diet plans that respect your location, culture, and dietary preferences",
    },
    {
      icon: TrendingUp,
      title: "Science-Based Results",
      description: "Evidence-based nutrition strategies proven to deliver real, sustainable results",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Share Your Details",
      description: "Tell us about your body stats, activity level, and fitness goals",
    },
    {
      step: "02",
      title: "AI Analysis",
      description: "Our AI processes your information using advanced nutrition science",
    },
    {
      step: "03",
      title: "Get Your Plan",
      description: "Receive a personalized, meal-by-meal diet plan with exact macros",
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Fitness Enthusiast",
      content: "Lost 15kg in 3 months following my DietCraft plan. The AI really understood my vegetarian preferences!",
      rating: 5,
    },
    {
      name: "Sarah Mitchell",
      role: "Professional Athlete",
      content: "As an athlete, precision matters. DietCraft's macro calculations are spot-on and easy to follow.",
      rating: 5,
    },
    {
      name: "Ahmed Hassan",
      role: "Busy Professional",
      content: "Finally a diet plan that fits my halal requirements and hectic schedule. Game changer!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light rounded-full text-primary font-medium text-sm mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="h-4 w-4" />
            AI-Powered Nutrition Planning
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
            Build Your Perfect
            <br />
            <span className="bg-gradient-primary bg-clip-text text-black">
              Diet Plan with AI
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
            Get scientifically accurate, personalized nutrition plans tailored to your body, goals, and lifestyle - powered by advanced AI
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-7 duration-700 delay-300">
            <Button
              onClick={() => navigate("/form")}
              size="lg"
              className="gradient-primary text-primary-foreground gap-2 text-lg px-8 py-6 shadow-custom-lg hover:shadow-glow transition-bounce"
            >
              Start Building Your Diet
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              onClick={() => navigate("/workout-form")}
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 gap-2 border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              View Gym Plan <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6"
            >
              Learn More
            </Button>
          </div>

          <div className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground animate-in fade-in duration-700 delay-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Science-Based
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Personalized
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Easy to Follow
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose DietCraft?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge AI technology meets nutrition science to deliver unmatched results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="p-6 gradient-card shadow-custom-sm hover:shadow-custom-md transition-smooth"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 gradient-hero">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Three simple steps to your personalized nutrition plan
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((item, index) => (
              <div key={index} className="relative">
                <Card className="p-8 gradient-card shadow-custom-md text-center h-full">
                  <div className="text-5xl font-bold text-primary-light mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-8 w-8 text-primary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => navigate("/form")}
              size="lg"
              className="gradient-primary text-primary-foreground gap-2"
            >
              Get Started Now
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-lg text-muted-foreground">
              Real results from real people
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-6 gradient-card shadow-custom-sm hover:shadow-custom-md transition-smooth"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-accent-warm text-lg">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 gradient-hero">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Nutrition?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Join thousands who've already achieved their fitness goals with DietCraft
          </p>
          <Button
            onClick={() => navigate("/form")}
            size="lg"
            className="gradient-primary text-primary-foreground gap-2 text-lg px-10 py-7 shadow-custom-lg hover:shadow-glow transition-bounce"
          >
            <Sparkles className="h-5 w-5" />
            Start Your Free Diet Plan
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12 px-4">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p className="mb-4">© 2024 DietCraft. All rights reserved.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-foreground transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-smooth">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-smooth">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
