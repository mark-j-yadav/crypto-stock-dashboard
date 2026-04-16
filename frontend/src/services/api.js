// src/services/api.js

import axios from "axios";

// 🔗 Backend Base URL
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 10000, // 10 sec safety
});

// 🔹 Market Data (Crypto + Stocks)
export const fetchMarketData = async () => {
  try {
    const res = await API.get("/market");
    return res.data;
  } catch (error) {
    console.error("Market API Error:", error.response?.data || error.message);
    return null; // 
  }
};

// 🔹 Chart Data
export const fetchChartData = async () => {
  try {
    const res = await API.get("/market/chart");
    return res.data;
  } catch (error) {
    console.error("Chart API Error:", error.response?.data || error.message);
    return []; // ❗ empty chart instead of crash
  }
};