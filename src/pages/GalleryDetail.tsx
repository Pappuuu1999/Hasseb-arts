import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import images
import lobby1 from "@/assets/gallery/lobby-1.jpg";
import lobby2 from "@/assets/gallery/lobby-2.jpg";
import suite1 from "@/assets/gallery/suite-1.jpg";
import suite2 from "@/assets/gallery/suite-2.jpg";
import pool1 from "@/assets/gallery/pool-1.jpg";
import hotel1 from "@/assets/hotel-1.jpg";
import hotel2 from "@/assets/hotel-2.jpg";
import hotel3 from "@/assets/hotel-3.jpg";
import food1 from "@/assets/food-1.jpg";
import food2 from "@/assets/food-2.jpg";
import food3 from "@/assets/food-3.jpg";
import foodMain1 from "@/assets/gallery/food-main-1.jpg";
import foodMain2 from "@/assets/gallery/food-main-2.jpg";
import foodFine1 from "@/assets/gallery/food-fine-1.jpg";

interface GalleryCategory {
  title: string;
  description: string;
  images: { src: string; alt: string; title?: string }[];
  backLink: string;
  backText: string;
}

const galleryData: Record<string, GalleryCategory> = {
  "grand-lobby": {
    title: "Grand Lobby Photography",
    description: "Capturing the grandeur and elegance of luxury hotel lobbies with dramatic lighting and architectural precision.",
    images: [
      { src: lobby1, alt: "Luxury hotel grand lobby with chandelier" },
      { src: lobby2, alt: "Modern hotel reception area" },
      { src: hotel1, alt: "Hotel lobby interior design" },
      { src: lobby1, alt: "Elegant hotel entrance" },
      { src: lobby2, alt: "Contemporary lobby design" },
      { src: hotel1, alt: "Luxury lobby seating area" },
    ],
    backLink: "/hotel-photography",
    backText: "Back to Hotel Photography",
  },
  "luxury-suite": {
    title: "Luxury Suite Photography",
    description: "Showcasing the comfort, elegance, and breathtaking views of premium hotel accommodations.",
    images: [
      { src: suite1, alt: "Hotel suite with city view" },
      { src: suite2, alt: "Presidential suite living room" },
      { src: hotel2, alt: "Luxury bedroom design" },
      { src: suite1, alt: "Suite interior with panoramic windows" },
      { src: suite2, alt: "High-end hotel suite" },
      { src: hotel2, alt: "Premium accommodation" },
    ],
    backLink: "/hotel-photography",
    backText: "Back to Hotel Photography",
  },
  "rooftop-amenities": {
    title: "Rooftop & Amenities Photography",
    description: "Highlighting spectacular rooftop pools, outdoor spaces, and luxury amenities that set properties apart.",
    images: [
      { src: pool1, alt: "Rooftop infinity pool at sunset" },
      { src: hotel3, alt: "Hotel pool deck with city view" },
      { src: pool1, alt: "Luxury outdoor amenities" },
      { src: hotel3, alt: "Rooftop lounge area" },
      { src: pool1, alt: "Infinity pool design" },
      { src: hotel3, alt: "Hotel outdoor facilities" },
    ],
    backLink: "/hotel-photography",
    backText: "Back to Hotel Photography",
  },
  "artisan-desserts": {
    title: "Artisan Dessert Photography",
    description: "Capturing the artistry and elegance of gourmet desserts with dramatic lighting and creative composition.",
    images: [
      { src: food1, alt: "Gourmet dessert plating" },
      { src: food1, alt: "Fine dining dessert course" },
      { src: food1, alt: "Artisan pastry presentation" },
      { src: food1, alt: "Elegant dessert styling" },
      { src: food1, alt: "Premium dessert photography" },
      { src: food1, alt: "Restaurant dessert menu" },
    ],
    backLink: "/food-photography",
    backText: "Back to Food Photography",
  },
  "japanese-cuisine": {
    title: "Japanese Cuisine Photography",
    description: "Celebrating the precision, beauty, and minimalist elegance of Japanese culinary artistry.",
    images: [
      { src: food2, alt: "Fresh sushi platter" },
      { src: food2, alt: "Sushi presentation" },
      { src: food2, alt: "Japanese cuisine styling" },
      { src: food2, alt: "Authentic sushi photography" },
      { src: food2, alt: "Asian culinary art" },
      { src: food2, alt: "Restaurant sushi menu" },
    ],
    backLink: "/food-photography",
    backText: "Back to Food Photography",
  },
  "beverage-photography": {
    title: "Beverage Photography",
    description: "Showcasing craft cocktails and beverages with dramatic lighting and sophisticated styling.",
    images: [
      { src: food3, alt: "Craft cocktail with garnish" },
      { src: food3, alt: "Bar photography" },
      { src: food3, alt: "Mixed drink presentation" },
      { src: food3, alt: "Beverage styling" },
      { src: food3, alt: "Cocktail menu photography" },
      { src: food3, alt: "Bar drink presentation" },
    ],
    backLink: "/food-photography",
    backText: "Back to Food Photography",
  },
  "fine-dining": {
    title: "Fine Dining Photography",
    description: "Capturing the essence of haute cuisine with restaurant ambiance and gourmet plating excellence.",
    images: [
      { src: foodFine1, alt: "Fine dining steak course" },
      { src: foodMain1, alt: "Gourmet burger presentation" },
      { src: foodMain2, alt: "Italian pasta dish" },
      { src: foodFine1, alt: "Premium restaurant photography" },
      { src: foodMain1, alt: "Modern plating style" },
      { src: foodMain2, alt: "Culinary artistry" },
    ],
    backLink: "/food-photography",
    backText: "Back to Food Photography",
  },
};

const GalleryDetail = () => {
  const { category } = useParams<{ category: string }>();
  const gallery = category ? galleryData[category] : null;

  if (!gallery) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Gallery Not Found</h1>
          <Link to="/">
            <Button variant="outline">Return Home</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Header */}
        <section className="py-16 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <Link to={gallery.backLink}>
              <Button variant="ghost" className="mb-6 hover:text-primary">
                <ArrowLeft className="mr-2" size={20} />
                {gallery.backText}
              </Button>
            </Link>
            
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{gallery.title}</h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                {gallery.description}
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <GalleryGrid 
              items={gallery.images.map(img => ({ 
                src: img.src, 
                alt: img.alt, 
                title: img.alt 
              }))} 
              enableLightbox={true}
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Like What You See?</h2>
              <p className="text-lg text-muted-foreground">
                Let's collaborate to create stunning photography for your business.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground hover-glow">
                Get In Touch
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GalleryDetail;
