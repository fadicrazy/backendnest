"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Users, Fuel, Gauge } from 'lucide-react';

interface CarCardProps {
  car: {
    _id: string;
    name: string;
    brand: string;
    images: string[];
    pricePerDay: number;
    rating: number;
    specs: {
      seats?: number;
      fuel?: string;
      transmission?: string;
    };
  };
  index: number;
}

export default function CarCard({ car, index }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden group border border-card-border shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={car.images[0] || 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'}
          alt={car.name}
          fill
          className="object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 right-3 glass px-2 py-1 rounded-full flex items-center gap-1 backdrop-blur-md border border-white/20">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-bold text-white">{car.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-sm text-foreground/60 font-medium">{car.brand}</p>
            <h3 className="text-xl font-bold font-heading text-foreground truncate">{car.name}</h3>
          </div>
          <div className="text-right">
            <span className="text-xl font-bold text-blue-500">${car.pricePerDay}</span>
            <span className="text-sm text-foreground/60">/day</span>
          </div>
        </div>

        <div className="flex justify-between py-4 border-y border-card-border my-4">
          <div className="flex items-center gap-2 text-sm text-foreground/80">
            <Users size={16} className="text-blue-500" />
            <span>{car.specs.seats || 4} Seats</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-foreground/80">
            <Fuel size={16} className="text-blue-500" />
            <span>{car.specs.fuel || 'Petrol'}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-foreground/80">
            <Gauge size={16} className="text-blue-500" />
            <span>{car.specs.transmission === 'Manual' ? 'MT' : 'Auto'}</span>
          </div>
        </div>

        <Link
          href={`/cars/${car._id}`}
          className="block w-full text-center bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-600 hover:text-white font-semibold py-2.5 rounded-xl transition-all duration-300"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
