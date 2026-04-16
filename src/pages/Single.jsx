import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Single = () => {
  const { store, dispatch } = useGlobalReducer();
  const { type, uid } = useParams();

  useEffect(() => {
    if (!type || !uid) return;

    const loadDetails = async () => {
      dispatch({ type: "details_loading", payload: { type, uid } });

      try {
        const res = await fetch(`https://www.swapi.tech/api/${type}/${uid}`);
        const json = await res.json();
        dispatch({ type: "details_success", payload: json.result });
      } catch (e) {
        dispatch({ type: "details_error", payload: e.message });
      }
    };

    loadDetails();
  }, [type, uid, dispatch]);

  const { loading, error, data } = store.details;
  const props = data?.properties;

  const imgFolder =
    type === "people" ? "characters" :
    type === "vehicles" ? "vehicles" :
    "planets";

  const imgUrl = `https://starwars-visualguide.com/assets/img/${imgFolder}/${uid}.jpg`;

  const fav = props?.name ? { id: `${type}-${uid}`, type, uid, name: props.name } : null;
  const isFav = fav ? store.favorites.some(f => f.id === fav.id) : false;

  if (loading) return <div className="container mt-4 alert alert-info">Loading...</div>;
  if (error) return <div className="container mt-4 alert alert-danger">{error}</div>;
  if (!props) return <div className="container mt-4 alert alert-warning">No data found.</div>;

  const show = (v) => (v === undefined || v === null || v === "" ? "n/a" : String(v));

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between mb-3">
        <Link to="/" className="btn btn-outline-primary">← Back home</Link>

        {fav && (
          <button
            className={`btn ${isFav ? "btn-warning" : "btn-outline-warning"}`}
            onClick={() => dispatch({ type: "toggle_favorite", payload: fav })}
          >
            ♥
          </button>
        )}
      </div>

      <div className="row">
        <div className="col-md-6">
          <img
            src={imgUrl}
            className="img-fluid"
            style={{ height: "360px", objectFit: "cover", width: "100%" }}
            onError={(e) => {
              e.currentTarget.src = "https://starwars-visualguide.com/assets/img/placeholder.jpg";
            }}
          />
        </div>

        <div className="col-md-6 text-center">
          <h1 className="fw-bold">{props.name}</h1>
          <p className="lead">{data?.description || "No description available."}</p>
        </div>
      </div>

      <hr className="border border-danger border-2 opacity-100 my-4" />

      <div className="row text-center text-danger">
        {type === "people" && (
          <>
            <div className="col"><h5>Name</h5><p>{show(props.name)}</p></div>
            <div className="col"><h5>Birth Year</h5><p>{show(props.birth_year)}</p></div>
            <div className="col"><h5>Gender</h5><p>{show(props.gender)}</p></div>
            <div className="col"><h5>Height</h5><p>{show(props.height)}</p></div>
            <div className="col"><h5>Skin Color</h5><p>{show(props.skin_color)}</p></div>
            <div className="col"><h5>Eye Color</h5><p>{show(props.eye_color)}</p></div>
          </>
        )}

        {type === "planets" && (
          <>
            <div className="col"><h5>Name</h5><p>{show(props.name)}</p></div>
            <div className="col"><h5>Climate</h5><p>{show(props.climate)}</p></div>
            <div className="col"><h5>Population</h5><p>{show(props.population)}</p></div>
            <div className="col"><h5>Terrain</h5><p>{show(props.terrain)}</p></div>
            <div className="col"><h5>Diameter</h5><p>{show(props.diameter)}</p></div>
            <div className="col"><h5>Gravity</h5><p>{show(props.gravity)}</p></div>
          </>
        )}

        {type === "vehicles" && (
          <>
            <div className="col"><h5>Name</h5><p>{show(props.name)}</p></div>
            <div className="col"><h5>Model</h5><p>{show(props.model)}</p></div>
            <div className="col"><h5>Vehicle Class</h5><p>{show(props.vehicle_class)}</p></div>
            <div className="col"><h5>Manufacturer</h5><p>{show(props.manufacturer)}</p></div>
            <div className="col"><h5>Cost</h5><p>{show(props.cost_in_credits)}</p></div>
            <div className="col"><h5>Crew</h5><p>{show(props.crew)}</p></div>
          </>
        )}
      </div>
    </div>
  );
};