'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { searchPropertiesByLocation } from '../../redux/features/propertySlice';
import PropertyCard from '../../components/PropertyCard';
import Link from 'next/link';

export default function SearchPage() {
  const dispatch = useAppDispatch();
  const { properties, loading, error } = useAppSelector(state => state.property);
  const searchParams = useSearchParams();
  const location = searchParams.get('location') || '';

  useEffect(() => {
    if (location) {
      dispatch(searchPropertiesByLocation(location));
    }
  }, [dispatch, location]);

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

      {/* Search Results */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Search Results</h1>
            <p className="text-gray-600">
              {location ? `Properties in ${location}` : 'All Properties'}
            </p>
          </div>

          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
              <p className="mt-2 text-gray-600">Loading properties...</p>
            </div>
          ) : error ? (
            <div className="text-center py-10">
              <p className="text-red-500">{error}</p>
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-600">No properties found for this location. Try another search.</p>
              <Link href="/" className="mt-4 inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors">
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} Real Estate Dashboard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}