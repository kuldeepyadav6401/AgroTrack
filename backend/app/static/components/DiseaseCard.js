function DiseaseCard(data) {
    let diseaseName = data.disease.replace("Tomato___", "").replace(/_/g, " ");
    return `<div class="card">
        <strong>Disease Detected:</strong> ${diseaseName}<br>
        <strong>Confidence Level:</strong> ${data.confidence.toFixed(2)}%
    </div>`;
}