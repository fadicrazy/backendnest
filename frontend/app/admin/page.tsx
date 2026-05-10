"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import { Users, Car, CalendarCheck, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push('/');
      return;
    }

    const fetchAdminData = async () => {
      try {
        const [statsRes, bookingsRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/bookings')
        ]);
        setStats(statsRes.data);
        setBookings(bookingsRes.data);
      } catch (err) {
        toast.error('Failed to load admin data');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [isAuthenticated, user, router]);

  if (loading) {
    return (
      <main className="min-h-screen pt-24 pb-12 flex justify-center items-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-12">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-heading font-bold mb-2">Admin Dashboard</h1>
          <p className="text-foreground/70">Overview of platform metrics and recent activity.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="glass p-6 rounded-2xl border border-card-border relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-blue-500/20 text-blue-500 rounded-lg flex items-center justify-center">
                <DollarSign size={20} />
              </div>
            </div>
            <p className="text-foreground/60 text-sm font-medium mb-1">Total Revenue</p>
            <h3 className="text-3xl font-bold">${stats?.revenue?.toLocaleString() || 0}</h3>
          </div>
          
          <div className="glass p-6 rounded-2xl border border-card-border relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-green-500/10 rounded-full blur-xl"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-green-500/20 text-green-500 rounded-lg flex items-center justify-center">
                <CalendarCheck size={20} />
              </div>
            </div>
            <p className="text-foreground/60 text-sm font-medium mb-1">Total Bookings</p>
            <h3 className="text-3xl font-bold">{stats?.total || 0}</h3>
          </div>

          <div className="glass p-6 rounded-2xl border border-card-border relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-purple-500/10 rounded-full blur-xl"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-purple-500/20 text-purple-500 rounded-lg flex items-center justify-center">
                <Users size={20} />
              </div>
            </div>
            <p className="text-foreground/60 text-sm font-medium mb-1">Total Users</p>
            <h3 className="text-3xl font-bold">{stats?.totalUsers || 0}</h3>
          </div>

          <div className="glass p-6 rounded-2xl border border-card-border relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-yellow-500/10 rounded-full blur-xl"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-yellow-500/20 text-yellow-500 rounded-lg flex items-center justify-center">
                <Car size={20} />
              </div>
            </div>
            <p className="text-foreground/60 text-sm font-medium mb-1">Fleet Size</p>
            <h3 className="text-3xl font-bold">{stats?.totalCars || 0}</h3>
          </div>
        </div>

        {/* All Bookings Table */}
        <div className="glass p-8 rounded-3xl border border-card-border">
          <h2 className="text-xl font-bold mb-6">Recent Bookings</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-card-border text-foreground/60 text-sm">
                  <th className="pb-3 font-medium">User</th>
                  <th className="pb-3 font-medium">Vehicle</th>
                  <th className="pb-3 font-medium">Dates</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 10).map((booking: any) => (
                  <tr key={booking._id} className="border-b border-card-border/50 hover:bg-card/30 transition-colors">
                    <td className="py-4">
                      <p className="font-bold text-sm">{booking.userId?.name || 'Unknown User'}</p>
                      <p className="text-xs text-foreground/50">{booking.userId?.email}</p>
                    </td>
                    <td className="py-4">
                      <p className="font-bold text-sm">{booking.carId?.name || 'Unknown Car'}</p>
                      <p className="text-xs text-foreground/50">{booking.carId?.brand}</p>
                    </td>
                    <td className="py-4 text-sm">
                      {format(new Date(booking.startDate), 'MMM dd')} - {format(new Date(booking.endDate), 'MMM dd, yyyy')}
                    </td>
                    <td className="py-4 font-bold text-blue-500 text-sm">${booking.totalPrice}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        booking.status === 'confirmed' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                        booking.status === 'cancelled' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                        'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {bookings.length === 0 && (
              <p className="text-center py-8 text-foreground/50">No bookings found.</p>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
