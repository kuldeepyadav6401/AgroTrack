async function loadHistory() {
    try {
        let res = await fetch('/logs');
        let data = await res.json();
        let tbody = document.getElementById('history-body');
        tbody.innerHTML = '';
        let temps = [];
        let hums = [];
        let dates = [];

        // Sort data by timestamp (most recent first)
        data.sort((a, b) => new Date(b[5]) - new Date(a[5]));

        data.forEach(log => {
            let date = new Date(log[5]).toLocaleString();
            let diseaseName = log[1].replace("Tomato___", "").replace(/_/g, " ");
            let riskColor = log[2] === 'HIGH' ? '#e53e3e' : log[2] === 'MODERATE' ? '#ed8936' : '#48bb78';

            let row = `<tr>
                <td>${date}</td>
                <td>${diseaseName}</td>
                <td style="color: ${riskColor}; font-weight: 600;">${log[2]}</td>
                <td>${log[3]}°C</td>
                <td>${log[4]}%</td>
            </tr>`;
            tbody.innerHTML += row;
            temps.push(log[3]);
            hums.push(log[4]);
            dates.push(date.split(',')[0]); // Just date part for chart labels
        });

        drawCharts(temps, hums, dates);
    } catch (error) {
        console.error('Error loading history:', error);
    }
}

function drawCharts(temps, hums, dates) {
    // Update temperature chart
    if (window.tempChart) {
        window.tempChart.data.labels = dates;
        window.tempChart.data.datasets[0].data = temps;
        window.tempChart.update();
    }

    // Update humidity chart
    if (window.humidityChart) {
        window.humidityChart.data.labels = dates;
        window.humidityChart.data.datasets[0].data = hums;
        window.humidityChart.update();
    }
}

window.onload = loadHistory;