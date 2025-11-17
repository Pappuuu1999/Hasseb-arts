import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import { Button } from "@/components/ui/button";
import { Camera, Sparkles, Award } from "lucide-react";
import heroImage from "@/assets/hero-main.jpg";
import food1 from "@/assets/food-1.jpg";
import hotel1 from "@/assets/hotel-1.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <Hero
          title="Haseeb Arts"
          subtitle="Professional Food & Hotel Photography that Captivates and Inspires"
          backgroundImage={heroImage}
          ctaText="View Portfolio"
          ctaLink="#portfolio"
        />

        {/* Services Overview */}
        <section className="min-h-screen flex items-center py-20 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Specializations</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Creating stunning visual narratives for the hospitality industry
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="text-center space-y-4 p-6 animate-fade-in">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Camera className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl font-semibold">Professional Quality</h3>
                <p className="text-muted-foreground">
                  State-of-the-art equipment and techniques ensure every image meets the highest standards.
                </p>
              </div>

              <div className="text-center space-y-4 p-6 animate-fade-in">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl font-semibold">Creative Vision</h3>
                <p className="text-muted-foreground">
                  Artistic approach that brings out the best in every subject and tells compelling stories.
                </p>
              </div>

              <div className="text-center space-y-4 p-6 animate-fade-in">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Award className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl font-semibold">Proven Results</h3>
                <p className="text-muted-foreground">
                  Trusted by leading restaurants and hotels to deliver images that drive engagement.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Preview */}
        <section id="portfolio" className="min-h-screen flex items-center py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
              Featured Work
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Food Photography Card */}
              <a 
                href="/food-photography"
                className="group relative h-[500px] rounded-lg overflow-hidden hover-lift"
              >
                <img
                  src={food1}
                  alt="Food Photography"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-3xl font-bold text-white mb-2">Food Photography</h3>
                    <p className="text-lg text-white/80 mb-4">
                      Capturing culinary excellence with artistry and precision
                    </p>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      View Gallery
                    </Button>
                  </div>
                </div>
              </a>

              {/* Hotel Photography Card */}
              <a 
                href="/hotel-photography"
                className="group relative h-[500px] rounded-lg overflow-hidden hover-lift"
              >
                <img
                  src={hotel1}
                  alt="Hotel Photography"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-3xl font-bold text-white mb-2">Hotel Photography</h3>
                    <p className="text-lg text-white/80 mb-4">
                      Showcasing luxury hospitality and architectural beauty
                    </p>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      View Gallery
                    </Button>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <Testimonials />

        {/* CTA Section */}
        <section className="min-h-screen flex items-center py-20 bg-background border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold">Ready to Elevate Your Visual Brand?</h2>
              <p className="text-xl text-muted-foreground">
                Let's collaborate to create stunning photography that showcases your business in the best light.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground hover-glow mt-6">
                Get In Touch Today
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
