export interface Category {
  _id: string;
  name: string;
  slug?: string;
  image?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Subcategory {
  _id: string;
  name: string;
  slug?: string;
  category?: string; 
}
