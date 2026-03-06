import React, { createContext, useContext, useState, useCallback } from "react";
import { Job } from "../types/job";

type Tab = "JobFinder" | "SavedJobs";

interface ApplicationFormParams {
  job: Job;
  from?: "JobFinder" | "SavedJobs";
}

interface NavigationContextType {
  currentTab: Tab;
  setCurrentTab: (tab: Tab) => void;
  modalParams: ApplicationFormParams | null;
  openApplicationForm: (params: ApplicationFormParams) => void;
  closeApplicationForm: () => void;
  selectedJob: Job | null;
  openJobDetails: (job: Job) => void;
  closeJobDetails: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(
  undefined,
);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currentTab, setCurrentTab] = useState<Tab>("JobFinder");
  const [modalParams, setModalParams] = useState<ApplicationFormParams | null>(
    null,
  );
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const openApplicationForm = useCallback((params: ApplicationFormParams) => {
    setModalParams(params);
  }, []);

  const closeApplicationForm = useCallback(() => {
    setModalParams(null);
  }, []);

  const openJobDetails = useCallback((job: Job) => {
    setSelectedJob(job);
  }, []);

  const closeJobDetails = useCallback(() => {
    setSelectedJob(null);
  }, []);

  return (
    <NavigationContext.Provider
      value={{
        currentTab,
        setCurrentTab,
        modalParams,
        openApplicationForm,
        closeApplicationForm,
        selectedJob,
        openJobDetails,
        closeJobDetails,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
};
