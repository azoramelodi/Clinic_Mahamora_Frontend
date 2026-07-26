import React, { useState, useEffect } from 'react';

const ScrollTop = () => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const toggleActive = () => {
      if (window.scrollY > 100) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    window.addEventListener('scroll', toggleActive);
    toggleActive(); // Initial check

    return () => {
      window.removeEventListener('scroll', toggleActive);
    };
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <a
      href="#!"
      onClick={scrollToTop}
      className={`scroll-top d-flex align-items-center justify-content-center ${active ? 'active' : ''}`}
      aria-label="Scroll to top"
    >
      <i className="bi bi-arrow-up-short"></i>
    </a>
  );
};

export default ScrollTop;
