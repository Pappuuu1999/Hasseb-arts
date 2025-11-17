import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import hotel1 from "@/assets/hotel-1.jpg";
import hotel2 from "@/assets/hotel-2.jpg";
import hotel3 from "@/assets/hotel-3.jpg";

const HotelPhotography = () => {
  const galleryItems = [
    {
      src: hotel1,
      alt: "Luxury hotel lobby",
      title: "Grand Lobby",
      link: "/gallery/grand-lobby",
    },
    {
      src: hotel2,
      alt: "Premium hotel suite",
      title: "Luxury Suite",
      link: "/gallery/luxury-suite",
    },
    {
      src: hotel3,
      alt: "Rooftop infinity pool",
      title: "Rooftop Amenities",
      link: "/gallery/rooftop-amenities",
    },
    {
      src: hotel1,
      alt: "Hotel reception area",
      title: "Reception Design",
      link: "/gallery/grand-lobby",
    },
    {
      src: hotel2,
      alt: "Hotel bedroom",
      title: "Guest Rooms",
      link: "/gallery/luxury-suite",
    },
    {
      src: hotel3,
      alt: "Hotel pool deck",
      title: "Outdoor Spaces",
      link: "/gallery/rooftop-amenities",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={hotel1}
              alt="Hotel Photography Hero"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg">Hotel Photography</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
              Showcasing luxury hospitality through architectural beauty and inviting atmospheres
            </p>
          </div>
        </section>

        {/* Description Section */}
        <section className="min-h-screen flex items-center py-16 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="text-center space-y-6 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold">Capturing Hospitality Excellence</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hotel and resort photography requires a unique blend of architectural precision and lifestyle appeal. 
                My images highlight the elegance of your spaces while conveying the warmth and luxury that guests 
                will experience during their stay.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From grand lobbies to intimate suites, from rooftop pools to fine dining restaurants, I create 
                visual content that attracts guests and establishes your property as a destination of choice. 
                Every photograph is designed to showcase your hotel's unique character and premium amenities.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="min-h-screen flex items-center py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">
              Featured Work
            </h2>
            <GalleryGrid items={galleryItems} />
          </div>
        </section>

        {/* Services Section */}
        <section className="min-h-screen flex items-center py-20 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Services Offered</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4 p-6 bg-background rounded-lg border border-border hover-lift">
                <h3 className="text-xl font-semibold text-primary">Interior Photography</h3>
                <p className="text-muted-foreground">
                  Stunning images of lobbies, guest rooms, suites, and common areas that highlight design and comfort.
                </p>
              </div>

              <div className="space-y-4 p-6 bg-background rounded-lg border border-border hover-lift">
                <h3 className="text-xl font-semibold text-primary">Exterior & Architecture</h3>
                <p className="text-muted-foreground">
                  Dramatic exterior shots showcasing your property's architecture and location appeal.
                </p>
              </div>

              <div className="space-y-4 p-6 bg-background rounded-lg border border-border hover-lift">
                <h3 className="text-xl font-semibold text-primary">Amenities Photography</h3>
                <p className="text-muted-foreground">
                  Professional coverage of pools, spas, fitness centers, restaurants, and other facilities.
                </p>
              </div>

              <div className="space-y-4 p-6 bg-background rounded-lg border border-border hover-lift">
                <h3 className="text-xl font-semibold text-primary">Marketing Materials</h3>
                <p className="text-muted-foreground">
                  Comprehensive photography for websites, brochures, booking platforms, and advertising campaigns.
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

export default HotelPhotography;
