import axios from "axios";

// 👇 replace this baseURL with your backend URL
const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Mentor endpoints
export const getMentors = () => api.get("/mentors");
export const createMentor = (data: any) => api.post("/mentors", data);
export const updateMentor = (id: number, data: any) => api.put(`/mentors/${id}`, data);
export const deleteMentor = (id: number) => api.delete(`/mentors/${id}`);

// Seeker endpoints
export const getSeekers = () => api.get("/seekers");
export const createSeeker = (data: any) => api.post("/seekers", data);
export const updateSeeker = (id: number, data: any) => api.put(`/seekers/${id}`, data);
export const deleteSeeker = (id: number) => api.delete(`/seekers/${id}`);

// Matching endpoint
export const requestMatch = (seekerId: number) => api.post(`/match/${seekerId}`);

export default api;
