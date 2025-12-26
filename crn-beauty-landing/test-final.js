
const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyDzdVhGoWjlwvzou129wprIYC24odrSQZA";
const genAI = new GoogleGenerativeAI(API_KEY);

async function testFinal() {
    console.log("Testing Gemini 2.0 Flash...");
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Say 'System Operational'");
        const response = await result.response;
        console.log(`Response: ${response.text()}`);
    } catch (e) {
        console.error("FAILED:", e.message);
    }
}

testFinal();
