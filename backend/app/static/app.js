async function analyze() {
    let fileInput = document.getElementById("imageInput");
    let file = fileInput.files[0];

    if (!file) {
        showNotification("Please select an image to analyze.", "error");
        return;
    }

    let temp = parseFloat(document.getElementById("temp").value);
    let humidity = parseFloat(document.getElementById("humidity").value);

    if (isNaN(temp) || isNaN(humidity)) {
        showNotification("Please enter valid temperature and humidity values.", "error");
        return;
    }

    // Show loading state
    const analyzeBtn = document.getElementById("analyzeBtn");
    const originalText = analyzeBtn.innerHTML;
    analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    analyzeBtn.disabled = true;

    let formData = new FormData();
    formData.append("image", file);
    formData.append("temp", temp);
    formData.append("humidity", humidity);

    try {
        let res = await fetch("/predict", {
            method: "POST",
            body: formData
        });

        if (!res.ok) {
            throw new Error("Failed to analyze image. Please try again.");
        }

        let data = await res.json();

        displayResults(data, temp, humidity);
        loadHistory(); // Reload history after new analysis
        showNotification("Analysis completed successfully!", "success");

    } catch (error) {
        showNotification(error.message, "error");
    } finally {
        // Reset button state
        analyzeBtn.innerHTML = originalText;
        analyzeBtn.disabled = false;
    }
}

function displayResults(data, temp, humidity) {
    let resultsDiv = document.getElementById("results");
    let dataDisplay = document.getElementById("data-display");

    // Clean disease name
    let diseaseName = data.disease.replace("Tomato___", "").replace(/_/g, " ");

    // Determine result styling based on disease
    let resultClass = data.disease === "Tomato___Healthy" ? "success" : "warning";
    let resultIcon = data.disease === "Tomato___Healthy" ? "fas fa-check-circle" : "fas fa-exclamation-triangle";

    dataDisplay.innerHTML = `
        <div class="result-card" style="background: linear-gradient(135deg, ${resultClass === 'success' ? '#48bb78, #38a169' : '#ed8936, #dd6b20'});">
            <div class="result-icon">
                <i class="${resultIcon}"></i>
            </div>
            <div class="result-content">
                <h3>${diseaseName}</h3>
                <div class="result-confidence">Confidence: ${data.confidence.toFixed(1)}%</div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin: 20px 0;">
            <div style="background: rgba(116, 185, 255, 0.1); padding: 15px; border-radius: 8px; text-align: center;">
                <div style="font-size: 1.5rem; font-weight: 600; color: #2d6a4f;">${temp}°C</div>
                <div style="color: #718096; font-size: 0.9rem;">Temperature</div>
            </div>
            <div style="background: rgba(116, 185, 255, 0.1); padding: 15px; border-radius: 8px; text-align: center;">
                <div style="font-size: 1.5rem; font-weight: 600; color: #2d6a4f;">${humidity}%</div>
                <div style="color: #718096; font-size: 0.9rem;">Humidity</div>
            </div>
            <div style="background: rgba(116, 185, 255, 0.1); padding: 15px; border-radius: 8px; text-align: center;">
                <div style="font-size: 1.5rem; font-weight: 600; color: #2d6a4f;">${data.risk}</div>
                <div style="color: #718096; font-size: 0.9rem;">Risk Level</div>
            </div>
        </div>

        <div style="background: rgba(237, 137, 54, 0.1); padding: 20px; border-radius: 12px; margin-bottom: 15px;">
            <h4 style="color: #dd6b20; margin-bottom: 10px;"><i class="fas fa-lightbulb"></i> Alert</h4>
            <p style="color: #2d6a4f; margin: 0;">${data.alert}</p>
        </div>

        <div style="background: rgba(72, 187, 120, 0.1); padding: 20px; border-radius: 12px;">
            <h4 style="color: #38a169; margin-bottom: 10px;"><i class="fas fa-tools"></i> Recommended Actions</h4>
            <p style="color: #2d6a4f; margin: 0;">${data.suggestion}</p>
        </div>
    `;

    resultsDiv.style.display = "block";
    resultsDiv.scrollIntoView({ behavior: "smooth" });
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 30px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #48bb78, #38a169)' : 'linear-gradient(135deg, #f56565, #e53e3e)'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-weight: 500;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;

    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}" style="margin-right: 10px;"></i>
        ${message}
    `;

    document.body.appendChild(notification);

    // Add animation keyframes if not already present
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}