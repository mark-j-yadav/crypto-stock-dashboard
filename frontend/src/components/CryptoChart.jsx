// src/components/CryptoChart.jsx

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart
} from "recharts";

export default function CryptoChart({ data }) {

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 p-3 rounded-lg border border-gray-700 shadow-lg">
          <p className="text-white text-sm">
            💰 ${payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gray-800 p-6 rounded-2xl mt-6 shadow-xl">

      <h2 className="text-lg font-semibold mb-4 text-white">
        📈 Bitcoin Price Chart
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>

          {/* Gradient */}
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
            </linearGradient>
          </defs>

          {/* Grid */}
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />

          {/* Axis */}
          <XAxis dataKey="time" stroke="#aaa" />
          <YAxis stroke="#aaa" />

          {/* Tooltip */}
          <Tooltip content={<CustomTooltip />} />

          {/* Area Chart */}
          <Area
            type="monotone"
            dataKey="price"
            stroke="#22c55e"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorPrice)"
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}