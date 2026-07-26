import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ScrollTop from '../components/common/ScrollTop';
import Loading from '../components/common/Loading';
import AOS from 'aos';

const MainLayout = () => {
  const { pathname } = useLocation();

  // Scroll to top on page transition
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Re-init AOS animations on route transitions
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
    });
    AOS.refresh();
  }, [pathname]);

  return (
    <>
      <Loading />
      <Navbar />
      <main className="main" style={{ marginTop: '90px' }}>
        <Outlet />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
};

export default MainLayout;
