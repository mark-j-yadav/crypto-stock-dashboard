import axios from "axios";

export const getChartData = async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart",
      {
        params: {
          vs_currency: "usd",
          days: "1"
        }
      }
    );

    const data = response.data;

    console.log("CHART DATA:", data); // 🔥 debug

    if (!data || !data.prices) {
      return res.json([]);
    }

    const formatted = data.prices.map(item => ({
      time: new Date(item[0]).toLocaleTimeString(),
      price: item[1]
    }));

    res.json(formatted);

  } catch (error) {
    console.error("CHART ERROR:", error.message);
    res.json([]); // ❗ crash नहीं होगा
  }
};