async function translateText() {

    const input = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLanguage").value;
    const target = document.getElementById("targetLanguage").value;
    const output = document.getElementById("outputText");

    if (input.trim() === "") {
        alert("Please enter text!");
        return;
    }

    output.innerText = "Translating...";

    try {
        const url = "https://api.mymemory.translated.net/get?q="
            + encodeURIComponent(input)
            + "&langpair=" + source + "|" + target;

        const response = await fetch(url);
        const data = await response.json();

        output.innerText = data.responseData.translatedText;

    } catch (error) {
        output.innerText = "Translation failed. Check your internet.";
    }
}

document.getElementById("translateBtn")
    .addEventListener("click", translateText);
