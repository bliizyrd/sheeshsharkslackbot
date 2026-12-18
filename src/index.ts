import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret:process.env.SLACK_SIGNING_SECRET!,
});
app.command("/fish", async ({ command, ack, respond }) => {
    await ack();

    const chance = Math.random() * 100;

    let fish;

    if (chance < 60) {
        fish = "🐟 Sardine - Common";

    } else if (chance < 85) {
        fish = "🦐 Prawn - Uncommon";

    } else if (chance < 95) {
        fish = "🦈 Shark - Epic"; 

    } else {
        fish = "🐙 Octopus - Legendary"
    
    }

    await respond({
        response_type: "in_channel",
        text: ` 🎣 <@${command.user_id}> Caught a ${fish}!`
    });
}); 

app.command("/shark", async ({ ack, respond }) => {
    await ack();

    const facts = [
        "Sharks have been around for over 400 million years, making them older than trees!",
        "Sharks have multiple rows of teeth and can lose thousands of teeth in their lifetime.",
        "Some species of sharks can detect electrical fields produced by other animals, helping them locate prey.",
        "Sharks are found in oceans all over the world, from shallow coastal waters to the deep sea. I'd be careful whilst swimming in the ocean if I were you.",

    ];

    const fact = facts[Math.floor(Math.random() * facts.length)];

    await respond({
        response_type: "in_channel",
        text: `🦈 Shark Facts: ${fact}`
    });
});


app.command("/roll", async ({ command, ack, respond }) => {
    await ack();

    const dice = Math.floor(Math.random() * 6) + 1;

    await respond({
        response_type: "in_channel",
        text: `🎲 <@${command.user_id}> Rolled a *${dice}*!`
    });

});


(async () => {
    app.event("member_joined_channel", async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`<@${event.user}> Welcome to my part of the sea! Help me find some fishies will ya?🦐🦈`)
        }
    });

    await app.start(process.env.PORT || 3000);
    
    app.logger.info("Your Slack bot is running!");
})();
