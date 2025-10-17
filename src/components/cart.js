import React, { useEffect, useState } from 'react'
import { readCart, removeFromCart, updateQuantity, clearCart, cartTotal, addToCart } from '../utils/cart-utils'
import './cart.css'
import { useNavigate } from 'react-router-dom'

export default function Cart(){
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const navigate = useNavigate()

  useEffect(() => { load() }, [])

  function load(){
    const v = readCart()
    setItems(v)
    setTotal(cartTotal())
  }

  function handleRemove(id){
    const ok = window.confirm('Remove this item from your cart?')
    if (!ok) return
    // find removed item for undo
    const current = readCart()
    const removed = current.find(i => i.id === id)
    removeFromCart(id)
    load()
    if (removed){
      setLastRemoved(removed)
      if (undoTimer) clearTimeout(undoTimer)
      const t = setTimeout(() => setLastRemoved(null), 5000)
      setUndoTimer(t)
    }
  }

  function handleQty(id, qty){
    updateQuantity(id, qty)
    load()
  }

  function handleClear(){
    clearCart()
    load()
  }

  function checkout(){
    // placeholder
    alert('Checkout placeholder — implement server integration')
    clearCart()
    navigate('/')
  }

  // undo state
  const [lastRemoved, setLastRemoved] = React.useState(null)
  const [undoTimer, setUndoTimer] = React.useState(null)

  function handleUndo(){
    if (!lastRemoved) return
    addToCart(lastRemoved)
    setLastRemoved(null)
    if (undoTimer) clearTimeout(undoTimer)
    load()
  }

  if (!items || items.length === 0) return (
    <div style={{padding:20}}>
      <h2>Your cart is empty</h2>
      {lastRemoved && (
        <div className="undo-banner">
          <span>Item removed</span>
          <button onClick={handleUndo}>Undo</button>
        </div>
      )}
    </div>
  )

  return (
    <div className="cart-wrap">
      <div className="cart-list">
          {lastRemoved && (
            <div className="undo-banner">
              <span>Item removed</span>
              <button onClick={handleUndo}>Undo</button>
            </div>
          )}
        {items.map(it => (
          <div className="cart-item" key={it.id}>
            <div className="cart-thumb"><img src={it.image} alt={it.name} /></div>
            <div className="cart-info">
              <h4>{it.name}</h4>
              <div className="price">${(it.price||0).toFixed(2)}</div>
              <div className="qty">
                <button onClick={() => handleQty(it.id, (it.quantity||1)-1)}>-</button>
                <input value={it.quantity||1} onChange={e => handleQty(it.id, Number(e.target.value)||1)} />
                <button onClick={() => handleQty(it.id, (it.quantity||1)+1)}>+</button>
              </div>
            </div>
            <div className="cart-actions">
              <button className="remove" onClick={() => handleRemove(it.id)}>Remove</button>
            </div>
          </div>
        ))}
        <div className="cart-summary">
          <div>Total: <strong>${total.toFixed(2)}</strong></div>
          <div className="cart-cta">
            <button onClick={handleClear} className="secondary">Clear</button>
            <button onClick={checkout}>Checkout</button>
          </div>
        </div>
      </div>
    </div>
  )
}
