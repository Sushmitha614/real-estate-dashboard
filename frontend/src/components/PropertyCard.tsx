'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Property } from '../types/property';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { title, image, location, price, type, status, area, slug } = property;

  return (
    <div className="overflow-hidden rounded-lg shadow-md bg-white hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <div className="absolute top-2 left-2 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium z-10">
          {status}
        </div>
        <Link href={`/property/${slug}`}>
          <div className="relative h-48 w-full overflow-hidden">
            <Image 
              src={image} 
              alt={title}
              fill
              style={{ objectFit: 'cover' }}
              className="hover:scale-110 transition-transform duration-300"
            />
          </div>
        </Link>
      </div>
      
      <div className="p-4">
        <Link href={`/property/${slug}`}>
          <h3 className="text-lg font-semibold mb-1 hover:text-blue-600 transition-colors">{title}</h3>
        </Link>
        
        <div className="flex items-center text-gray-600 mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-sm">{location}</span>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-blue-600 font-bold">LKR {price.toLocaleString()}</span>
          <span className="text-sm text-gray-500">{type}</span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
          </svg>
          <span className="text-sm">{area} sq ft</span>
        </div>
      </div>
    </div>
  );
}