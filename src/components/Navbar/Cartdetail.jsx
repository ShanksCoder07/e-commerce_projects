import styles from './cartdet.module.css'
import { useLocation, useNavigate } from 'react-router-dom'
import Nav from '../Navbar/Nav'

const Cartdetail = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const dummyCart = [
    { id: 1, name: "Modern Armchair", price: 249, qty: 2, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=150" },
    { id: 2, name: "Oak Bed Frame", price: 899, qty: 1, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=150" },
    { id: 3, name: "Minimal Lamp", price: 79, qty: 3, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=150" },
  ]

  const total = dummyCart.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <div className={styles.cartsection}>
      <Nav location={location.pathname} />

      <div className={styles.cartpage}>
        <h1>Your Cart</h1>

        <div className={styles.cartlist}>
          {dummyCart.map((item) => (
            <div key={item.id} className={styles.cartitem}>
              <img src={item.image} alt={item.name} className={styles.itemimg} />
              <div className={styles.iteminfo}>
                <h3>{item.name}</h3>
                <p>${item.price} each</p>
              </div>
              <div className={styles.qtycontrols}>
                <button>−</button>
                <span>{item.qty}</span>
                <button>+</button>
              </div>
              <div className={styles.itemtotal}>${item.price * item.qty}</div>
              <button className={styles.remove}>Remove</button>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <div className={styles.summaryrow}>
            <span>Subtotal</span>
            <span>${total}</span>
          </div>
          <div className={styles.summaryrow}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className={`${styles.summaryrow} ${styles.total}`}>
            <span>Total</span>
            <span>${total}</span>
          </div>
          <button className={styles.checkout}>Proceed to Checkout</button>
          <button className={styles.continue} onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cartdetail   