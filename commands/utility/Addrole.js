const { SlashCommandBuilder, MessageFlags, PermissionFlagsBits } = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
        .setName('addtag')
        .setDescription('Adiciona um cargo no user')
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


        /*console.log("Bot highest role:", interaction.guild.members.me.roles.highest.name);
        console.log("Role to add:", role.name, "Position:", role.position);
        console.log("Target member highest role:", user.roles.highest.name);*/

        if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.ManageRoles)) {
            return interaction.reply({
                content: "❌ Eu não tenho permissão para gerenciar cargos!",
                flags: MessageFlags.Ephemeral
            });
        }


        await user.roles.add(role);

        await interaction.reply({ content: `Cargo ${role} adicionado com sucesso no ${user}`, flags: MessageFlags.Ephemeral });

    }
}