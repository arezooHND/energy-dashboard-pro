import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "/api",
});

export const getEnergyStats = async () => {
  const res = await api.get("/energy");
  return res.data;
};
  
