import { useNavigate, useParams } from 'react-router-dom'
import styles from './productdetail.module.css'
import product from '../../data/product'

const Productdetails = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  const products = product.find((item) => item.id === Number(id))

  if (!products) return <h2>Page not found</h2>

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.round(rating) ? styles.starFull : styles.starEmpty}>★</span>
    ))

  return (
    <div className={styles.carddetail}>
      <h3 onClick={() => navigate('/')}>← Back to products</h3>

      <div className={styles.content}>
        {/* Placeholder image area */}
        <div className={styles.imageWrapper}>
          <div className={styles.placeholder}>
            <span>{products.type}</span>
          </div>
        </div>

        <div className={styles.info}>
          <p className={styles.type}>{products.type}</p>
          <h1>{products.name}</h1>

          <div className={styles.rating}>
            {renderStars(products.rating)}
            <span className={styles.ratingNum}>{products.rating}</span>
          </div>


          <div className={styles.price}>₹{products.price}</div>

          <div className={styles.actions}>
            <button className={styles.addCart}>Add to Cart</button>
            <button className={styles.checkout}>Checkout</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Productdetails   