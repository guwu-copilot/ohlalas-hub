/**
 * API Client for Ohlalas Hub
 * Connects to ohlalas-api and aura-ai-bridge
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const CHAT_API_URL = process.env.NEXT_PUBLIC_CHAT_API_URL || 'http://localhost:3001';

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  compareAtPrice: string | null;
  asin: string;
  amazonUrl: string;
  primeEligible: boolean;
  category: string;
  specs: any;
  images: string[];
  rating: number | null;
  reviewCount: number | null;
  stockStatus: string;
  createdAt: string;
  updatedAt: string;
}

export interface Lead {
  id: string;
  email: string;
  discountCode: string;
  discountPercent: number;
}

export interface ChatMessage {
  message: string;
  sessionId: string;
  visitorId: string;
}

export interface ChatResponse {
  success: boolean;
  message: string;
  showProducts: boolean;
  products?: Product[];
  showEmailCapture: boolean;
  discountPercent?: number;
}

class ApiClient {
  /**
   * Products API
   */
  async getProducts(category?: string): Promise<{ success: boolean; products: Product[]; count: number }> {
    try {
      const url = category 
        ? `${API_URL}/api/products?category=${encodeURIComponent(category)}`
        : `${API_URL}/api/products`;
      
      const response = await fetch(url, {
        cache: 'no-store', // Always fetch fresh data for now
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return { success: false, products: [], count: 0 };
    }
  }

  async getProduct(slug: string): Promise<{ success: boolean; product: Product | null }> {
    try {
      const response = await fetch(`${API_URL}/api/products/slug/${slug}`, {
        cache: 'no-store',
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch product: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching product:', error);
      return { success: false, product: null };
    }
  }

  async searchProducts(query: string): Promise<{ success: boolean; products: Product[]; count: number }> {
    try {
      const response = await fetch(
        `${API_URL}/api/products/search?q=${encodeURIComponent(query)}`,
        { cache: 'no-store' }
      );
      
      if (!response.ok) {
        throw new Error(`Failed to search products: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error searching products:', error);
      return { success: false, products: [], count: 0 };
    }
  }

  /**
   * Leads API
   */
  async captureEmail(
    email: string,
    discountPercent: number = 15,
    source: string = 'website',
    visitorId?: string,
    sessionId?: string
  ): Promise<{ success: boolean; discountCode?: string; message?: string }> {
    try {
      const response = await fetch(`${API_URL}/api/leads/email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          discountPercent,
          source,
          visitorId,
          sessionId,
          optInMarketing: true,
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to capture email: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error capturing email:', error);
      return { success: false, message: 'Failed to capture email' };
    }
  }

  /**
   * Chat API
   */
  async sendChatMessage(
    message: string,
    sessionId: string,
    visitorId: string
  ): Promise<ChatResponse> {
    try {
      const response = await fetch(`${CHAT_API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          sessionId,
          visitorId,
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to send chat message: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error sending chat message:', error);
      return {
        success: false,
        message: 'Sorry, I encountered an error. Please try again.',
        showProducts: false,
        showEmailCapture: false,
      };
    }
  }

  /**
   * Health Checks
   */
  async checkApiHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${API_URL}/health`);
      const data = await response.json();
      return data.status === 'ok';
    } catch {
      return false;
    }
  }

  async checkChatApiHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${CHAT_API_URL}/health`);
      const data = await response.json();
      return data.status === 'ok';
    } catch {
      return false;
    }
  }
}

export const api = new ApiClient();
