const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.AI_MODEL || "gemini-3.1-flash-lite";

const prompt = "Give me 3 short tips to learn Node.js."

const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
const body = { contents: [{ parts: [{ text: prompt }] }] }

async function main() {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
            body: JSON.stringify(body),


        });
        const data = await response.json();

        if (!response.ok) {
            console.log(`API error ${response.status}:`, data.error?.message || "unknown error");
            return;
        }
        const result = extractText(data);
        console.log("Response:", result);

    }

    catch (error) {
        console.log("Network error:", error.message);
    }

}

//Task 2 
function buildRequest(prompt, model, apiKey) {
    return {
        url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: { contents: [{ parts: [{ text: prompt }] }] }
    }

}


//Task 3 
function extractText(data) {
    const output = data.candidates?.[0].content?.parts?.[0]?.text || "(no reply)";
    return output;
}


main();
console.log(buildRequest("Hello", "my-model", "SECRET"));
