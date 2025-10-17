const KEY = 'sports_cart_v1'

export function readCart(){
  try{
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function writeCart(items){
  localStorage.setItem(KEY, JSON.stringify(items))
}

export function addToCart(item){
  const items = readCart()
  const existing = items.find(i => i.id === item.id)
  if (existing){
    existing.quantity = (existing.quantity || 1) + (item.quantity || 1)
  } else {
    items.push({ ...item, quantity: item.quantity || 1 })
  }
  writeCart(items)
  return items
}

export function removeFromCart(id){
  const items = readCart().filter(i => i.id !== id)
  writeCart(items)
  return items
}

export function updateQuantity(id, qty){
  const items = readCart()
  const it = items.find(i => i.id === id)
  if (!it) return items
  it.quantity = Math.max(1, qty)
  writeCart(items)
  return items
}

export function clearCart(){
  writeCart([])
}

export function cartTotal(){
  const items = readCart()
  return items.reduce((sum,i) => sum + (i.price || 0) * (i.quantity || 1), 0)
}

const api = { readCart, writeCart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal }

export default api
