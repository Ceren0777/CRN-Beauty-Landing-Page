
const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyDzdVhGoWjlwvzou129wprIYC24odrSQZA";
const genAI = new GoogleGenerativeAI(API_KEY);

const modelsToTest = [
    "gemini-1.5-flash",
    "gemini-1.5-flash-latest",
    "gemini-1.5-flash-001",
    "gemini-1.5-flash-002",
    "gemini-1.5-pro",
    "gemini-1.5-pro-latest",
    "gemini-1.5-pro-001",
    "gemini-1.5-pro-002",
    "gemini-pro",
    "gemini-1.0-pro"
];

async function testAll() {
    console.log("Testing multiple model names...");
    for (const modelName of modelsToTest) {
        process.stdout.write(`Testing ${modelName} ... `);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hi");
            const response = await result.response;
            console.log(`SUCCESS! (${response.text().trim()})`);
            return; // Exit on first success
        } catch (e) {
            console.log(`FAILED (${e.message.split('\n')[0]})`);
        }
    }
    console.log("All models failed.");
}

testAll();
