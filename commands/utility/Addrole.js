const { SlashCommandBuilder, MessageFlags, PermissionFlagsBits, EmbedBuilder } = require('discord.js')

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
        const member = interaction.options.getMember("user");
        const role = interaction.options.getRole("cargo");
        const Admin = interaction.user;
        const client = interaction.client;
        const CanalID = '1312190857687990273'; //Id do canal de logs
        const channel = await client.channels.fetch(CanalID);
        const CargoID = '1312190855209291804';

        const embedlogadd = new EmbedBuilder()
            .setTitle("Adicionou Cargo!")
            .setColor('Orange')
            .setDescription(
                `Cargo: ${role}\n Usuário: ${member}.\n Pelo ${Admin}. `)
            .setFooter({
                text: `Desenvolvido por `,
            })
            .setTimestamp();

        /*console.log("Bot highest role:", interaction.guild.members.me.roles.highest.name);
        console.log("Role to add:", role.name, "Position:", role.position);
        console.log("Target member highest role:", user.roles.highest.name);*/
        await interaction.deferReply({ flags: 64 }); //segura a resposta do bot
        if (!interaction.member.roles.cache.has(CargoID)) {
            return interaction.reply({
                content: "❌ Você não tenho permissão para gerenciar cargos!",
                flags: 64
            });
        } else {

            if (member.roles.cache.has(role.id)) {
                interaction.editReply({
                    content: " ⚠️ Usuário já tem o cargo selecionado! ",
                    flags: 64
                })
            } else {
                console.log(role.id);
                await member.roles.add(role);
                channel.send({
                    embeds: [embedlogadd],
                });
                interaction.editReply({ content: ` ✅ Cargo ${role} adicionado com sucesso no ${member}`, flags: 64 });
            };

        }
    }
}