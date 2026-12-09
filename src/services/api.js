const API_URL = "http://localhost:3000/restaurants";

export async function getRestaurants() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Impossible de charger les restaurants.");
  }

  return response.json();
}
export async function getRestaurantById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Impossible de charger ce restaurant.");
  }

  return response.json();
}
export async function addRestaurant(restaurant) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(restaurant)
  });

  if (!response.ok) {
    throw new Error("Impossible d'ajouter le restaurant.");
  }

  return response.json();
}