async function analyze() {
    let fileInput = document.getElementById("image");
    let file = fileInput.files[0];

    if (!file) {
        alert("Please select an image to analyze.");
        return;
    }

    let temp = parseFloat(document.getElementById("temp").value);
    let humidity = parseFloat(document.getElementById("humidity").value);

    if (isNaN(temp) || isNaN(humidity)) {
        alert("Please enter valid temperature and humidity values.");
        return;
    }

    let formData = new FormData();
    formData.append("image", file);
    formData.append("temp", temp);
    formData.append("humidity", humidity);

    try {
        let res = await fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            body: formData
        });

        if (!res.ok) {
            throw new Error("Failed to analyze image. Please try again.");
        }

        let data = await res.json();

        displayResults(data, temp, humidity);
        loadHistory(); // Reload history after new analysis
    } catch (error) {
        alert(error.message);
    }
}

function displayResults(data, temp, humidity) {
    let resultsDiv = document.getElementById("results");
    let dataDisplay = document.getElementById("data-display");

    dataDisplay.innerHTML = `
        <div class="data-item">
            <span class="data-label">Temperature:</span>
            <span class="data-value">${temp} °C</span>
        </div>
        <div class="data-item">
            <span class="data-label">Humidity:</span>
            <span class="data-value">${humidity} %</span>
        </div>
        ${DiseaseCard(data)}
        <div class="data-item">
            <span class="data-label">Risk Score:</span>
            <span class="data-value">${data.risk}</span>
        </div>
        ${AlertBox(data)}
        ${SuggestionBox(data)}
    `;

    resultsDiv.style.display = "block";
    resultsDiv.scrollIntoView({ behavior: "smooth" });
}