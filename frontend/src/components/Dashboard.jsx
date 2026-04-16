// src/components/Dashboard.jsx

import { useEffect, useState } from "react";
import { fetchMarketData, fetchChartData } from "../services/api";
import CryptoCard from "./CryptoCard";
import StockCard from "./StockCard";
import CryptoChart from "./CryptoChart";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const market = await fetchMarketData();
      const chart = await fetchChartData();

      console.log("MARKET:", market);   // 🔥 debug
      console.log("CHART:", chart);     // 🔥 debug

      setData(market);
      setChartData(chart);
      setLoading(false);

    } catch (error) {
      console.error("Dashboard Error:", error);
      setLoading(false);
    }
  };

  // 🔄 Loading UI
  if (loading) {
    return (
      <div className="text-center mt-20 text-gray-400">
        Loading Dashboard...
      </div>
    );
  }

  
  if (!data) {
    return (
      <div className="text-center mt-20 text-red-400">
        Failed to load data
      </div>
    );
  }

  return (
    <div className="p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        🚀 Market Dashboard
      </h1>

      {/* ================= CRYPTO ================= */}
      <h2 className="text-xl mb-3">💰 Crypto</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.crypto &&
          Object.entries(data.crypto).map(([coin, price]) => (
            <CryptoCard
              key={coin}
              name={coin}
              price={price.usd}
            />
          ))}
      </div>

      {/* ================= CHART ================= */}
      {chartData.length > 0 && (
        <CryptoChart data={chartData} />
      )}

      {/* ================= STOCK ================= */}
      <h2 className="text-xl mt-10 mb-3">📈 Stocks</h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {data.stocks &&
          Object.entries(data.stocks).map(([stock, price]) => (
            <StockCard
              key={stock}
              name={stock}
              price={price || 0} // ❗ null safe
            />
          ))}
      </div>

    </div>
  );
}