
import readline from "readline-sync";

// Tool: Get weather details
function getweatherdetails(city = '') {
    if (city.toLowerCase() === 'delhi')
        return '10°C, Cloudy';

    if (city.toLowerCase() === 'mumbai')
        return '30°C, Sunny';

    if (city.toLowerCase() === 'kolkata')
        return '25°C, Rainy';

    return 'Weather data not available for this city.';
}

// Available tools
const tools = {
    getweatherdetails
};

// Main loop
while (true) {

    const query = readline.question(">> ");

    if (query.toLowerCase() === "exit") {
        console.log("Agent stopped.");
        break;
    }

    // START
    console.log("\nSTART: Understanding user request");

    // PLAN
    console.log("PLAN: Checking whether weather tool is required");

    if (query.toLowerCase().includes("weather")) {

        // ACTION
        console.log("ACTION: Calling getweatherdetails tool");

        const city = query.toLowerCase().includes("delhi")
            ? "Delhi"
            : query.toLowerCase().includes("mumbai")
            ? "Mumbai"
            : query.toLowerCase().includes("kolkata")
            ? "Kolkata"
            : "";

        const fn = tools["getweatherdetails"];

        const observation = fn(city);

        // OBSERVATION
        console.log("OBSERVATION:", observation);

        // OUTPUT
        console.log("\nAI Response: The weather in " + city +
            " is " + observation);

    } else {
        console.log("AI Response: I can help you with weather queries.");
    }

    console.log("\n--------------------------");
}
