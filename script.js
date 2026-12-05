
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const category = document.getElementById("category");
const number = document.getElementById("number");
const caption = document.getElementById("caption");
const status = document.getElementById("status");

const quotesMode = document.getElementById("quotesMode");
const jokesMode = document.getElementById("jokesMode");
const newButton = document.getElementById("newButton");

let currentMode = "quotes";
let counter = 1;

// Update the quote card

function updateCard(text, author, type) {

    quoteText.textContent = text;
    quoteAuthor.textContent = author ? "— " + author : "";

    if (type === "joke") {
        category.textContent = "A LITTLE LAUGHTER";
        caption.textContent = "A moment to smile.";
    } else {
        category.textContent = "A LITTLE PERSPECTIVE";
        caption.textContent = "A moment of clarity.";
    }

    counter++;

    number.textContent =
        "NO. " + String(counter).padStart(3, "0");
}

// Get random quote from API

async function getQuote() {

    status.textContent = "Finding inspiration...";

    try {

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("API error");
        }

        const data = await response.json();

        updateCard(
            data.quote,
            data.author,
            "quote"
        );

        status.textContent = "";

    } catch (error) {

        status.textContent = "Could not load quote. Try again.";

    }
}

// Get random joke from API

async function getJoke() {

    status.textContent = "Finding a little laughter...";

    try {

        const response = await fetch(
            "https://v2.jokeapi.dev/joke/Any?safe-mode"
        );

        if (!response.ok) {
            throw new Error("API error");
        }

        const data = await response.json();

        if (data.error) {
            throw new Error("Joke API error");
        }

        let joke;

        if (data.type === "twopart") {
            joke = data.setup + "\n" + data.delivery;
        } else {
            joke = data.joke;
        }

        updateCard(
            joke,
            "A little joke for you",
            "joke"
        );

        status.textContent = "";

    } catch (error) {

        status.textContent = "Could not load joke. Try again.";

    }
}

// Switch between modes

function setMode(mode) {

    currentMode = mode;

    quotesMode.classList.toggle(
        "active",
        mode === "quotes"
    );

    jokesMode.classList.toggle(
        "active",
        mode === "jokes"
    );

    if (mode === "quotes") {
        getQuote();
    } else {
        getJoke();
    }
}

// Generate new content

function generateContent() {

    if (currentMode === "quotes") {
        getQuote();
    } else {
        getJoke();
    }

}

// Button events

quotesMode.addEventListener("click", () => {
    setMode("quotes");
});

jokesMode.addEventListener("click", () => {
    setMode("jokes");
});

newButton.addEventListener("click", generateContent);

// Spacebar shortcut

document.addEventListener("keydown", (event) => {

    if (
        event.code === "Space" &&
        !["BUTTON", "INPUT", "TEXTAREA"].includes(
            document.activeElement.tagName
        )
    ) {

        event.preventDefault();
        generateContent();

    }

});

// Initial content is already displayed in HTML
