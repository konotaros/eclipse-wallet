import React from 'react';

import AppProvider from './AppProvider';
import AppRoutes from './AppRoutes';
import ReactGA from 'react-ga4';
import { isExtension } from './utils/platform';

const App = () => {
  if (!isExtension()) {
    ReactGA.initialize(process.env.REACT_APP_GA_TRACKING_ID || '');
  }
  // Disallow rendering inside an iframe to prevent clickjacking.
  if (window.self !== window.top) {
    return null;
  }

  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
};

export default App;
