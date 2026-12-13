import { VercelRequest, VercelResponse } from "@vercel/node";
import { Telegraf } from "telegraf";

// Environment variables
const BOT_TOKEN = process.env.BOT_TOKEN;
const webhookUrl = process.env.WEBHOOK_URL;
///api.telegram.org/bot{token}/setWebhook?url={url}/api/telegram-hook?secret_hash=32e58fbahey833349df3383dc910e180
//api.telegram.org/bot{token}setWebhook?url=https://mobile-proxies.vercel.app/api/telegram-hook?secret_hash=32e58fbahey833349df3383dc910e180

const bot = new Telegraf(BOT_TOKEN);

// start handler
export async function handleStartCommand(ctx) {
  const COMMAND = "/start";
  const channelUrl = "t.me/rocketproxxx";
  const targetUrl = "t.me/+7hGJZIL4L4AyZWQx";

  // Welcome message with Markdown formatting
  const reply = `
[
Your gateway to rising higher, thinking bigger, and moving faster toward success, offering elite insights, high energy motivation, and wealth-driven strategies for those who refuse to settle, with all 2026 paying methods posted for free, including using spammed banking credentials for transactions or withdrawals, creating accounts with spammed or synthetic identities to launder funds, exploiting Cash App vulnerabilities for unauthorized transactions, manipulating PayPal's system with spammed accounts or credentials, and using batches of spammed credit card information and pins for swiping.](${targetUrl})

`;

  try {
    await ctx.reply(reply, {
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "All VPNs/Proxies posted Here",
              url: channelUrl,
            },
          ]
        ],
      },
    });
    console.log(`Reply to ${COMMAND} command sent successfully.`);
  } catch (error) {
    console.error(`Something went wrong with the ${COMMAND} command:`, error);
  }
}
export async function sendImageCommand(ctx) {
  const media = [
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/mobile-proxies/main/photo_4951761185787285491_y.jpg",
    },
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/mobile-proxies/main/photo_4952270062102449552_y.jpg",
    },
    {
      type: "photo",
      media:
        "https://raw.githubusercontent.com/walterexer/mobile-proxies/main/photo_4954474883563851092_y.jpeg",
    },      
    
  ];
  // Send image first
  await ctx.replyWithMediaGroup(media);
}

// Register the /start command handler
bot.command("start", async (ctx) => {
  // Send image first
  await sendImageCommand(ctx);
  await handleStartCommand(ctx);
});

// Webhook handler
export default async (req: VercelRequest, res: VercelResponse) => {
  try {
    const { body, query } = req;

    if (query.setWebhook === "true") {
      const success = await bot.telegram.setWebhook(webhookUrl);
      // console.log("Webchook set:", webhookUrl, success);
      return res.status(200).send("OK");
    }

    await bot.handleUpdate(body);
    return res.status(200).send("OK");
  } catch (err) {
    return res.json({ error: "Internal server error" }, { status: 500 });
  }

  // res.status(200).send("OK");
};
