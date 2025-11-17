import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import food1 from "@/assets/food-1.jpg";
import food2 from "@/assets/food-2.jpg";
import food3 from "@/assets/food-3.jpg";

const FoodPhotography = () => {
  const galleryItems = [
    {
      src: food1,
      alt: "Gourmet dessert plating",
      title: "Artisan Desserts",
      link: "/gallery/artisan-desserts",
    },
    {
      src: food2,
      alt: "Fresh sushi platter",
      title: "Japanese Cuisine",
      link: "/gallery/japanese-cuisine",
    },
    {
      src: food3,
      alt: "Craft cocktail",
      title: "Beverage Photography",
      link: "/gallery/beverage-photography",
    },
    {
      src: food1,
      alt: "Fine dining course",
      title: "Fine Dining",
      link: "/gallery/fine-dining",
    },
    {
      src: food2,
      alt: "Culinary presentation",
      title: "Modern Plating",
      link: "/gallery/japanese-cuisine",
    },
    {
      src: food3,
      alt: "Restaurant ambiance",
      title: "Bar Photography",
      link: "/gallery/beverage-photography",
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
              src={food1}
              alt="Food Photography Hero"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg">Food Photography</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
              Capturing the art of culinary excellence through stunning imagery that makes every dish irresistible
            </p>
          </div>
        </section>

        {/* Description Section */}
        <section className="min-h-screen flex items-center py-16 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="text-center space-y-6 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold">Elevating Culinary Art</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Food photography is more than just taking pictures of meals—it's about telling the story of flavors, 
                textures, and passion that go into every dish. My approach combines dramatic lighting, precise styling, 
                and creative composition to create images that engage the senses and drive appetite appeal.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether you're a fine dining restaurant, a cafe, or a culinary brand, I'll help you showcase your 
                creations in the most appetizing light possible, creating content that stands out in menus, websites, 
                and social media.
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
                <h3 className="text-xl font-semibold text-primary">Menu Photography</h3>
                <p className="text-muted-foreground">
                  Professional images for print and digital menus that make every dish look irresistible.
                </p>
              </div>

              <div className="space-y-4 p-6 bg-background rounded-lg border border-border hover-lift">
                <h3 className="text-xl font-semibold text-primary">Social Media Content</h3>
                <p className="text-muted-foreground">
                  Eye-catching food photography optimized for Instagram, Facebook, and other platforms.
                </p>
              </div>

              <div className="space-y-4 p-6 bg-background rounded-lg border border-border hover-lift">
                <h3 className="text-xl font-semibold text-primary">Recipe & Cookbook Photography</h3>
                <p className="text-muted-foreground">
                  Detailed step-by-step and final dish photography for cookbooks and recipe websites.
                </p>
              </div>

              <div className="space-y-4 p-6 bg-background rounded-lg border border-border hover-lift">
                <h3 className="text-xl font-semibold text-primary">Restaurant Marketing</h3>
                <p className="text-muted-foreground">
                  Comprehensive photography packages for advertising campaigns and promotional materials.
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

export default FoodPhotography;
