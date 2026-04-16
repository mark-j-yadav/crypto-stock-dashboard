import requests
import yfinance as yf

def get_crypto():
    url = "https://api.coingecko.com/api/v3/simple/price"
    data = requests.get(url, params={
        "ids": "bitcoin,ethereum",
        "vs_currencies": "usd"
    }).json()
    return data

def get_stocks():
    stocks = ["AAPL", "TSLA"]
    result = {}

    for stock in stocks:
        data = yf.Ticker(stock)
        price = data.history(period="1d")["Close"].iloc[-1]
        result[stock] = float(price)

    return result

if __name__ == "__main__":
    print(get_crypto())
    print(get_stocks())