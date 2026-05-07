import styles from './SlideCard.module.css';

function SlideCard({ item }) {
  const { title, description, image, price } = item;

  return (
    <div className={styles.cardContainer}>
      <div 
        className={styles.background} 
        style={{ 
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 60%), url(${image})` 
        }} 
      />
      
      <div className={styles.contentOverlay}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.price}>${price}</p>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}

export default SlideCard;