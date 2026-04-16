import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();

  return (
    <nav className="navbar navbar-dark bg-dark mb-3">
      <div className="container">
        {/* Logo / Home */}
        <Link to="/" className="navbar-brand mb-0 h1 text-decoration-none">
          <span
            style={{
              display: "inline-block",
              color: "#facc15",
              fontWeight: 900,
              letterSpacing: "0.2em",
              fontSize: "1.15rem",
              textTransform: "uppercase",
              textShadow: "0 0 12px rgba(250, 204, 21, 0.8), 0 0 30px rgba(255, 255, 255, 0.15)",
              padding: "6px 12px",
              border: "1px solid rgba(250, 204, 21, 0.35)",
              borderRadius: "8px",
            }}
          >
            Star Wars
          </span>
        </Link>

        {/* Favorites Dropdown */}
        <div className="dropdown">
          <button
            className="btn btn-outline-light dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Favorites <span className="badge bg-secondary ms-2">{store.favorites.length}</span>
          </button>

          <ul className="dropdown-menu dropdown-menu-end" style={{ minWidth: "280px" }}>
            {store.favorites.length === 0 ? (
              <li className="dropdown-item text-muted">No tienes favoritos</li>
            ) : (
              store.favorites.map((fav) => (
                <li key={fav.id} className="dropdown-item">
                  <div className="d-flex justify-content-between align-items-center">
                    {/* ir al details al hacer click */}
                    <Link
                      to={`/details/${fav.type}/${fav.uid}`}
                      className="text-decoration-none text-dark flex-grow-1 me-2"
                    >
                      {fav.name}
                    </Link>

                    {/* borrar favorito */}
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() =>
                        dispatch({ type: "remove_favorite", payload: fav.id })
                      }
                      title="Remove"
                    >
                      🗑
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
