// src/App.jsx

import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="p-5 text-center text-2xl font-bold border-b border-gray-700">
        🚀 Crypto + Stock Dashboard
      </header>

      <Dashboard />
    </div>
  );
}