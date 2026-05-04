/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Category from "./pages/Category";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="w-full min-h-screen overflow-x-hidden font-sans text-[#1a1a1a] flex flex-col relative bg-[#f7f6f2]">
      <ScrollToTop />
      <Header />
      <main className={`flex-grow ${isHome ? "" : "pt-[52px]"}`}>
        <Outlet />
      </main>
      {!isHome && <Footer />}
    </div>
  );
}

export default function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="category/:name" element={<Category />} />
          <Route path="product/:id" element={<Product />} />
        </Route>
      </Routes>
    </Router>
  );
}
