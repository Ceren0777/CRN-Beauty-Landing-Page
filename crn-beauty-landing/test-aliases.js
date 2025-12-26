
const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyDzdVhGoWjlwvzou129wprIYC24odrSQZA";
const genAI = new GoogleGenerativeAI(API_KEY);

async function testAliases() {
    console.log("Testing aliases...");
    const aliases = ["gemini-flash-latest", "gemini-2.0-flash"];

    for (const modelName of aliases) {
        try {
            console.log(`Testing ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hi");
            await result.response; // Wait for response
            console.log(`SUCCESS: ${modelName} works.`);
        } catch (e) {
            console.log(`FAILED: ${modelName} - ${e.message.split('\n')[0]}`);
        }
    }
}

testAliases();
