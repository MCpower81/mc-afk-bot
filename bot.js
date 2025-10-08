const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: process.env.HOST, // Adresse du serveur (ex: monserveur.aternos.me)
  port: parseInt(process.env.PORT) || 24990, // Port du serveur
  username: process.env.USERNAME, // Nom du bot
  version: process.env.VERSION || false
});

bot.on('spawn', () => {
  console.log(`[${bot.username}] Connecté au serveur !`);
});

bot.on('end', () => {
  console.log("Bot déconnecté, reconnexion dans 10s...");
  setTimeout(() => bot.connect(), 10000);
});
