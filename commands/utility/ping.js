const { SlashCommandBuilder, MessageFlags } = require("discord.js");
const wait = require('node:timers/promises').setTimeout;

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Manda uma mensaggem pong'),
    global: true,
    async execute(interaction) {
    
        await interaction.reply({ content: 'Pong!', flags: MessageFlags.Ephemeral });
        await wait(2);
        await interaction.editReply('Pong again!');

    },
};