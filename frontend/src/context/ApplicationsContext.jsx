import { createContext, useContext, useState } from 'react';
import { mockApplications } from '../data/dashboardData';

const ApplicationsContext = createContext(null);

export function ApplicationsProvider({ children }) {
  const [applications, setApplications] = useState(() => [...mockApplications]);

  const addApplication = (formData) => {
    const newApp = {
      ...formData,
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? `app-${crypto.randomUUID()}`
          : `app-${Date.now()}`,
    };
    setApplications((prev) => [newApp, ...prev]);
    return newApp;
  };

  const updateApplication = (id, formData) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...formData } : app))
    );
  };

  const updateApplicationStatus = (id, status) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
  };

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  return (
    <ApplicationsContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        updateApplicationStatus,
        deleteApplication,
      }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationsContext);
  if (!context) {
    throw new Error(
      'useApplications must be used within an ApplicationsProvider'
    );
  }
  return context;
}
