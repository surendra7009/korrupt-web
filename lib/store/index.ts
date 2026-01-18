import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    size: string;
    quantity: number;
}

export interface WishlistItem {
    id: number;
    name: string;
    price: number;
    image: string;
}

interface StoreState {
    // Cart
    cart: CartItem[];
    addToCart: (item: Omit<CartItem, 'quantity'>) => void;
    removeFromCart: (id: number, size: string) => void;
    updateQuantity: (id: number, size: string, quantity: number) => void;
    clearCart: () => void;

    // Wishlist
    wishlist: WishlistItem[];
    addToWishlist: (item: WishlistItem) => void;
    removeFromWishlist: (id: number) => void;
    isInWishlist: (id: number) => boolean;
}

export const useStore = create<StoreState>()(
    persist(
        (set, get) => ({
            // Cart state
            cart: [],

            addToCart: (item) => set((state) => {
                const existingItem = state.cart.find(
                    (i) => i.id === item.id && i.size === item.size
                );

                if (existingItem) {
                    return {
                        cart: state.cart.map((i) =>
                            i.id === item.id && i.size === item.size
                                ? { ...i, quantity: i.quantity + 1 }
                                : i
                        ),
                    };
                }

                return {
                    cart: [...state.cart, { ...item, quantity: 1 }],
                };
            }),

            removeFromCart: (id, size) => set((state) => ({
                cart: state.cart.filter((item) => !(item.id === id && item.size === size)),
            })),

            updateQuantity: (id, size, quantity) => set((state) => ({
                cart: state.cart.map((item) =>
                    item.id === id && item.size === size
                        ? { ...item, quantity: Math.max(0, quantity) }
                        : item
                ).filter((item) => item.quantity > 0),
            })),

            clearCart: () => set({ cart: [] }),

            // Wishlist state
            wishlist: [],

            addToWishlist: (item) => set((state) => {
                const exists = state.wishlist.some((i) => i.id === item.id);
                if (exists) return state;
                return { wishlist: [...state.wishlist, item] };
            }),

            removeFromWishlist: (id) => set((state) => ({
                wishlist: state.wishlist.filter((item) => item.id !== id),
            })),

            isInWishlist: (id) => {
                return get().wishlist.some((item) => item.id === id);
            },
        }),
        {
            name: 'korrupt-store',
        }
    )
);
