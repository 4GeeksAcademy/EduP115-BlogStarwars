// src/store.js
export const initialStore = () => {
  return {
    people: [],
    vehicles: [],
    planets: [],
    favorites: [],
    details: {
      type: null,
      uid: null,
      data: null,
      loading: false,
      error: null
    }
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_people":
      return { ...store, people: action.payload };

    case "set_vehicles":
      return { ...store, vehicles: action.payload };

    case "set_planets":
      return { ...store, planets: action.payload };

    case "toggle_favorite": {
      const fav = action.payload;
      const exists = store.favorites.some((f) => f.id === fav.id);
      return {
        ...store,
        favorites: exists
          ? store.favorites.filter((f) => f.id !== fav.id)
          : [...store.favorites, fav]
      };
    }

    case "remove_favorite": {
      const id = action.payload;
      return { ...store, favorites: store.favorites.filter((f) => f.id !== id) };
    }

    case "details_loading":
      return {
        ...store,
        details: {
          ...store.details,
          loading: true,
          error: null,
          type: action.payload?.type ?? store.details.type,
          uid: action.payload?.uid ?? store.details.uid
        }
      };

    case "details_success":
      return {
        ...store,
        details: {
          ...store.details,
          loading: false,
          error: null,
          data: action.payload
        }
      };

    case "details_error":
      return {
        ...store,
        details: {
          ...store.details,
          loading: false,
          error: action.payload ?? "Error loading details"
        }
      };

    default:
      return store;
  }
}