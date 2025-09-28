const{SlashCommandBuilder} = require ('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
        .setName('user')
        .setDescription('Vai informar o nome de um usuário'),
    async execute(interaction){
        await interaction.reply(`Aqui ${interaction.user} ,  que entrou em ${interaction.member.joinedAt}.`);
    },
};