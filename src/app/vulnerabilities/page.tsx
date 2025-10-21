/**
 * Vulnerabilities List Page
 * 
 * Displays all user vulnerabilities with filtering and search
 */

'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import VulnerabilityCard from '@/components/VulnerabilityCard';

export default function VulnerabilitiesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [vulnerabilities, setVulnerabilities] = useState<any[]>([]);
  const [filteredVulnerabilities, setFilteredVulnerabilities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    severity: '',
    status: '',
    search: '',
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

  // Apply filters
  useEffect(() => {
    applyFilters();
  }, [filters, vulnerabilities]);

  const fetchVulnerabilities = async () => {
    try {
      const response = await fetch('/api/vulnerabilities');
      const data = await response.json();

      if (response.ok) {
        setVulnerabilities(data.data);
        setFilteredVulnerabilities(data.data);
      }
    } catch (error) {
      console.error('Error fetching vulnerabilities:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...vulnerabilities];

    // Filter by severity
    if (filters.severity) {
      filtered = filtered.filter((v) => v.severity === filters.severity);
    }

    // Filter by status
    if (filters.status) {
      filtered = filtered.filter((v) => v.status === filters.status);
    }

    // Filter by search term
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (v) =>
          v.title.toLowerCase().includes(searchLower) ||
          v.description.toLowerCase().includes(searchLower) ||
          (v.affectedAsset && v.affectedAsset.toLowerCase().includes(searchLower))
      );
    }

    setFilteredVulnerabilities(filtered);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this vulnerability?')) {
      return;
    }

    try {
      const response = await fetch(`/api/vulnerabilities/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setVulnerabilities(vulnerabilities.filter((v) => v._id !== id));
      }
    } catch (error) {
      console.error('Error deleting vulnerability:', error);
      alert('Failed to delete vulnerability');
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters({ ...filters, [key]: value });
  };

  if (status === 'loading' || loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-theme(spacing.16))]">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading vulnerabilities...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Vulnerabilities
          </h1>
          <p className="text-gray-600">
            Manage and track all your security vulnerabilities
          </p>
        </div>
        <Link
          href="/vulnerabilities/new"
          className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block text-center"
        >
          + New Vulnerability
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <input
              type="text"
              placeholder="Search vulnerabilities..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Severity Filter */}
          <div>
            <select
              value={filters.severity}
              onChange={(e) => handleFilterChange('severity', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Active Filters Info */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredVulnerabilities.length} of {vulnerabilities.length} vulnerabilities
        </div>
      </div>

      {/* Vulnerabilities Grid */}
      {filteredVulnerabilities.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-12 text-center">
          <div className="text-6xl mb-4">
            {vulnerabilities.length === 0 ? '🎯' : '🔍'}
          </div>
          <p className="text-gray-600 text-lg mb-4">
            {vulnerabilities.length === 0
              ? 'No vulnerabilities logged yet'
              : 'No vulnerabilities match your filters'}
          </p>
          {vulnerabilities.length === 0 && (
            <Link
              href="/vulnerabilities/new"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Log Your First Vulnerability
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredVulnerabilities.map((vuln) => (
            <VulnerabilityCard
              key={vuln._id}
              vulnerability={vuln}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

