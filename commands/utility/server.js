const {SlashCommandBuilder} = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
        .setName('server')
        .setDescription('Providencia informação do servidor'),
    async execute(interaction) {
        await interaction.reply(`O servidor é  ${interaction.guild.name}  e tem ${interaction.guild.memberCount} Membros.`); 
    },
};

