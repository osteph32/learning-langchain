import 'dotenv/config';
import { ChatOpenRouter } from "@langchain/openrouter";

const model = new ChatOpenRouter({
    model: "cohere/north-mini-code:free",
    apiKey: process.env.OPENROUTER_API_KEY,
});


/* Step 5 */
// const response = await model.invoke("Which is better, chunky or creamy peanut butter?");
// console.log(response.content);


/* Step 6 */
// const mystery = await model.invoke(
//     "Name a famous unsolved mystery in science."
// );

// const explanation = await model.invoke(
// `
// Here is an unsolved mystery:

// ${mystery.content}

// Explain why it remains unsolved in 3 bullet points.
// `
// );

// console.log(mystery.content);
// console.log(explanation.content);

/* Step 7 */

// const planResponse = await model.invoke(`
// Create a JSON array of 4 steps for learning
// the basics of JavaScript.

// Respond ONLY with valid JSON.
// `);

// const steps = JSON.parse(planResponse.content);

// for (const step of steps) {
//     const result = await model.invoke(
//         `Explain this JavaScript topic: ${step}`
//     );

//     console.log(result.content);
// }

/* Step 8 */
console.log("\nGenerating A* study plan...\n");

const planResponse = await model.invoke(`
You are a computer science tutor.

Create a JSON array containing exactly 5 topics
a beginner should learn to understand the
A* pathfinding algorithm.

Respond ONLY with valid JSON.

Example:
[
    "Graphs and Nodes",
    "Heuristics"
]
`);

const topics = JSON.parse(planResponse.content);

console.log("Study Plan:");
console.log(topics);
console.log("\n");

const studyNotes = [];

for (const topic of topics) {

    console.log(`Generating notes for: ${topic}`);

    const response = await model.invoke(`
Explain this A* pathfinding topic:

${topic}

Write one concise study paragraph suitable for a university student.
`);

    studyNotes.push(
        `TOPIC: ${topic}\n${response.content}`
    );
}

// DISPLAY STUDY GUIDE

console.log("\n=================================");
console.log("A* STUDY GUIDE");
console.log("=================================\n");

for (const note of studyNotes) {
    console.log(note);
    console.log("\n---------------------------------\n");
}


console.log("Generating quiz questions...\n");

const quizResponse = await model.invoke(`Using the study guide below, create 10 quiz questions that test understanding of A* pathfinding.

Study Guide:

${studyNotes.join("\n\n")}
`);

console.log("Quiz Questions: ");

console.log(quizResponse.content);