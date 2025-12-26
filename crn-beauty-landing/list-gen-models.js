
const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyDzdVhGoWjlwvzou129wprIYC24odrSQZA";

async function listGenerativeModels() {
    console.log("Listing available GENERATIVE models...");
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
        const data = await response.json();

        if (!data.models) {
            console.log("No models found in response:", data);
            return;
        }

        const genModels = data.models.filter(m =>
            m.supportedGenerationMethods.includes("generateContent")
        );

        console.log("Available Generative Models:");
        genModels.forEach(m => console.log(`- ${m.name} (${m.displayName})`));
    } catch (error) {
        console.error("Error listing models:", error);
    }
}

listGenerativeModels();
