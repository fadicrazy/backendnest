"use client";

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import CarCard from '@/components/CarCard';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import api from '@/services/api';
import toast from 'react-hot-toast';

export default function CarsPage() {
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState({ categories: [], brands: [] });
  
  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    fetchMeta();
  }, []);

  useEffect(() => {
    fetchCars();
  }, [search, category, brand, sort]);

  const fetchMeta = async () => {
    try {
      const res = await api.get('/cars/meta/categories');
      setMeta(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const MOCK_CARS = [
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
      name: 'Tesla Model S',
      brand: 'Tesla',
      images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800'],
      pricePerDay: 249,
      rating: 4.8,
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

  const fetchCars = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      if (brand) params.append('brand', brand);
      if (sort) params.append('sort', sort);
      
      const res = await api.get(`/cars?${params.toString()}`);
      setCars(res.data.cars);
    } catch (err) {
      console.error('Failed to fetch cars:', err);
      toast.error('Unable to connect to the fleet service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-12 relative">
      <Navbar />

      {/* Fixed Background Video */}
      <div className="fixed inset-0 w-full h-full z-[-1]">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="object-cover w-full h-full opacity-30"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Overlay gradient to ensure UI readability */}
        <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-heading font-bold text-foreground mb-2">Our Fleet</h1>
            <p className="text-foreground/70">Find the perfect vehicle for your next journey.</p>
          </div>
          
          <div className="w-full md:w-96 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or brand..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-card border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-foreground"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="glass p-4 rounded-2xl mb-10 flex flex-wrap gap-4 items-center border border-card-border">
          <div className="flex items-center gap-2 text-foreground/70 font-medium mr-4">
            <SlidersHorizontal size={20} /> Filters
          </div>
          
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-card border border-card-border text-foreground px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            {meta.categories.map((c: string) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select 
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="bg-card border border-card-border text-foreground px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Brands</option>
            {meta.brands.map((b: string) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          <select 
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-card border border-card-border text-foreground px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 ml-auto"
          >
            <option value="newest">Newest Added</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Car Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 glass rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : cars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car: any, index: number) => (
              <CarCard key={car._id} car={car} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass rounded-2xl">
            <h3 className="text-2xl font-bold mb-2">No cars found</h3>
            <p className="text-foreground/70">Try adjusting your search or filters.</p>
            <button 
              onClick={() => { setSearch(''); setCategory(''); setBrand(''); }}
              className="mt-6 text-blue-500 hover:text-blue-400 font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
        
        {/* Error State for API Failure */}
        {!loading && cars.length === 0 && (
          <div className="mt-8 text-center p-6 glass rounded-2xl border border-red-500/20 bg-red-500/5">
            <p className="text-red-400 font-medium">Unable to connect to the fleet service. Please ensure the backend server is running.</p>
          </div>
        )}


      </div>
    </main>
  );
}
