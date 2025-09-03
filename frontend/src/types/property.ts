export interface Property {
  id?: string;
  title: string;
  image: string;
  slug: string;
  location: 'Colombo' | 'Kandy' | 'Galle' | 'Pinecrest' | 'Coral Gables' | 'Merrick';
  description: string;
  price: number;
  type: 'Single Family' | 'Villa';
  status: 'For Sale' | 'For Rent';
  area: number;
  address?: string;
}