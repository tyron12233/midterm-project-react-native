import React, { createContext, useContext, useState, useCallback } from "react";
import { Job } from "../types/job";

interface SavedJobsContextType {
  savedJobs: Job[];
  savedJobIds: Set<string>;
  toggleSaveJob: (job: Job) => void;
  removeJob: (jobId: string) => void;
  isJobSaved: (jobId: string) => boolean;
}

const SavedJobsContext = createContext<SavedJobsContextType | undefined>(
  undefined,
);

export const SavedJobsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<Set<string>>(new Set());

  const toggleSaveJob = useCallback((job: Job) => {
    setSavedJobIds((prev) => {
      const next = new Set(prev);
      if (next.has(job.id)) {
        next.delete(job.id);
        setSavedJobs((curr) => curr.filter((j) => j.id !== job.id));
      } else {
        next.add(job.id);
        setSavedJobs((curr) => [...curr, job]);
      }
      return next;
    });
  }, []);

  const removeJob = useCallback((jobId: string) => {
    setSavedJobIds((prev) => {
      const next = new Set(prev);
      next.delete(jobId);
      return next;
    });
    setSavedJobs((curr) => curr.filter((j) => j.id !== jobId));
  }, []);

  const isJobSaved = useCallback(
    (jobId: string) => {
      return savedJobIds.has(jobId);
    },
    [savedJobIds],
  );

  return (
    <SavedJobsContext.Provider
      value={{ savedJobs, savedJobIds, toggleSaveJob, removeJob, isJobSaved }}
    >
      {children}
    </SavedJobsContext.Provider>
  );
};

export const useSavedJobs = () => {
  const context = useContext(SavedJobsContext);
  if (!context) {
    throw new Error("useSavedJobs must be used within a SavedJobsProvider");
  }
  return context;
};
