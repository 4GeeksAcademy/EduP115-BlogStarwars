export default class Actions {
  constructor(store, dispatch) {
    this.store = store;
    this.dispatch = dispatch;
  }

  async loadHomeData() {
    const [p, v, pl] = await Promise.all([
      fetch("https://www.swapi.tech/api/people").then((r) => r.json()),
      fetch("https://www.swapi.tech/api/vehicles").then((r) => r.json()),
      fetch("https://www.swapi.tech/api/planets").then((r) => r.json())
    ]);

    this.dispatch({ type: "set_people", payload: p.results });
    this.dispatch({ type: "set_vehicles", payload: v.results });
    this.dispatch({ type: "set_planets", payload: pl.results });
  }

  toggleFavorite(fav) {
    this.dispatch({ type: "toggle_favorite", payload: fav });
  }

  removeFavorite(id) {
    this.dispatch({ type: "remove_favorite", payload: id });
  }

  async loadDetails(type, uid) {
    this.dispatch({ type: "details_loading", payload: { type, uid } });

    try {
      const res = await fetch(`https://www.swapi.tech/api/${type}/${uid}`);
      const json = await res.json();
      this.dispatch({ type: "details_success", payload: json.result });
    } catch (e) {
      this.dispatch({ type: "details_error", payload: e.message });
    }
  }
}