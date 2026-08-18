const verseRef = document.querySelector("#reference-verse");
const textScript = document.querySelector("#txt-verse");
const generateBtn = document.querySelector("#gen-btn");

async function generateVerse() {
    try {
        // Disable button during fetch to prevent spamming
        generateBtn.disabled = true;
        generateBtn.textContent = "Loading...";

        // Using the random verse endpoint (returns 'reference' and 'text' properties)
        const response = await fetch("https://bible-api.com/?random=verse");

        if (!response.ok) {
            throw new Error(`Server returned status ${response.status}`);
        }

        const data = await response.json();
        render(data);
    } catch (error) {
        console.error("Error fetching verse:", error);
        textScript.textContent = "Failed to load verse. Please try again.";
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = "Generate Verse";
    }
}

function render(data) {
    verseRef.textContent = data.reference;
    // .trim() removes trailing newlines standard in bible-api text responses
    textScript.textContent = `"${data.text.trim()}"`;
}

// Event listener for user click
generateBtn.addEventListener("click", generateVerse);

// Load a verse immediately when the page loads
generateVerse();