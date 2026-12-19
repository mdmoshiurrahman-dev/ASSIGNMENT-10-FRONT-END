import create from "zustand";

export interface ComparedProduct {
  id: string;
  name: string;
  price: number;
}

export interface CompareState {
  products: ComparedProduct[];
  addProduct: (product: ComparedProduct) => void;
  removeProduct: (id: string) => void;
  clearCompare: () => void;
}

export const useCompare = create<CompareState>((set) => ({
  products: [],
  addProduct: (product) =>
    set((state) => {
      if (state.products.length >= 3) {
        return state; // Max 3 products
      }
      if (state.products.some((p) => p.id === product.id)) {
        return state; // Already compared
      }
      return { products: [...state.products, product] };
    }),
  removeProduct: (id) =>
    set((state) => ({
      products: state.products.filter((product) => product.id !== id),
    })),
  clearCompare: () => set({ products: [] }),
}));