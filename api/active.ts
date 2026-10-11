// Handle the /start command
export async function handleStartCommand(ctx) {
  const COMMAND = "/start";
  const proxyChannelUrl = "t.me/rocketproxxx";
  const targetUrl = "t.me/+XLtpg3kq1gExM2Vk";

  // Welcome message with Markdown formatting
  const reply = `
Discover Proven Wealth-Building Strategies!

Tired of being duped by get-rich-quick scams? Your search ends here! We're granting you complimentary access to genuine, effective methods for generating income. No prior experience required – our comprehensive guides will walk you through every step of the process.

Inside, you'll uncover:

• Verified techniques for Bank Logs, Cash App, and Credit Cards
• Unemployment Benefits insights
• Transfers Walkthroughs & Guidance
• Flips & Clones

Do not share methods from this channel

🔗 [Join Here](${targetUrl})
`;

  try {
    await ctx.reply(reply, {
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "Join Proxies & VPNs Channel",
              url: proxyChannelUrl,
            },
          ],
        ],
      },
    });
    console.log(`Reply to ${COMMAND} command sent successfully.`);
  } catch (error) {
    console.error(`Something went wrong with the ${COMMAND} command:`, error);
  }
}
