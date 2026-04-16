import requests
from telegram import Bot
import time

TOKEN = "YOUR_BOT_TOKEN"
CHAT_ID = "YOUR_CHAT_ID"

bot = Bot(token=TOKEN)

def get_price():
    data = requests.get(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
    ).json()
    return data["bitcoin"]["usd"]

last_price = None

while True:
    price = get_price()

    if last_price and price > last_price:
        bot.send_message(chat_id=CHAT_ID, text=f"🚀 BTC Up: ${price}")

    last_price = price
    time.sleep(60)