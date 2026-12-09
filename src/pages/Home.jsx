import { useEffect, useState } from "react";
import { Link } from "react-router";
import RestaurantCard from "../components/RestaurantCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { getRestaurants } from "../services/api";


export default function Home() {
    const [restaurants, setRestaurants]= useState([]);
    const [loading, setLoading]= useState(true);
    const [error, setError]= useState(false);

    async function loadRestaurants() {
        setLoading(true);
        setError(false);

        try {
            const data= await getRestaurants();
            setRestaurants(data);
            
        } catch (err) {
            setError("impossible de charger les restaurants.");
            
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadRestaurants();
    }, []);

  return (
   <>
   <div className="page-header">
        <h1>Nos restaurants</h1>
        <Link to="/ajouter" className="btn">+ Ajouter un restaurant</Link>
      </div>
      <p className="subtitle">Choisissez un restaurant pour voir ses détails.</p>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} onRetry={loadRestaurants} />}
      {!loading && !error &&
        restaurants.map((r) => (
          <RestaurantCard key={r.id} id={r.id} nom={r.nom} specialite={r.specialite} />
        ))}
   
   </>
  );
}


