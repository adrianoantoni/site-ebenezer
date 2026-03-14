import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { ContentProvider } from './context/ContentContext';
import { NotificationProvider } from './context/NotificationContext';
import { AppRoutes } from './routes/AppRoutes';

const App: React.FC = () => {
  return (
    <NotificationProvider>
      <AuthProvider>
        <SettingsProvider>
          <ContentProvider>
            <Router>
              <AppRoutes />
            </Router>
          </ContentProvider>
        </SettingsProvider>
      </AuthProvider>
    </NotificationProvider>
  );
};

export default App;
