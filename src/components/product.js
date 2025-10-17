import React from 'react'
import { useParams } from 'react-router-dom'
import { addToCart } from '../utils/cart-utils'

export default function ProductPage(){
  const { id } = useParams()

  if (id) {
    const priceMap = { '1':35.00, '2':15.30, '3':10.50, '4':20.15 }
    return (
      <div style={{padding:20}}>
        <h1>Product {id}</h1>
        <p>Details for product {id} go here.</p>
        <button onClick={() => { addToCart({ id, name:`Product ${id}`, price: priceMap[id] || 0 }); alert('Added to cart') }}>Add to cart</button>
      </div>
    )
  }

  return (
    <div style={{padding:20}}>
      <h1>Products</h1>
      <p>List of products. Click a product from the homepage to view details.</p>
    </div>
  )
}
