'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { fetchPropertyBySlug } from '../../../redux/features/propertySlice';
import Link from 'next/link';
import Image from 'next/image';

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const dispatch = useAppDispatch();
  const { property: selectedProperty, loading, error } = useAppSelector(state => state.property);

  useEffect(() => {
    if (slug) {
      dispatch(fetchPropertyBySlug(slug as string));
    }
  }, [dispatch, slug]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-gray-800">Real Estate</Link>
          <Link 
            href="/admin" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
          >
            Add Property
          </Link>
        </div>
      </header>

      {/* Property Detail */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
              <p className="mt-2 text-gray-600">Loading property details...</p>
            </div>
          ) : error ? (
            <div className="text-center py-10">
              <p className="text-red-500">{error}</p>
              <Link href="/" className="mt-4 inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors">
                Back to Home
              </Link>
            </div>
          ) : !selectedProperty ? (
            <div className="text-center py-10">
              <p className="text-gray-600">Property not found.</p>
              <Link href="/" className="mt-4 inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors">
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Property Image */}
              <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                <Image 
                  src={selectedProperty.image} 
                  alt={selectedProperty.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />
                <div className="absolute top-4 left-4">
                  <span className={`inline-block px-3 py-1 text-sm font-medium rounded ${selectedProperty.status === 'For Sale' ? 'bg-blue-500 text-white' : 'bg-green-500 text-white'}`}>
                    {selectedProperty.status}
                  </span>
                </div>
              </div>

              {/* Property Details */}
              <div>
                <div className="mb-6">
                  <Link href="/" className="text-blue-500 hover:underline mb-2 inline-block">
                    &larr; Back to all properties
                  </Link>
                  <h1 className="text-3xl font-bold text-gray-800 mt-2">{selectedProperty.title}</h1>
                  <p className="text-xl text-gray-600 mt-2">{selectedProperty.location}</p>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-2xl font-bold text-gray-800">LKR {Number(selectedProperty.price).toLocaleString()}</span>
                  </div>
                  <div className="flex space-x-4">
                    <div className="text-center">
                      <span className="block text-sm text-gray-500">Type</span>
                      <span className="font-medium">{selectedProperty.type}</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-sm text-gray-500">Area</span>
                      <span className="font-medium">{selectedProperty.area} sq ft</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">Description</h2>
                  <p className="text-gray-600 leading-relaxed">{selectedProperty.description}</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">Address</h2>
                  <p className="text-gray-600">{selectedProperty.address || `${selectedProperty.location}, Sri Lanka`}</p>
                </div>

                <div className="flex space-x-4">
                  <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-medium transition-colors">
                    Contact Agent
                  </button>
                  <button className="flex-1 bg-white hover:bg-gray-50 text-blue-500 border border-blue-500 py-3 px-6 rounded-lg font-medium transition-colors">
                    Schedule Viewing
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} Real Estate Dashboard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}