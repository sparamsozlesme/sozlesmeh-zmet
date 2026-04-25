import TelegramBot from "node-telegram-bot-api";
import fetch from "node-fetch";

const token = "8384415353:AAGEG4qW0SpJAyPvwmCM1-wMUoAjxXw0n8A"; // 🔴 değiştir
const ADMIN_ID = 8633767463;
const API_URL = "https://sozlesmeh-zmet.onrender.com";

const bot = new TelegramBot(token, { polling: true });

console.log("Bot aktif 🚀");

// ÜRÜN KOMUTU
bot.onText(/\/urun (.+)/, async (msg, match) => {

  if (msg.from.id !== ADMIN_ID) {
    return bot.sendMessage(msg.chat.id, "❌ Yetkisiz");
  }

  try {
    const data = match[1].split("|");

    if (data.length < 5) {
      return bot.sendMessage(msg.chat.id,
        "⚠️ Format:\n/urun isim | fiyat | satıcı | telefon | resimURL"
      );
    }

    const product = {
      name: data[0].trim(),
      price: data[1].trim(),
      seller: data[2].trim(),
      phone: data[3].trim(),
      image: data[4].trim()
    };

    await fetch(API_URL + "/set-product", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(product)
    });

    bot.sendMessage(msg.chat.id, "✅ Ürün güncellendi");

  } catch {
    bot.sendMessage(msg.chat.id, "❌ Hata oluştu");
  }
});
