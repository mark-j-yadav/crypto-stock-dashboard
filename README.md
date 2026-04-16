# 🚀 Crypto + Stock Market Dashboard

A full-stack web application that displays **live cryptocurrency and stock market data** with interactive charts.

---

## 📌 Features

* 📊 Live Crypto Prices (Bitcoin, Ethereum)
* 📈 Live Stock Prices (Top companies)
* 📉 Price Chart (Real-time visualization)
* ⚡ Fast API integration
* 🎯 Clean & Modern UI (React + Tailwind)
* 🔒 Secure API handling using environment variables

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Axios
* Chart.js / Recharts

### Backend

* Node.js
* Express.js

### APIs Used

* Finnhub (Stock Data)
* CoinGecko (Crypto Data)

---

## 📂 Project Structure

```
project-root/
│
├── backend/
│   ├── controllers/
│   │   ├── marketController.js
│   │   └── chartController.js
│   ├── routes/
│   │   └── marketRoutes.js
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CryptoCard.jsx
│   │   │   ├── StockCard.jsx
│   │   │   └── CryptoChart.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   └── App.jsx
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```
git clone https://github.com/your-username/crypto-stock-dashboard.git
cd crypto-stock-dashboard
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
FINNHUB_API_KEY=your_api_key_here
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔗 API Endpoints

| Endpoint            | Description             |
| ------------------- | ----------------------- |
| `/api/market`       | Get crypto + stock data |
| `/api/market/chart` | Get chart data          |

---

## 🧪 Example Response

```
{
  "crypto": {
    "bitcoin": { "usd": 74749 },
    "ethereum": { "usd": 2340 }
  },
  "stocks": {
    "AAPL": 189.25,
    "MSFT": 420.11
  }
}
```

---

## ⚠️ Important Notes

* Do not expose your API keys publicly
* Free APIs may have rate limits
* Use `.env` for sensitive data

---

## 🚀 Future Improvements

* 🔄 Real-time updates (WebSocket)
* 📊 Multi-stock interactive charts
* 💼 Portfolio tracking system
* 🔔 Telegram alerts

---

## 🤝 Contributing

Feel free to fork this repo and improve the project.

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Mark J Yadav**

---

⭐ If you like this project, don't forget to star the repo!
