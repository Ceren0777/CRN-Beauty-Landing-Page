
const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyDzdVhGoWjlwvzou129wprIYC24odrSQZA";

async function listModels() {
    console.log("Listing available models...");
    try {
        // We can't list models easily with this SDK version directly via helper if getGenerativeModel fails? 
        // Actually SDK doesn't have a direct listModels helper exposed in the main entry usually, 
        // but we can try to hit the REST API directly or use the proper SDK method if I can find it.
        // Let's try to just fetch using fetch to see raw response
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
        const data = await response.json();
        console.log("Models:", JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error listing models:", error);
    }
}

listModels();
