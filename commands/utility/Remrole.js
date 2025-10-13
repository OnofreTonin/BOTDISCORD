const { SlashCommandBuilder, MessageFlags, PermissionFlagsBits, EmbedBuilder } = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
        .setName('remtag')
        .setDescription('Remove um cargo no user')
        .addUserOption((option) =>
            option.setName('user')
                .setDescription('Selecione o Usuário')
                .setRequired(true))
        .addRoleOption((option) =>
            option.setName('cargo')
                .setDescription('Selecione o Cargo')
                .setRequired(true)),
    global: true,
    async execute(interaction) {
        const user = interaction.options.getMember("user");
        const role = interaction.options.getRole("cargo");
        const Admin = interaction.user;
        const client = interaction.client;
        const CanalID = ('1312190857687990273'); //Id do canal de logs
        const CargoID = '1312190855209291804';        
        const channel = await client.channels.fetch(CanalID);
        
        const embedlogarem = new EmbedBuilder()
            .setTitle("Removeu Cargo!")
            .setColor('Orange')
            .setDescription(
                `Cargo: ${role}\n Usuário: ${user}.\n Pelo ${Admin}. `)

        /*console.log("Bot highest role:", interaction.guild.members.me.roles.highest.name);
         console.log("Role to add:", role.name, "Position:", role.position);
         console.log("Target member highest role:", user.roles.highest.name);*/

        if (!interaction.member.roles.cache.has(CargoID)) {
            return interaction.reply({
                content: "❌ Eu não tenho permissão para gerenciar cargos!",
                flags: MessageFlags.Ephemeral
            });
        } else {
            await interaction.deferReply({ flags: 64 });
            await user.roles.remove(role);
            await channel.send({ 
                embeds: [embedlogarem]
            });
            await interaction.editReply({ content: `Cargo ${role} removido com sucesso no ${user}`, flags: MessageFlags.Ephemeral });
        }
    }
}