import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Home = () => {
  const { store, actions } = useGlobalReducer();

  // 👉 El componente NO hace fetch
  // 👉 El componente NO usa dispatch
  // 👉 Solo pide acciones
  useEffect(() => {
    actions.loadHomeData();
  }, []);

  const renderSection = (title, items, type, imgFolder) => (
    <section id={title.toLowerCase()} className="mb-5">
      <h2 className="text-danger section-title mb-3">{title}</h2>

      <div className="d-flex overflow-auto pb-2 scroll-section">
        {items.map((item) => {
          const fav = {
            id: `${type}-${item.uid}`,
            type,
            uid: item.uid,
            name: item.name
          };

          const isFav = store.favorites.some((f) => f.id === fav.id);
          const imgUrl = `https://starwars-visualguide.com/assets/img/${imgFolder}/${item.uid}.jpg`;

          return (
            <div className="card item-card me-3 flex-shrink-0" style={{ minWidth: "18rem" }} key={fav.id}>
              <div
                style={{
                  width: "100%",
                  height: "200px",
                  backgroundColor: "#e0e0e0",
                  position: "relative",
                  overflow: "hidden"
                }}
              >
                <img
                  src={imgUrl}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0,
                    transition: "opacity 0.3s ease"
                  }}
                  onLoad={(e) => {
                    e.currentTarget.style.opacity = 1;
                  }}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://starwars-visualguide.com/assets/img/placeholder.jpg";
                    e.currentTarget.style.opacity = 1;
                  }}
                />
              </div>

              <div className="card-body d-flex flex-column justify-content-between">
                <h5 className="card-title">{item.name}</h5>

                <div className="d-flex justify-content-between">
                  <Link
                    to={`/details/${type}/${item.uid}`}
                    className="btn btn-outline-primary"
                  >
                    Learn more!
                  </Link>

                  <button
                    className={`btn ${
                      isFav ? "btn-warning" : "btn-outline-warning"
                    }`}
                    onClick={() => actions.toggleFavorite(fav)}
                    title={
                      isFav ? "Remove from favorites" : "Add to favorites"
                    }
                  >
                    ♥
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="page-home container py-4">
      <div className="row gy-4">
        <aside className="col-lg-3">
          <div className="card sidebar-card h-100">
            <div className="card-body">
              <h3 className="card-title text-danger mb-3">Browse Databank</h3>
              <p className="text-muted">Browse</p>
              <ul className="nav flex-column">
                {[
                  { label: "Characters", target: "characters" },
                  { label: "Vehicles", target: "vehicles" },
                  { label: "Planets", target: "planets" }
                ].map((item) => (
                  <li className="nav-item mb-2" key={item.target}>
                    <a href={`#${item.target}`} className="nav-link sidebar-button">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <main className="col-lg-9">
          {renderSection("Characters", store.people, "people", "characters")}
          {renderSection("Vehicles", store.vehicles, "vehicles", "vehicles")}
          {renderSection("Planets", store.planets, "planets", "planets")}
        </main>
      </div>
    </div>
  );
};
