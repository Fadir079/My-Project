import React from 'react'
import './home.css'
import img from './image/home.jpg'
import { Link } from 'react-router-dom'
import { addToCart } from '../utils/cart-utils'

import s1 from './image/s1.jpg'
import s2 from './image/s2.jpg'
import s3 from './image/s3.jpg'
import s4 from './image/s4.jpg'
import s6 from './image/s6.jpg'
import j1 from './image/j1.jpg'
import j2 from './image/j2.jpg'
import y1 from './image/y1.jpg'
import y2 from './image/y2.jpg'
import b1 from './image/b1.jpg'
import b2 from './image/b2.jpg'
import b3 from './image/b3.jpg'
// removed unused images

const products = [
  { id: '1', name: 'Running Shoes', price: 35.00, img: s6, details: 'Lightweight running shoes with breathable mesh.' },
  { id: '2', name: 'Sports Jersey', price: 15.30, img: j1, details: 'Moisture-wicking polyester jersey.' },
  { id: '3', name: 'Yoga Pants', price: 10.50, img: y2, details: 'Stretchy and comfortable yoga pants.' },
  { id: '4', name: 'Baseball Cap', price: 20.15, img: b1, details: 'Classic baseball cap with adjustable strap.' },
  { id: '5', name: 'Training Shorts', price: 18.00, img: s1, details: 'Quick-dry training shorts.' },
  { id: '6', name: 'Track Jacket', price: 45.00, img: s2, details: 'Lightweight track jacket for warmups.' },
  { id: '7', name: 'Compression Shirt', price: 22.50, img: j2, details: 'Supportive compression shirt.' },
  { id: '8', name: 'Yoga Mat', price: 30.00, img: y1, details: 'Non-slip yoga mat.' },
  { id: '9', name: 'Socks (3-pack)', price: 9.99, img: s3, details: 'Comfortable athletic socks.' },
  { id: '10', name: 'Sweatband', price: 4.50, img: b2, details: 'Absorbent head sweatband.' },
  { id: '11', name: 'Water Bottle', price: 12.00, img: b3, details: 'Insulated sports water bottle.' },
  { id: '12', name: 'Sports Bag', price: 55.00, img: s4, details: 'Durable gym duffel bag.' }
]

const Home = () => {
  return (
    <section id='home'>
      <div>
        <div className='shop'>
          <img src={img} alt='logo' className='img1' />
            <p className='h1'>Shop The Latest<br />
            Sports clothes<br />
            Discover Quality gear for your perfomance</p><br />
            <Link to="/product" className='btn'>Shop now</Link>
        </div>
        </div>
        <br />
            <h3 className='fp'>Featured Products</h3><br />
        <div className='feature'>
          {products.map(p => (
            <div className='card' key={p.id}>
              <div className='img'>
                <img src={p.img} alt={p.name} className='logo' />
              </div>
              <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
              <h3>${p.price.toFixed(2)}</h3>
              <p className='detail'>{p.details}</p>
              <button onClick={() => { addToCart({ id: p.id, name: p.name, price: p.price, image: p.img }); alert('Added to cart') }}>Add to cart</button>
            </div>
          ))}
        </div>
        </section>
  )
}

export default Home
