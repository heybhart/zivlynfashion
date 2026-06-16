/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  price: number; // in INR (₹)
  category: 'necklaces' | 'earrings' | 'rings' | 'bangles' | 'sets';
  images: string[];
  description: string;
  materials: string;
  care: string;
  shipping: string;
  sku: string;
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  bestSeller?: boolean;
  popular?: boolean;
  newArrival?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}
