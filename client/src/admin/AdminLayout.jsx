import { Outlet, Link, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "active bg-dark text-white" : "text-dark";

  return (
    <div className="d-flex min-vh-100">
      {/* Sidebar */}
      <aside className="border-end bg-light" style={{ width: "260px" }}>
        <div className="p-4 border-bottom">
          <h5 className="mb-0 fw-bold">Admin Panel</h5>
          <small className="text-muted">Watch Store</small>
        </div>

        <ul className="nav flex-column p-3 gap-1">
          <li className="nav-item">
            <Link
              to="/admin"
              className={`nav-link rounded ${isActive("/admin")}`}
            >
              Dashboard
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/admin/add-product"
              className={`nav-link rounded ${isActive("/admin/add-product")}`}
            >
              Add Product
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/admin/products"
              className={`nav-link rounded ${isActive("/admin/products")}`}
            >
              All Products
            </Link>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-grow-1 bg-white">
        <div className="container-fluid p-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
