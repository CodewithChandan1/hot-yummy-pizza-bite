export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price?: number;
  prices?: {
    regular: number;
    medium: number;
    large: number;
  };
  portionPrices?: {
    half: number;
    full: number;
  };
  piecePrices?: {
    small: { pieces: number; price: number };
    large: { pieces: number; price: number };
  };
}

export interface MenuCategory {
  id: number;
  name: string;
  image: string;
  items: MenuItem[];
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  description: string;
}

export declare const restaurantInfo: RestaurantInfo;
export declare const menuCategories: MenuCategory[];