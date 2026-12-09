const { MessageFlags } = require('discord.js');

module.exports = {
    name: 'interactionCreate',
    async execute(interaction) {
        if (interaction.isAutocomplete()) {
            const command = interaction.client.commands.get(interaction.commandName);
            if (!command?.autocomplete) return;

            try {
                await command.autocomplete(interaction);
            } catch (error) {
                console.error('Erro no autocompletar:', error);
            }
            return;
        }

        if (!interaction.isChatInputCommand()) return;

        const command = interaction.client.commands.get(interaction.commandName);
        if (!command) return;

        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(`Erro ao executar o comando '${interaction.commandName}' por '${interaction.user.tag}'.`, error);

            const reply = { content: 'Houve um erro ao executar este comando!', flags: MessageFlags.Ephemeral };
            // A interação pode ter expirado; um erro aqui não pode derrubar o bot.
            try {
                if (interaction.replied || interaction.deferred) await interaction.followUp(reply);
                else await interaction.reply(reply);
            } catch (replyError) {
                console.error('Não foi possível avisar o usuário do erro:', replyError);
            }
        }
    },
};
