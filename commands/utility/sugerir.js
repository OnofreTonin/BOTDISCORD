const {
    SlashCommandBuilder,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder,
    ModalSubmitFields,
} = require('discord.js')


module.exports = {
    data: new SlashCommandBuilder()
        .setName('sugerir')
        .setDescription('Cria um modal de votação'),
    global: true,
    async execute(interaction) {
        const modal = new ModalBuilder()
            .setCustomId('modal_sugerir')
            .setTitle('Sugestão');
        const modaltitle = new TextInputBuilder()
            .setCustomId('modaltitleid')
            .setLabel('Assunto')
            .setStyle(TextInputStyle.Short);
        const sugestao = new TextInputBuilder()
            .setCustomId('sugestaoid')
            .setLabel('Informe a sua sugestão')
            .setStyle(TextInputStyle.Paragraph);

        const firstActionRow = new ActionRowBuilder().addComponents(modaltitle);
        const secondActionRow = new ActionRowBuilder().addComponents(sugestao);
        modal.addComponents(firstActionRow, secondActionRow);

        await interaction.showModal(modal);



        if (interaction.isModalSubmit()) {
            const sugestaotext = interaction.fields.getTextInputValue('sugestaoid')
            const titletext = interaction.fields.getTextInputValue('modaltitleid')
            await interaction.deferReply({ flags: 64 });

            interaction.editReply({ content: 'a' }
                //console.log(sugestaotext),
                //console.log(titletext),
            );
            console.log(sugestaotext);
            console.log(titletext);
        };

    },

}


