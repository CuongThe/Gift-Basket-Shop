import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('happybox_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('happybox_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity = 1) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item._id === product._id);
            if (existingItem) {
                const newQuantity = existingItem.quantity + quantity;
                if (newQuantity > product.stock) {
                    alert(`Rất tiếc! Chỉ còn ${product.stock} sản phẩm trong kho.`);
                    return prevItems;
                }
                return prevItems.map(item =>
                    item._id === product._id ? { ...item, quantity: newQuantity } : item);
            }

            if (quantity > product.stock) {
                alert(`Rất tiếc! Chỉ còn ${product.stock} sản phẩm trong kho.`);
                return prevItems;
            }
            return [...prevItems, { ...product, quantity }];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item._id !== productId));
    };

    const updateQuantity = (productId, amount) => {
        setCartItems(prevItems => prevItems.map(item => {
            if (item._id === productId) {
                const newQuantity = item.quantity + amount;

                if (newQuantity > item.stock) {
                    alert(`Rất tiếc! Chỉ còn ${item.stock} sản phẩm trong kho.`);
                    return item;
                }
                return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
            }
            return item;
        }));
    };

    const clearCart = () => setCartItems([]);

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => {
            const price = item.salePrice || item.originalPrice;
            return total + (price * item.quantity);
        }, 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount }}>
            {children}
        </CartContext.Provider>
    );
};