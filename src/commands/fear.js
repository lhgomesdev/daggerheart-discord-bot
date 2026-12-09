const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { readData, writeData } = require('../utils/database.js');
const { clampFear, FEAR_MAX } = require('../utils/dice.js');

const SKULL_IMAGE = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Noto_Emoji_v2.034_1f480.svg/240px-Noto_Emoji_v2.034_1f480.svg.png';

const valueOption = (description, min = 1) => option =>
    option.setName('valor').setDescription(description).setRequired(true).setMinValue(min).setMaxValue(FEAR_MAX);

module.exports = {
    data: new SlashCommandBuilder()
        .setName('fear')
        .setDescription('Gerencia o nível de Medo da mesa.')
        .addSubcommand(subcommand =>
            subcommand
                .setName('verificar')
                .setDescription('Verifica o nível atual de Medo.'))
        .addSubcommand(subcommand =>
            subcommand
                .setName('adicionar')
                .setDescription('Adiciona um valor ao Medo.')
                .addIntegerOption(valueOption('Quanto Medo adicionar')))
        .addSubcommand(subcommand =>
            subcommand
                .setName('remover')
                .setDescription('Remove um valor do Medo.')
                .addIntegerOption(valueOption('Quanto Medo remover')))
        .addSubcommand(subcommand =>
            subcommand
                .setName('definir')
                .setDescription(`Define o Medo para um valor específico (0 a ${FEAR_MAX}).`)
                .addIntegerOption(valueOption('O novo valor do Medo', 0))),

    async execute(interaction) {
        const db = readData();
        const guildId = interaction.guildId;

        db[guildId] ??= { serverData: { fear: 0 }, users: {} };
        db[guildId].serverData ??= { fear: 0 };

        const subcommand = interaction.options.getSubcommand();
        const valor = interaction.options.getInteger('valor');
        let currentFear = db[guildId].serverData.fear || 0;

        if (subcommand === 'adicionar') currentFear += valor;
        else if (subcommand === 'remover') currentFear -= valor;
        else if (subcommand === 'definir') currentFear = valor;

        currentFear = clampFear(currentFear);
        db[guildId].serverData.fear = currentFear;
        writeData(db);

        const embed = new EmbedBuilder()
            .setColor('#ae42ed')
            .setTitle('🔥 Rastreador de Medo da Mesa')
            .setDescription(`O nível atual de Medo é: **${currentFear}** / ${FEAR_MAX}`)
            .setThumbnail(SKULL_IMAGE)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
