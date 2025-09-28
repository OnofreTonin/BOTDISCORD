const {Client, Collection, GatewayIntentBits, Partials } = require ('discord.js');
const fs = require('node:fs');
const path = require('node:path');
const {token } = require('./config.json');
// const { endianness } = require('node:os');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildModeration,
         GatewayIntentBits.GuildMessages],
         partials:[
            Partials.Message,
             Partials.GuildMember]});
client.cooldowns = new Collection();
client.commands = new Collection();
const foldersPath = path.join(__dirname,'commands');
const commandsFolders = fs.readdirSync(foldersPath);


for(const folder of commandsFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandsFile = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    for (const file of commandsFile) {
        const filePath = path.join(commandsPath, file)
        const command = require(filePath)
        if('data' in command && 'execute' in command){
            client.commands.set(command.data.name, command);
        }else{
            console.log(`[Perigo] o comando de ${filePath} requer o "data" ou "execute" propriedade.`);
        }
    }
}

const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
	const filePath = path.join(eventsPath, file);
	const event = require(filePath);
	if (event.once) {
		client.once(event.name, (...args) => event.execute(...args));
	} else {
		client.on(event.name, (...args) => event.execute(...args));
	}
}
client.login(token);
