import dotenv from 'dotenv';
import axios from 'axios';
import { Telegraf, session } from 'telegraf';

dotenv.config();

const botToken = process.env.BOT_TOKEN;
const api = axios.create({
  baseURL: process.env.API_BASE_URL || 'http://localhost:4000/api'
});

if (!botToken) throw new Error('BOT_TOKEN is required');

const bot = new Telegraf(botToken);
bot.use(session());

async function loginFromContext(ctx) {
  const payload = {
    telegram_id: ctx.from.id,
    name: [ctx.from.first_name, ctx.from.last_name].filter(Boolean).join(' ') || ctx.from.username || 'Unknown',
    role: process.env.DEFAULT_ROLE || 'agent'
  };

  const { data } = await api.post('/auth/telegram', payload);
  return data;
}

async function withAuth(ctx, next) {
  try {
    const auth = await loginFromContext(ctx);
    ctx.state.token = auth.token;
    ctx.state.user = auth.user;
    return next();
  } catch (error) {
    console.error(error.response?.data || error.message);
    return ctx.reply('Authentication error. Please contact admin.');
  }
}

bot.start(withAuth, async (ctx) => {
  await ctx.reply(`Welcome ${ctx.state.user.name}! Use /help to see commands.`);
});

bot.help(async (ctx) => {
  await ctx.reply('/my_shops - list your shops\n/add_return - add return\n/my_returns - list return history\n/today_tasks - today assigned shops\n/help - this help');
});

bot.command('my_shops', withAuth, async (ctx) => {
  const { data } = await api.get('/shops', {
    params: { agent_id: ctx.state.user.id },
    headers: { Authorization: `Bearer ${ctx.state.token}` }
  });

  if (!data.length) return ctx.reply('No assigned shops yet.');
  const text = data.map((s) => `#${s.id} ${s.name}\n📍 ${s.address}\n☎️ ${s.phone || '-'}\n`).join('\n');
  return ctx.reply(text);
});



bot.command('today_tasks', withAuth, async (ctx) => {
  const { data } = await api.get('/shops', {
    params: { agent_id: ctx.state.user.id },
    headers: { Authorization: `Bearer ${ctx.state.token}` }
  });

  if (!data.length) return ctx.reply('No shop visits assigned for today.');
  const text = `Today's tasks (${new Date().toLocaleDateString()}):\n` + data.map((s, i) => `${i + 1}. ${s.name} - ${s.address}`).join('\n');
  return ctx.reply(text);
});
bot.command('my_returns', withAuth, async (ctx) => {
  const { data } = await api.get('/returns', {
    headers: { Authorization: `Bearer ${ctx.state.token}` }
  });

  if (!data.length) return ctx.reply('No returns found.');
  const text = data.slice(0, 20).map((r) => `#${r.id} ${r.shop_name} | ${r.product_name} x${r.quantity}\nReason: ${r.reason}`).join('\n\n');
  return ctx.reply(text);
});

bot.command('add_return', withAuth, async (ctx) => {
  ctx.session.awaitingReturn = true;
  return ctx.reply('Send return as: shop_id | product_name | quantity | reason');
});

bot.on('text', withAuth, async (ctx) => {
  if (!ctx.session.awaitingReturn) return;
  const parts = ctx.message.text.split('|').map((x) => x.trim());

  if (parts.length !== 4) {
    return ctx.reply('Invalid format. Use: shop_id | product_name | quantity | reason');
  }

  const [shopIdRaw, product_name, quantityRaw, reason] = parts;
  const shop_id = Number(shopIdRaw);
  const quantity = Number(quantityRaw);

  if (!shop_id || !quantity) {
    return ctx.reply('shop_id and quantity must be valid numbers.');
  }

  try {
    await api.post(
      '/returns',
      { shop_id, product_name, quantity, reason },
      { headers: { Authorization: `Bearer ${ctx.state.token}` } }
    );
    ctx.session.awaitingReturn = false;
    return ctx.reply('Return recorded successfully ✅');
  } catch (error) {
    return ctx.reply(`Failed to add return: ${error.response?.data?.message || error.message}`);
  }
});

bot.launch();
console.log('Telegram bot started');

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
