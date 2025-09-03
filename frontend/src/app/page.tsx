'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchProperties } from '../redux/features/propertySlice';
import PropertyCard from '../components/PropertyCard';

export default function Home() {
  const dispatch = useAppDispatch();
  const { properties, loading, error } = useAppSelector(state => state.property);
  const [searchLocation, setSearchLocation] = useState('All Main Locations');
  const [searchStatus, setSearchStatus] = useState('All Status');
  const [searchType, setSearchType] = useState('All Types');

  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  const handleSearch = () => {
    // Redirect to search page with location parameter
    if (searchLocation !== 'All Main Locations') {
      window.location.href = `/search?location=${encodeURIComponent(searchLocation)}`;
    } else {
      // If no specific location is selected, just reload the homepage
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-gray-800">Real Estate</div>
          <Link 
            href="/admin" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
          >
            Add Property
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[500px] bg-gray-100">
        <div className="absolute inset-0 bg-cover bg-center" style={{ 
          backgroundImage: `url('/properties/property7.jpg')`,
          filter: 'brightness(0.7)'
        }}></div>
        
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Looking To Buy or Rent a Property?
          </h1>
          <p className="text-2xl md:text-3xl text-white mb-8">
            Find Your Dream Home
          </p>
          
          {/* Search Bar */}
          <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg p-2">
            <div className="flex flex-col md:flex-row">
              <div className="flex-1 p-2">
                <select 
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                >
                  <option>All Main Locations</option>
                  <option>Colombo</option>
                  <option>Kandy</option>
                  <option>Galle</option>
                  <option>Pinecrest</option>
                  <option>Coral Gables</option>
                  <option>Merrick</option>
                </select>
              </div>
              
              <div className="flex-1 p-2">
                <select 
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={searchStatus}
                  onChange={(e) => setSearchStatus(e.target.value)}
                >
                  <option>All Status</option>
                  <option>For Sale</option>
                  <option>For Rent</option>
                </select>
              </div>
              
              <div className="flex-1 p-2">
                <select 
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                >
                  <option>All Types</option>
                  <option>Single Family</option>
                  <option>Villa</option>
                </select>
              </div>
              
              <div className="p-2">
                <button 
                  onClick={handleSearch}
                  className="w-full md:w-auto bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition-colors flex items-center justify-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Listings */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
              <p className="mt-2 text-gray-600">Loading properties...</p>
            </div>
          ) : error ? (
            <div className="text-center py-10">
              <p className="text-red-500">{error}</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              
              {/* Pagination */}
              <div className="mt-12 flex justify-center">
                <nav className="inline-flex rounded-md shadow">
                  <button className="px-3 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    &lt;
                  </button>
                  <button className="px-3 py-2 border-t border-b border-gray-300 bg-blue-500 text-sm font-medium text-white">
                    1
                  </button>
                  <button className="px-3 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    2
                  </button>
                  <button className="px-3 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    3
                  </button>
                  <button className="px-3 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    4
                  </button>
                  <button className="px-3 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    &gt;
                  </button>
                </nav>
              </div>
              
              <div className="text-center mt-4 text-sm text-gray-500">
                Total 60 items
              </div>
            </>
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
