import React, { createContext, useContext, useMemo, useState, useEffect } from 'react'

const CartContext = createContext(null)

export function CartProvider({children}){
  const [items, setItems] = useState(()=>{
    try{
      const saved = localStorage.getItem('efood:cart')
      return saved ? JSON.parse(saved) : []
    }catch(e){ return [] }
  })
  const [delivery, setDelivery] = useState(null)
  const [payment, setPayment] = useState(null)
  const [orderId, setOrderId] = useState(null)

  useEffect(()=>{
    localStorage.setItem('efood:cart', JSON.stringify(items))
  }, [items])

  const addItem = (product) => {
    setItems(prev => {
      const i = prev.find(p => p.id === product.id)
      if(i){
        return prev.map(p => p.id===product.id ? {...p, qty: p.qty + 1} : p)
      }
      return [...prev, {...product, qty: 1}]
    })
  }

  const removeItem = (id) => setItems(prev => prev.filter(p => p.id !== id))
  const inc = (id) => setItems(prev => prev.map(p => p.id===id ? {...p, qty: p.qty+1} : p))
  const dec = (id) => setItems(prev => prev.map(p => p.id===id ? {...p, qty: Math.max(1, p.qty-1)} : p))
  const clear = () => setItems([])

  const total = items.reduce((acc, i) => acc + i.price * i.qty, 0)

  const value = useMemo(()=> ({
    items, addItem, removeItem, inc, dec, clear, total,
    delivery, setDelivery,
    payment, setPayment,
    orderId, setOrderId
  }), [items, total, delivery, payment, orderId])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
