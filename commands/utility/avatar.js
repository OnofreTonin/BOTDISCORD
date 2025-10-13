const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');


module.exports = {
    data: new SlashCommandBuilder()
        .setName('avatar')
        .setDescription('Retorna o avatar')
        .addUserOption( option =>
            option.setName('user')
            .setDescription('Informe o usuário')
        ),
    async execute(interaction) {
        
        const avatarscr = `https://cdn.discordapp.com/avatars/${interaction.user.id}/${interaction.user.avatar}.png?size=256`
        const user = interaction.options.getMember('user')
        const embed1 = new EmbedBuilder()
            .setTitle("Avatar")
            .setColor('Blue')
            .setDescription(
                `${user} \n`)
            .setImage(`${avatarscr}`);

        //console.log(`${interaction.user.id}`)
        //console.log(`${interaction.user.avatar}`)
        await interaction.reply({
            embeds: [embed1],
        })
    }

}

