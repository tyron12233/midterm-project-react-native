import axios from 'axios';
import uuid from 'react-native-uuid';
import { Job } from '../types/job';

const API_URL = 'https://empllo.com/api/v1';

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

export const fetchJobs = async (): Promise<Job[]> => {
  try {
    // Adding a timeout to fail fast if network issues
    const response = await axios.get(API_URL, { timeout: 10000 });
    
    // The API structure might be { jobs: [...] } or just [...]
    // Since I can't verify, I'll assume it returns an object with a 'jobs' array or similar.
    // Based on common patterns for job APIs, let's look for a data array.
    // If the API returns directly an array, use that.
    
    const data = response.data;
    let jobList: any[] = [];

    if (Array.isArray(data)) {
      jobList = data;
    } else if (data.jobs && Array.isArray(data.jobs)) {
      jobList = data.jobs;
    } else if (data.data && Array.isArray(data.data)) {
        jobList = data.data;
    } else {
        // Fallback or empty if structure is unexpected
        console.warn('Unexpected API response structure:', data);
        return [];
    }

    return jobList.map((job: any) => ({
      id: uuid.v4().toString(), // Generate UUID
      title: job.title || 'No Title',
      companyName: job.company_name || job.companyName || 'Unknown Company', // Handling potential snake_case or camelCase
      location: job.location || job.job_location || 'Remote',
      salary: job.salary || job.salary_range || 'Not disclosed',
      description: stripHtml(
        job.description ||
          job.job_description ||
          job.short_description ||
          job.summary ||
          '',
      ),
      jobUrl: job.url || job.job_url || '',
      // Add other relevant fields
    }));
  } catch (error) {
    console.error('Error fetching jobs:', error);
    // Return empty array or throw, depending on preference. 
    // For this assignment, empty array + log is safer to keep app running.
    return [];
  }
};
