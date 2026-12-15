import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';
import { CustomCursor } from './CustomCursor';
import { ScrollToTop } from './ScrollToTop';
import { ParallaxController } from './ParallaxController';
import { InteractionController } from './InteractionController';
import './AppLayout.scss';

export function AppLayout() {
  return (
    <div className="app-shell test8-adapt">
      <ScrollProgress />
      <ScrollToTop />
      <CustomCursor />
      <ParallaxController />
      <InteractionController />
      <Header />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
