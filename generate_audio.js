import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error("❌ ERROR: ELEVENLABS_API_KEY is not set in .env");
  process.exit(1);
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';

const AUDIO_DIR = path.join(__dirname, 'public', 'audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const lines = [
  { id: 'play_intro', text: 'Welcome to the Practice Phase! Choose a world to test your skills.' },
  { id: 'reflect_intro', text: 'Amazing Job! You have successfully mastered Bar Graphs and become a Data Detective!' },
  // { id: 'story_0', text: "John, Mike, and Sarah, are ready to learn about Bar Graphs! They look at a huge blank template on a whiteboard, wondering how to start. Where do the numbers go?" },
  // { id: 'story_1', text: "They learn that a bar graph has two main parts: a horizontal X-axis for the names, and a vertical Y-axis for the numbers! Categories at the bottom!" },
  // { id: 'story_2', text: "Using giant colorful markers, they draw tall rectangular bars. The height of each bar shows exactly how big the number is! Taller bar equals Bigger number!" },
  // { id: 'story_3', text: "They look closely at the height of the tallest bar to read the exact number on the Y-axis. The red bar reaches all the way to 10! Look at the line!" },
  // { id: 'story_4', text: "The finished bar graph clearly shows the winner! Bar graphs make it super easy to compare data quickly. They celebrate their success! Comparing makes it easy!" },
  // { id: 'station_1', text: "Tap the plus and minus buttons to build a graph matching the data!" },
  // { id: 'station_2', text: "Tap two bars to swap them. Sort them from shortest to tallest!" },
  { id: 'station_3', text: "Count the fruits in the basket, then build the graph to match!" },
  // { id: 'station_4', text: "Look closely at the Y axis. The scale jumps! What is the exact value of the bar?" },
  // { id: 'station_5', text: "Oh no! One of the bars is broken. Use the buttons to fix it!" }
];

async function generateAudio() {
  for (const line of lines) {
    const filePath = path.join(AUDIO_DIR, `${line.id}.mp3`);
    console.log(`🎙️ Generating ${line.id}.mp3...`);
    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text: line.text,
          model_id: "eleven_multilingual_v2",
          voice_settings: { stability: 0.5, similarity_boost: 0.75 }
        })
      });

      if (!response.ok) {
        console.error(`❌ Failed to generate ${line.id}: ${response.statusText}`);
        const text = await response.text();
        console.error(text);
        continue;
      }

      const buffer = await response.arrayBuffer();
      fs.writeFileSync(filePath, Buffer.from(buffer));
      console.log(`✅ Saved ${line.id}.mp3`);
    } catch (e) {
      console.error(`❌ Error generating ${line.id}:`, e);
    }
  }
  console.log("🎉 All audio generated successfully!");
}

generateAudio();
