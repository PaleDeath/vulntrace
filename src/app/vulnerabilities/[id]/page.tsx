/**
 * Vulnerability Detail/Edit Page
 * 
 * View and edit individual vulnerability
 */

'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useParams } from 'next/navigation';
import VulnerabilityForm from '@/components/VulnerabilityForm';

export default function VulnerabilityDetailPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const [vulnerability, setVulnerability] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  // Fetch vulnerability
  useEffect(() => {
    if (session && params.id) {
      fetchVulnerability();
    }
  }, [session, params.id]);

  const fetchVulnerability = async () => {
    try {
      const response = await fetch(`/api/vulnerabilities/${params.id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch vulnerability');
      }

      setVulnerability(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vulnerability');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this vulnerability?')) {
      return;
    }

    try {
      const response = await fetch(`/api/vulnerabilities/${params.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/vulnerabilities');
        router.refresh();
      }
    } catch (error) {
      console.error('Error deleting vulnerability:', error);
      alert('Failed to delete vulnerability');
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-theme(spacing.16))]">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading vulnerability...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  if (!session || !vulnerability) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'High':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Open':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {editMode ? 'Edit Vulnerability' : vulnerability.title}
            </h1>
            {!editMode && (
              <div className="flex items-center space-x-3 mt-3">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getSeverityColor(vulnerability.severity)}`}>
                  {vulnerability.severity}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(vulnerability.status)}`}>
                  {vulnerability.status}
                </span>
              </div>
            )}
          </div>
          <div className="flex space-x-3">
            {!editMode && (
              <>
                <button
                  onClick={() => setEditMode(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      {editMode ? (
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8">
          <VulnerabilityForm
            mode="edit"
            vulnerabilityId={vulnerability._id}
            initialData={{
              title: vulnerability.title,
              severity: vulnerability.severity,
              status: vulnerability.status,
              affectedAsset: vulnerability.affectedAsset || '',
              description: vulnerability.description,
              mitigation: vulnerability.mitigation || '',
              dateFound: new Date(vulnerability.dateFound).toISOString().split('T')[0],
            }}
          />
          <button
            onClick={() => setEditMode(false)}
            className="mt-4 text-gray-600 hover:text-gray-800 font-medium"
          >
            ← Cancel Editing
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Main Details */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-600">Date Found</label>
                <p className="text-gray-900">{formatDate(vulnerability.dateFound)}</p>
              </div>

              {vulnerability.affectedAsset && (
                <div>
                  <label className="text-sm font-semibold text-gray-600">Affected Asset</label>
                  <p className="text-gray-900">{vulnerability.affectedAsset}</p>
                </div>
              )}

              <div>
                <label className="text-sm font-semibold text-gray-600">Description</label>
                <p className="text-gray-900 whitespace-pre-wrap">{vulnerability.description}</p>
              </div>
            </div>
          </div>

          {/* Remediation */}
          {vulnerability.mitigation && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h2 className="text-xl font-bold text-blue-900 mb-4">
                Remediation Steps
              </h2>
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-800 whitespace-pre-wrap">{vulnerability.mitigation}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

