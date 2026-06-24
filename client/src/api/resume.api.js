import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export const uploadResume = (file, token) => {
  const formData = new FormData();

  formData.append("resume", file);

  return API.post(
    "/resume/upload",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
};

export const analyzeResume = (
  resumeId,
  token
) =>
  API.post(
    `/resume/${resumeId}/analyze`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

export const getMyResumes = (token) =>
  API.get("/resume/me", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });