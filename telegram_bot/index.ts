import { Telegraf, Context } from "telegraf";

const BOT_TOKEN = process.env.TELEGRAM_BOT_API_KEY;
const MINI_APP_URL = process.env.MINI_APP_URL || "https://t.me/your_bot/app";

if (!BOT_TOKEN) {
  console.error("❌ TELEGRAM_BOT_API_KEY .env faylda topilmadi.");
  process.exit(1);
}

// Xabar Telegram dan kelganligini tekshirish:
// Telegraf long polling orqali ishlaydi — faqat Telegram API
// o'z bot tokenimiz orqali xabarlar jo'natadi, shuning uchun
// uchinchi tomon xabar yuborolmaydi.
const bot = new Telegraf(BOT_TOKEN);

const WELCOME_TEXT = `
🎓 *EduAI ga xush kelibsiz\\!*

Men sun'iy intellekt asosida ishlaydigan *o'quv yordamchisiman\\.*

📚 *Nima qila olaman\\?*
• Matematika, Fizika, Kimyo va boshqa fanlar
• Savollaringizga batafsil javob
• Mavzularni oson tushuntirish

👇 Boshlash uchun quyidagi tugmani bosing:
`;

async function sendWelcome(ctx: Context) {
  await ctx.replyWithMarkdownV2(WELCOME_TEXT, {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "📱 EduAI ni ochish",
            web_app: { url: MINI_APP_URL },
          },
        ],
      ],
    },
  });
}

bot.start(sendWelcome);
bot.help(sendWelcome);
bot.on("message", sendWelcome);

bot.launch(() => {
  console.log("✅ EduAI Telegram bot ishga tushdi");
  console.log(`📱 Mini app: ${MINI_APP_URL}`);
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
