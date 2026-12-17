import { createContext, useContext, useState } from 'react';
import {
  mockApplications,
  mockFollowUps,
  mockInterviews,
} from '../data/dashboardData';

const ApplicationsContext = createContext(null);

function generateId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}`;
}

export function ApplicationsProvider({ children }) {
  const [applications, setApplications] = useState(() => [...mockApplications]);
  const [interviews, setInterviews] = useState(() => [...mockInterviews]);
  const [followUps, setFollowUps] = useState(() => [...mockFollowUps]);

  // Application CRUD
  const addApplication = (formData) => {
    const newApp = {
      ...formData,
      id: generateId('app'),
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
    setInterviews((prev) => prev.filter((item) => item.applicationId !== id));
    setFollowUps((prev) => prev.filter((item) => item.applicationId !== id));
  };

  // Interview CRUD
  const addInterview = (applicationId, data) => {
    const newInterview = {
      id: generateId('int'),
      applicationId,
      ...data,
    };
    setInterviews((prev) => [...prev, newInterview]);
    return newInterview;
  };

  const updateInterview = (id, data) => {
    setInterviews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item))
    );
  };

  const deleteInterview = (id) => {
    setInterviews((prev) => prev.filter((item) => item.id !== id));
  };

  // Follow-up CRUD
  const addFollowUp = (applicationId, data) => {
    const newFollowUp = {
      id: generateId('fu'),
      applicationId,
      isCompleted: false,
      ...data,
    };
    setFollowUps((prev) => [...prev, newFollowUp]);
    return newFollowUp;
  };

  const updateFollowUp = (id, data) => {
    setFollowUps((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item))
    );
  };

  const toggleFollowUp = (id) => {
    setFollowUps((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  const deleteFollowUp = (id) => {
    setFollowUps((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ApplicationsContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        updateApplicationStatus,
        deleteApplication,
        interviews,
        addInterview,
        updateInterview,
        deleteInterview,
        followUps,
        addFollowUp,
        updateFollowUp,
        toggleFollowUp,
        deleteFollowUp,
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
