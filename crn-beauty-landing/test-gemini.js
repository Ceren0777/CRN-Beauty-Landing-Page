
const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyDzdVhGoWjlwvzou129wprIYC24odrSQZA";

async function testGemini() {
    console.log("Testing Gemini API connection...");
    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = "Hello, are you working?";
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log("Success! Response from Gemini:", text);
    } catch (error) {
        console.error("Error connecting to Gemini API:", error);
    }
}

testGemini();
