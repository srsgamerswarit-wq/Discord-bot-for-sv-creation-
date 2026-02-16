const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log('Bot Online 🔥');
});

client.on('messageCreate', message => {
  if (message.content === '!ping') {
    message.reply('Pong 🏓');
  }
});

client.login(process.env.TOKEN);
const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

const prefix = "!";

client.on("ready", () => {
  console.log("Bot Online 🔥");
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  // 🔥 Kick Command
  if (command === "kick") {
    if (!message.member.permissions.has(PermissionsBitField.Flags.KickMembers))
      return message.reply("❌ Tumhare paas Kick permission nahi hai.");

    const member = message.mentions.members.first();
    if (!member) return message.reply("⚠️ User mention karo.");

    await member.kick();
    message.reply(`✅ ${member.user.tag} ko kick kar diya.`);
  }

  // 🔥 Ban Command
  if (command === "ban") {
    if (!message.member.permissions.has(PermissionsBitField.Flags.BanMembers))
      return message.reply("❌ Tumhare paas Ban permission nahi hai.");

    const member = message.mentions.members.first();
    if (!member) return message.reply("⚠️ User mention karo.");

    await member.ban();
    message.reply(`✅ ${member.user.tag} ko ban kar diya.`);
  }
});

client.login(process.env.TOKEN);
