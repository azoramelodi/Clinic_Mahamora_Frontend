import React from 'react';
import AppRoutes from './routes/AppRoutes';

// Import CSS variables first, then vendor styles, and finally local globals
import './styles/variables.css';
import './styles/animations.css';

// Vendor CSS styles
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'aos/dist/aos.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

// Global styles adapted from template
import './styles/globals.css';

// Clean layout overrides
import './styles/clean-layout.css';

function App() {
  return <AppRoutes />;
}

export default App;
