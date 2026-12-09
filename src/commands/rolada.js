const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require('discord.js');
const { parseDice, roll, formatModifier } = require('../utils/dice.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rolar')
        .setDescription('Rola qualquer combinação de dados (ex: 2d6, d20, 3d4).')
        .addStringOption(option =>
            option.setName('dados')
                .setDescription('O tipo e a quantidade de dados a rolar (formato: XdY).')
                .setRequired(true))
        .addIntegerOption(option =>
            option.setName('modificador')
                .setDescription('O bônus ou penalidade a ser somado ao total.')
                .setRequired(false)),

    async execute(interaction) {
        const diceString = interaction.options.getString('dados');
        const modifier = interaction.options.getInteger('modificador') ?? 0;

        const parsed = parseDice(diceString);
        if (parsed.error) {
            return interaction.reply({ content: parsed.error, flags: MessageFlags.Ephemeral });
        }

        const rolls = Array.from({ length: parsed.count }, () => roll(parsed.sides));
        const sum = rolls.reduce((acc, value) => acc + value, 0);

        const embed = new EmbedBuilder()
            .setColor('#eccb38')
            .setTitle(`Rolando ${parsed.count}D${parsed.sides}`)
            .setDescription(`**Resultados:** ${rolls.join(', ')}`)
            .addFields(
                { name: 'Soma dos Dados', value: `🎲 ${sum}`, inline: true },
                { name: 'Modificador', value: `⚖️ ${formatModifier(modifier)}`, inline: true },
                { name: 'Resultado Final:', value: `> ${sum + modifier}` }
            )
            .setTimestamp()
            .setFooter({ text: `Rolado por: ${interaction.user.username}` });

        await interaction.reply({ embeds: [embed] });
    },
};
