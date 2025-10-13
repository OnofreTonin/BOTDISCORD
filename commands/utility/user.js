const{SlashCommandBuilder} = require ('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
        .setName('user')
        .setDescription('Vai informar o nome de um usuário'),
    async execute(interaction){
        const member = interaction.member;
        const roles = member.roles.cache.map(role => role.name).join(', ');
        await interaction.reply(`Aqui ${interaction.user} , tem os cargos ${roles},  que entrou em ${interaction.member.joinedAt}.`);
    },
};