/**
 * Dashboard Page
 * 
 * Main dashboard showing vulnerability statistics and overview
 */

'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import VulnerabilityCard from '@/components/VulnerabilityCard';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [vulnerabilities, setVulnerabilities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  // Fetch vulnerabilities
  useEffect(() => {
    if (session) {
      fetchVulnerabilities();
    }
  }, [session]);

  const fetchVulnerabilities = async () => {
    try {
      const response = await fetch('/api/vulnerabilities');
      const data = await response.json();

      if (response.ok) {
        setVulnerabilities(data.data);
        calculateStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching vulnerabilities:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data: any[]) => {
    const stats = {
      total: data.length,
      critical: data.filter((v) => v.severity === 'Critical').length,
      high: data.filter((v) => v.severity === 'High').length,
      medium: data.filter((v) => v.severity === 'Medium').length,
      low: data.filter((v) => v.severity === 'Low').length,
      open: data.filter((v) => v.status === 'Open').length,
      inProgress: data.filter((v) => v.status === 'In Progress').length,
      resolved: data.filter((v) => v.status === 'Resolved').length,
    };
    setStats(stats);
  };

  if (status === 'loading' || loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-theme(spacing.16))]">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const recentVulnerabilities = vulnerabilities.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {session.user?.name}! 👋
        </h1>
        <p className="text-gray-600">
          Here's an overview of your vulnerability tracking
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Vulnerabilities */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-1">Total Vulnerabilities</p>
              <p className="text-3xl font-bold">{stats.total}</p>
            </div>
            <div className="text-5xl opacity-20">📊</div>
          </div>
        </div>

        {/* Critical */}
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium mb-1">Critical</p>
              <p className="text-3xl font-bold">{stats.critical}</p>
            </div>
            <div className="text-5xl opacity-20">🚨</div>
          </div>
        </div>

        {/* High */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium mb-1">High Severity</p>
              <p className="text-3xl font-bold">{stats.high}</p>
            </div>
            <div className="text-5xl opacity-20">⚠️</div>
          </div>
        </div>

        {/* Resolved */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium mb-1">Resolved</p>
              <p className="text-3xl font-bold">{stats.resolved}</p>
            </div>
            <div className="text-5xl opacity-20">✅</div>
          </div>
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">Open</p>
              <p className="text-2xl font-bold text-red-600">{stats.open}</p>
            </div>
            <div className="text-3xl">🔴</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">In Progress</p>
              <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
            </div>
            <div className="text-3xl">🔵</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">Resolved</p>
              <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
            </div>
            <div className="text-3xl">🟢</div>
          </div>
        </div>
      </div>

      {/* Recent Vulnerabilities */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recent Vulnerabilities</h2>
          <Link
            href="/vulnerabilities"
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            View All →
          </Link>
        </div>

        {recentVulnerabilities.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <p className="text-gray-600 mb-4">No vulnerabilities logged yet</p>
            <Link
              href="/vulnerabilities/new"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Log Your First Vulnerability
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {recentVulnerabilities.map((vuln) => (
              <VulnerabilityCard key={vuln._id} vulnerability={vuln} />
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl shadow-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Ready to log a new vulnerability?</h2>
        <Link
          href="/vulnerabilities/new"
          className="inline-block bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors shadow-lg"
        >
          + New Vulnerability
        </Link>
      </div>
    </div>
  );
}

