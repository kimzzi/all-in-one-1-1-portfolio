import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router';
import { AuthProvider } from './hooks/useAuth';
import AuthGate from './components/AuthGate';
import Layout from './components/Layout';
import ActivityDetail from './pages/ActivityDetail';
import ActivityEditor from './pages/ActivityEditor';
import ActivityList from './pages/ActivityList';
import Guide from './pages/Guide';
import Home from './pages/Home';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import './style.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="guide" element={<Guide />} />
            <Route element={<AuthGate />}>
              <Route path="activities" element={<ActivityList />} />
              <Route path="activities/new" element={<ActivityEditor mode="new" />} />
              <Route path="activities/:activityId" element={<ActivityDetail />} />
              <Route path="activities/:activityId/edit" element={<ActivityEditor mode="edit" />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </HashRouter>
  </StrictMode>,
);
