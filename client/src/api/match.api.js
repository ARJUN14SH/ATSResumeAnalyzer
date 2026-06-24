import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export const runMatch = (
  resumeId,
  token
) =>
  API.post(
    "/matches/run",
    { resumeId },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

export const getMatches = (token) =>
  API.get("/matches/jobs", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

export const getMatch = (
  jobId,
  token
) =>
  API.get(
    `/matches/jobs/${jobId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );