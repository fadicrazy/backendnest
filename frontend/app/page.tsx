
import CarCard from '@/components/CarCard';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { ArrowRight, Shield, Clock, MapPin } from 'lucide-react';

const MOCK_FEATURED = [
  {
    _id: '1',
    name: 'BMW 7 Series',
    brand: 'BMW',
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'],
    pricePerDay: 299,
    rating: 4.9,
    specs: { seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
    isAvailable: true,
  },
  {
    _id: '2',
    name: 'Tesla Model S Plaid',
    brand: 'Tesla',
    images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800'],
    pricePerDay: 279,
    rating: 4.9,
    specs: { seats: 5, fuel: 'Electric', transmission: 'Automatic' },
    isAvailable: true,
  },
  {
    _id: '3',
    name: 'Audi e-tron GT',
    brand: 'Audi',
    images: ['https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800'],
    pricePerDay: 279,
    rating: 4.9,
    specs: { seats: 4, fuel: 'Electric', transmission: 'Automatic' },
    isAvailable: true,
  }
];

async function getFeaturedCars() {
  try {
    const res = await fetch('http://127.0.0.1:3001/api/cars/featured', { 
      next: { revalidate: 60 }
    });
    if (!res.ok) {
      console.error('Backend returned non-ok response:', res.status);
      return MOCK_FEATURED;
    }
    const data = await res.json();
    return data.length > 0 ? data : MOCK_FEATURED;
  } catch (error) {
    console.error('Error fetching featured cars (Backend likely offline), using mock data:', error);
    return MOCK_FEATURED;
  }
}

export default async function Home() {
  const featuredCars = await getFeaturedCars();

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* <Hero3D /> */}
        
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="object-cover w-full h-full opacity-50"
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Overlay gradient for text readability and blending */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background"></div>
        </div>
        {/* Hero Content Overlay */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20 pointer-events-none">
          <h1 className="text-5xl md:text-7xl font-extrabold font-heading text-white mb-6 tracking-tight drop-shadow-2xl">
            Experience <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Pure Adrenaline</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto drop-shadow-lg">
            Rent the world's most exclusive luxury and sports cars. Unparalleled performance meets uncompromising elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pointer-events-auto">
            <Link 
              href="/cars" 
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] flex items-center justify-center gap-2"
            >
              Explore Fleet <ArrowRight size={20} />
            </Link>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce text-white/50">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Featured Fleet Section */}
      <section className="py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Our Collection</h2>
              <h3 className="text-4xl font-heading font-bold text-foreground">Featured Vehicles</h3>
            </div>
            <Link href="/cars" className="text-blue-500 hover:text-blue-400 font-medium flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car: any, index: number) => (
              <CarCard key={car._id} car={car} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 glass relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">The DriveElite Advantage</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">We redefine the car rental experience with premium service and an immaculate fleet.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: Shield, title: "Premium Insurance", desc: "Full coverage insurance included with every rental for complete peace of mind." },
              { icon: Clock, title: "24/7 Concierge", desc: "Round-the-clock support and vehicle delivery anywhere in the city." },
              { icon: MapPin, title: "Flexible Locations", desc: "Pick up and drop off at your convenience across our nationwide network." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-card-border text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-500">
                  <feature.icon size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-foreground/70">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-[#05050a] py-12 border-t border-white/5 text-center">
        <h2 className="font-heading font-bold text-2xl mb-4 text-white">Drive<span className="text-blue-500">Elite</span></h2>
        <p className="text-gray-500 text-sm">© 2024 DriveElite. Premium Car Rentals.</p>
      </footer>
    </main>
  );
}
