import { BrowserRouter, Route, Routes } from "react-router-dom";
import { FakestoreDetails } from "./fakestoreDetails";
import { FakestoreHome } from "./fakestoreHome";
import { FakestoreProducts } from "./fakestoreProduct";
import "./fakestore.css";
import { FakestoreSearch } from "./fakestoreSerach";

export function FakestoreIndex() {
  return (
    <div className="container-fluid p-2">
      <BrowserRouter>
        <header className="d-flex justify-content-between p-2 border bg-light-subtle gap-2 align-items-center navbar">
          <div className="fw-bold">FakeStore </div>
          <div>
            <form action="/search" className="input-group w-100">
              <input
                type="text"
                name="search"
                className="form-control"
                placeholder="Search Product"
              />

              <button
                className="btn btn-outline-secondary bi bi-search"
                type="submit"
              ></button>
            </form>
          </div>
          <div className="d-flex gap-3 align-items-center">
            <div className="bi bi-cart2 fs-4 me-2"></div>
            <div className="btn btn-danger">SingOut</div>
          </div>
        </header>
        <section className="mt-3">
          <Routes>
            <Route path="/" element={<FakestoreHome />} />
            <Route path="products/:category" element={<FakestoreProducts />}>
              <Route path="details/:id" element={<FakestoreDetails />} />
            </Route>
            <Route path="/search" element={<FakestoreSearch />} />
            <Route path="*" element={<h1>404 Not Found</h1>} />
          </Routes>
        </section>
      </BrowserRouter>
    </div>
  );
}
