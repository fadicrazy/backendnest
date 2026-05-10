"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import { Calendar, Car, Ban } from 'lucide-react';
import { format } from 'date-fns';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/my');
        setBookings(res.data);
      } catch (err) {
        console.error('Failed to load bookings:', err);
        toast.error('Failed to load your bookings.');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [isAuthenticated, router]);

  const handleCancel = async (id: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await api.delete(`/bookings/${id}`);
      toast.success('Booking cancelled successfully');
      setBookings((prev) => 
        prev.map((b: any) => b._id === id ? { ...b, status: 'cancelled' } : b)
      );
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to cancel booking');
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-12">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-heading font-bold mb-2">Welcome, {user?.name}</h1>
          <p className="text-foreground/70">Manage your reservations and profile.</p>
        </div>

        <div className="glass p-8 rounded-3xl border border-card-border">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Calendar className="text-blue-500" /> Your Bookings
          </h2>

          {loading ? (
            <div className="flex justify-center py-10">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : bookings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-card-border text-foreground/60 text-sm">
                    <th className="pb-3 font-medium">Vehicle</th>
                    <th className="pb-3 font-medium">Dates</th>
                    <th className="pb-3 font-medium">Total</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking: any) => (
                    <tr key={booking._id} className="border-b border-card-border/50 hover:bg-card/30 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-card rounded-lg overflow-hidden relative">
                            {/* Fallback icon if no image */}
                            <div className="absolute inset-0 flex items-center justify-center text-blue-500">
                              <Car size={24} />
                            </div>
                          </div>
                          <div>
                            <p className="font-bold">{booking.carSnapshot?.name || booking.carId?.name}</p>
                            <p className="text-xs text-foreground/50">{booking.carSnapshot?.brand || booking.carId?.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm">
                        <p>{format(new Date(booking.startDate), 'MMM dd, yyyy')}</p>
                        <p className="text-foreground/50">to {format(new Date(booking.endDate), 'MMM dd, yyyy')}</p>
                      </td>
                      <td className="py-4 font-bold text-blue-500">${booking.totalPrice}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          booking.status === 'confirmed' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                          booking.status === 'cancelled' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                          'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        {booking.status === 'confirmed' && new Date(booking.startDate) > new Date() && (
                          <button 
                            onClick={() => handleCancel(booking._id)}
                            className="text-red-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-colors inline-flex items-center gap-1 text-sm font-medium"
                          >
                            <Ban size={16} /> Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed border-card-border rounded-2xl">
              <Car size={48} className="mx-auto text-foreground/20 mb-4" />
              <h3 className="text-xl font-bold mb-2">No bookings yet</h3>
              <p className="text-foreground/50 mb-6">You haven't rented any cars yet.</p>
              <button onClick={() => router.push('/cars')} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-medium transition-colors">
                Browse Fleet
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
