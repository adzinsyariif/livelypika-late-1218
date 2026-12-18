import { mkdirSync, writeFileSync } from "node:fs";

const entry = `LateLine writes a funny, believable excuse for being late to work before your boss notices you're missing.
• Set your delay, pick a tone: honest, deadpan, or dramatic
• One tap copies it to Slack, email, or WhatsApp
• Matches live traffic and weather, never repeats to the same boss
Try one: "Sorry—my train paused for a swan crossing. It had right of way and zero urgency."
Download LateLine free: arrive late, but charming.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
