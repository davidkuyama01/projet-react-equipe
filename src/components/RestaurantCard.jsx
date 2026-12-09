import { Link } from "react-router"

export default function RestaurantCard({ id, nom, specialite }) {
  return (
    <article className='restaurant-item'>
    <div>
        <h2>{nom}</h2>
        <p>{specialite}</p>
    </div>
    <Link to={`/restaurants/${id}`} className='details-link'>
      Voir les détails →
    </Link>
    </article>
  )
}
