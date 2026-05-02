"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CarViewer3D from '@/components/CarViewer3D';
import api from '@/services/api';
import { Star, ShieldCheck, Zap, Gauge, Users, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';

export default function CarDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const res = await api.get(`/cars/${params.id}`);
        setCar(res.data);
      } catch (err) {
        toast.error("Failed to load car details");
        router.push('/cars');
      } finally {
        setLoading(false);
      }
    };
    if (params.id) fetchCar();
  }, [params.id, router]);

  if (loading) {
    return (
      <main className="min-h-screen pt-24 pb-12 flex justify-center items-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </main>
    );
  }

  if (!car) return null;

  return (
    <main className="min-h-screen pt-24 pb-12">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex gap-2 text-sm text-foreground/60 mb-6">
          <Link href="/cars" className="hover:text-blue-500">Fleet</Link>
          <span>/</span>
          <span className="text-foreground">{car.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left: 3D Viewer */}
          <div className="h-[500px] lg:h-[600px] relative rounded-2xl overflow-hidden border border-card-border shadow-2xl">
            <CarViewer3D color={car.color || '#1e40af'} />
          </div>

          {/* Right: Details */}
          <div className="flex flex-col">
            <div className="mb-6">
              <p className="text-blue-500 font-bold uppercase tracking-wider mb-2">{car.brand}</p>
              <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-4 text-foreground">{car.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="fill-yellow-400" size={20} />
                  <span className="font-bold text-foreground">{car.rating.toFixed(1)}</span>
                </div>
                <span className="text-foreground/50 text-sm">({car.totalReviews} Reviews)</span>
                <div className="w-1 h-1 rounded-full bg-foreground/30"></div>
                <div className={`flex items-center gap-1 text-sm font-medium ${car.isAvailable ? 'text-green-500' : 'text-red-500'}`}>
                  <CheckCircle size={16} />
                  {car.isAvailable ? 'Available Now' : 'Currently Booked'}
                </div>
              </div>
              
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                {car.description}
              </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="glass p-4 rounded-xl border border-card-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Horsepower</p>
                  <p className="font-bold">{car.specs?.horsepower || 'N/A'} hp</p>
                </div>
              </div>
              <div className="glass p-4 rounded-xl border border-card-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Gauge size={20} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Top Speed</p>
                  <p className="font-bold">{car.specs?.topSpeed || 'N/A'} km/h</p>
                </div>
              </div>
              <div className="glass p-4 rounded-xl border border-card-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Seats</p>
                  <p className="font-bold">{car.specs?.seats || '4'}</p>
                </div>
              </div>
              <div className="glass p-4 rounded-xl border border-card-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Insurance</p>
                  <p className="font-bold">Included</p>
                </div>
              </div>
            </div>

            {/* Price & Action */}
            <div className="mt-auto glass p-6 rounded-2xl border border-card-border flex flex-col sm:flex-row justify-between items-center gap-6">
              <div>
                <p className="text-foreground/60 text-sm font-medium mb-1">Price</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-blue-500">${car.pricePerDay}</span>
                  <span className="text-foreground/60 mb-1">/ day</span>
                </div>
              </div>
              
              <Link 
                href={car.isAvailable ? `/booking/${car._id}` : '#'}
                onClick={(e) => {
                  if (!car.isAvailable) {
                    e.preventDefault();
                    toast.error("Car is currently not available");
                  } else if (!isAuthenticated) {
                    e.preventDefault();
                    toast.error("Please login to book a car");
                    router.push('/auth/login');
                  }
                }}
                className={`w-full sm:w-auto text-center px-8 py-4 rounded-xl font-bold text-lg transition-all ${
                  car.isAvailable 
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]' 
                    : 'bg-card-border text-foreground/40 cursor-not-allowed'
                }`}
              >
                {car.isAvailable ? 'Book Now' : 'Not Available'}
              </Link>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
