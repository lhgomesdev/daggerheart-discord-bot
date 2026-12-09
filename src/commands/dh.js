const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { roll, dualityOutcome, formatModifier } = require('../utils/dice.js');

const OUTCOMES = {
    critical: { label: '⚔️ **Crítico!** ⚔️', color: '#c0392b' },
    hope: { label: '✨ **Rolada com Esperança!**', color: '#eccb38' },
    fear: { label: '🔥 **Rolada com Medo!**', color: '#ae42ed' },
};

module.exports = {
    data: new SlashCommandBuilder()
        .setName('dh')
        .setDescription('Rola os dados de Daggerheart com a opção de um modificador.')
        .addIntegerOption(option =>
            option.setName('modificador')
                .setDescription('O bônus ou penalidade a ser somado ao resultado (ex: 2, -1).')
                .setRequired(false)),

    async execute(interaction) {
        const modifier = interaction.options.getInteger('modificador') ?? 0;
        const hopeDie = roll(12);
        const fearDie = roll(12);
        const outcome = OUTCOMES[dualityOutcome(hopeDie, fearDie)];
        const finalResult = hopeDie + fearDie + modifier;

        // Sem indentação: no Discord, "#" só vira título no começo da linha.
        const description = [
            `**🎲 Dado da Esperança:** ${hopeDie}`,
            `**💀 Dado do Medo:** ${fearDie}`,
            `**⚖️ Modificador:** ${formatModifier(modifier)}`,
            '',
            `# ${outcome.label}`,
            '',
            `## Resultado Final: ${finalResult}`,
        ].join('\n');

        const embed = new EmbedBuilder()
            .setColor(outcome.color)
            .setTitle('Rolagem de Daggerheart')
            .setDescription(description)
            .setTimestamp()
            .setFooter({ text: `Rolado por: ${interaction.user.username}` });

        await interaction.reply({ embeds: [embed] });
    },
};
