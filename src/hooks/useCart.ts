import { useState, useEffect, useMemo } from 'react';
import type { Dish, CartItem, DeliveryType } from '../types/restaurant';

// Costo estándar de delivery para la zona (en soles)
const DEFAULT_DELIVERY_FEE = 4.00;
const STORAGE_KEY = 'el_chino_marino_cart';

export function useCart() {
  // Inicializamos el carrito leyendo de localStorage para no perder el pedido si el cliente recarga
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      // Si el navegador bloquea storage (ej. modo incógnito estricto), arrancamos vacío
      return [];
    }
  });

  // Modalidad por defecto: delivery a domicilio
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('delivery');

  // Cada vez que cambia el carrito, sincronizamos con el almacenamiento del celular
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn('No se pudo guardar el carrito en almacenamiento local:', err);
    }
  }, [items]);

  // Agregar un plato al carrito
  const addToCart = (dish: Dish) => {
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.dish.id === dish.id);

      if (existingIndex > -1) {
        // Ya estaba en la lista: solo incrementamos la cantidad en 1
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }

      // Plato nuevo: lo agregamos con cantidad 1
      return [...prevItems, { dish, quantity: 1, notes: '' }];
    });
  };

  // Modificar cantidad (+1 o -1). Si baja a 0, se remueve automáticamente
  const updateQuantity = (dishId: string, delta: number) => {
    setItems((prevItems) => {
      return prevItems
        .map((item) => {
          if (item.dish.id === dishId) {
            const newQuantity = item.quantity + delta;
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // Eliminar un plato por completo sin importar cuántos tenía
  const removeFromCart = (dishId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.dish.id !== dishId));
  };

  // Guardar notas del cliente para un plato (ej: "Sin cebolla", "Bastante crema")
  const updateItemNotes = (dishId: string, notes: string) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.dish.id === dishId ? { ...item, notes } : item
      )
    );
  };

  // Vaciar el carrito tras confirmar pedido
  const clearCart = () => {
    setItems([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignorar fallo de storage al limpiar
    }
  };

  // Cálculos derivados memoizados para rendimiento óptimo
  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.dish.price * item.quantity, 0),
    [items]
  );

  // Si retira en carretilla, el delivery es S/ 0.00
  const deliveryFee = deliveryType === 'delivery' ? DEFAULT_DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  return {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    total,
    deliveryType,
    setDeliveryType,
    addToCart,
    updateQuantity,
    removeFromCart,
    updateItemNotes,
    clearCart,
  };
}
