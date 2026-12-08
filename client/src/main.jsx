import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import seo from './seo.json';
import { Home, Residential, Hotel, HOME, HOTEL } from './pages.jsx';
import './styles.css';
import { House } from "lucide-react";

function Meta() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = seo[pathname]?.title ?? 'Page not found';
    document.querySelector('meta[name=description]').content = seo[pathname]?.description ?? '';
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Meta />
    <header><Link to="/" className="logo">Suncoast</Link><nav><NavLink to={HOME}>Home solar</NavLink><NavLink to={HOTEL}>Hotel solar</NavLink></nav></header>
    <main><Routes>
      <Route path="/" element={<Home />} />
      <Route path={HOME} element={<Residential />} />
      <Route path={HOTEL} element={<Hotel />} />
      <Route path="*" element={<section><h1>Page not found</h1><Link to="/">Go to the homepage</Link></section>} />
    </Routes></main>
    <footer>Suncoast Energy Pvt. Ltd., Goa. <a href="mailto:info@suncoastenergy.in">info@suncoastenergy.in</a><br />Assignment preview. Please use dummy details only.</footer>
  </BrowserRouter>
);
