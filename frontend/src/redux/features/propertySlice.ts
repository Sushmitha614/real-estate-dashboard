import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { Property } from '../../types/property';

interface PropertyState {
  properties: Property[];
  property: Property | null;
  loading: boolean;
  error: string | null;
}

const initialState: PropertyState = {
  properties: [],
  property: null,
  loading: false,
  error: null,
};

// Sample data for development (will be replaced with API calls)
const sampleProperties: Property[] = [
  {
    id: '1',
    title: 'Single Home at Florida 5, Pinecrest',
    image: '/properties/property6.jpg',
    slug: 'single-home-florida-5-pinecrest',
    location: 'Pinecrest',
    description: 'Beautiful single family home in Pinecrest area with modern amenities.',
    price: 580000,
    type: 'Single Family',
    status: 'For Sale',
    area: 5000,
    address: 'Pinecrest, Miami-Dade County, Florida'
  },
  {
    id: '2',
    title: 'Villa in Coral Gables',
    image: '/properties/property7.jpg',
    slug: 'villa-coral-gables',
    location: 'Coral Gables',
    description: 'Luxurious villa in the heart of Coral Gables with swimming pool.',
    price: 825000,
    type: 'Villa',
    status: 'For Sale',
    area: 3500,
    address: 'Deering Bay Drive, Coral Gables, FL 33158, USA'
  },
  {
    id: '3',
    title: 'Home in Merrick Way',
    image: '/properties/property8.jpg',
    slug: 'home-merrick-way',
    location: 'Merrick',
    description: 'Modern home in Merrick Way with open floor plan and high ceilings.',
    price: 540000,
    type: 'Single Family',
    status: 'For Sale',
    area: 4300,
    address: 'Merrick Way, Miami, FL 33134, USA'
  },
];

// Async thunks for API calls
export const fetchProperties = createAsyncThunk(
  'properties/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      // For development, return sample data
      // In production: const response = await axios.get('/api/properties');
      // return response.data;
      return sampleProperties;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data || error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const fetchPropertyBySlug = createAsyncThunk(
  'properties/fetchBySlug',
  async (slug: string, { rejectWithValue }) => {
    try {
      // For development, return sample data
      // In production: const response = await axios.get(`/api/properties/${slug}`);
      // return response.data;
      const property = sampleProperties.find(p => p.slug === slug);
      if (!property) throw new Error('Property not found');
      return property;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data || error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

export const searchPropertiesByLocation = createAsyncThunk(
  'properties/searchByLocation',
  async (location: string, { rejectWithValue }) => {
    try {
      // For development, return filtered sample data
      // In production: const response = await axios.get(`/api/properties/search?location=${location}`);
      // return response.data;
      const filteredProperties = sampleProperties.filter(
        p => p.location.toLowerCase() === location.toLowerCase()
      );
      return filteredProperties;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data || error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

const propertySlice = createSlice({
  name: 'property',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all properties
      .addCase(fetchProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProperties.fulfilled, (state, action: PayloadAction<Property[]>) => {
        state.loading = false;
        state.properties = action.payload;
      })
      .addCase(fetchProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch property by slug
      .addCase(fetchPropertyBySlug.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPropertyBySlug.fulfilled, (state, action: PayloadAction<Property>) => {
        state.loading = false;
        state.property = action.payload;
      })
      .addCase(fetchPropertyBySlug.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Search properties by location
      .addCase(searchPropertiesByLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchPropertiesByLocation.fulfilled, (state, action: PayloadAction<Property[]>) => {
        state.loading = false;
        state.properties = action.payload;
      })
      .addCase(searchPropertiesByLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default propertySlice.reducer;