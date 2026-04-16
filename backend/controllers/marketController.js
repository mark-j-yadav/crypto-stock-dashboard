// backend/controllers/marketController.js

import axios from "axios";

const API_KEY ="d7ggh31r01qmqj458pa0d7ggh31r01qmqj458pag";
console.log("API KEY:", process.env.FINNHUB_API_KEY);
const stocks = [
  "AAPL","MSFT","TSLA","NVDA","AMZN"
];

export const getMarketData = async (req, res) => {
  try {
    // 🔹 Crypto (same)
    const cryptoRes = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price",
      {
        params: {
          ids: "bitcoin,ethereum",
          vs_currencies: "usd"
        }
      }
    );

    const stockData = {};

    // 🔹 Finnhub Stock Data
    for (let symbol of stocks) {
      try {
        const response = await axios.get(
          "https://finnhub.io/api/v1/quote",
          {
            params: {
              symbol: symbol,
              token: API_KEY
            }
          }
        );

        const data = response.data;

        // ✅ Finnhub current price = c
        stockData[symbol] = data.c || null;

      } catch (err) {
        console.error(`Stock Error (${symbol}):`, err.message);
        stockData[symbol] = null;
      }
    }

    res.json({
      crypto: cryptoRes.data,
      stocks: stockData
    });

  } catch (error) {
    console.error("Market Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};