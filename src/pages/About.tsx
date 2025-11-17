import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import photographerImage from "@/assets/photographer-about.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-background" />
          </div>
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">About Haseeb Arts</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Crafting visual stories that celebrate culinary artistry and luxury hospitality
            </p>
          </div>
        </section>

        {/* About Content */}
        <section className="min-h-screen flex items-center py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div className="animate-fade-in">
                <img
                  src={photographerImage}
                  alt="Haseeb - Professional Photographer"
                  className="rounded-lg shadow-2xl hover-lift"
                />
              </div>
              
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-3xl md:text-4xl font-bold">The Artist Behind The Lens</h2>
                
                <p className="text-muted-foreground leading-relaxed">
                  Welcome! I'm Haseeb, a passionate photographer specializing in food and hotel photography. 
                  With years of experience capturing the essence of culinary excellence and luxury hospitality, 
                  I've developed a unique visual style that brings out the best in every subject.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  My journey began with a simple love for beautiful compositions and storytelling through imagery. 
                  Today, I work with renowned restaurants, luxury hotels, and hospitality brands to create 
                  stunning visual narratives that captivate audiences and drive engagement.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  Every photograph I take is crafted with meticulous attention to detail, dramatic lighting, 
                  and a deep understanding of what makes food and spaces truly irresistible. Whether it's 
                  capturing the perfect plating of a gourmet dish or the inviting ambiance of a luxury suite, 
                  I bring artistry and professionalism to every project.
                </p>

                <div className="pt-4">
                  <h3 className="text-xl font-semibold mb-3 text-primary">Expertise</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      <span>Food & Beverage Photography</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      <span>Hotel & Resort Interiors</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      <span>Restaurant & Bar Ambiance</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      <span>Commercial Hospitality Marketing</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="min-h-screen flex items-center py-20 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">My Approach</h2>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center space-y-4 animate-fade-in p-6">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🎨</span>
                </div>
                <h3 className="text-xl font-semibold">Artistic Vision</h3>
                <p className="text-muted-foreground">
                  Every frame is composed with artistic precision, creating images that are as beautiful as they are effective.
                </p>
              </div>

              <div className="text-center space-y-4 animate-fade-in p-6">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl">💡</span>
                </div>
                <h3 className="text-xl font-semibold">Technical Excellence</h3>
                <p className="text-muted-foreground">
                  Using state-of-the-art equipment and lighting techniques to ensure every detail is captured perfectly.
                </p>
              </div>

              <div className="text-center space-y-4 animate-fade-in p-6">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🤝</span>
                </div>
                <h3 className="text-xl font-semibold">Client Partnership</h3>
                <p className="text-muted-foreground">
                  Collaborating closely with clients to understand their vision and exceed their expectations.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
