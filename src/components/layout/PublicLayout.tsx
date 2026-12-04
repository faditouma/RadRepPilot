import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function PublicLayout() {
  return (
    <div className="v2-shell">
      <Navbar />
      <div className="v2-main">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
