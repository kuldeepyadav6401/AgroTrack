async function loadHistory() {
    try {
        let res = await fetch('http://127.0.0.1:5000/logs');
        let data = await res.json();
        let tbody = document.getElementById('history-body');
        tbody.innerHTML = '';
        let temps = [];
        let hums = [];
        let dates = [];
        data.forEach(log => {
            let row = `<tr>
                <td>${log[5]}</td>
                <td>${log[1]}</td>
                <td>${log[2]}</td>
                <td>${log[3]}°C</td>
                <td>${log[4]}%</td>
            </tr>`;
            tbody.innerHTML += row;
            temps.push(log[3]);
            hums.push(log[4]);
            dates.push(log[5]);
        });
        drawCharts(temps, hums, dates);
    } catch (error) {
        console.error('Error loading history:', error);
    }
}

function drawCharts(temps, hums, dates) {
    const ctxTemp = document.getElementById('tempChart').getContext('2d');
    const ctxHum = document.getElementById('humidityChart').getContext('2d');

    new Chart(ctxTemp, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [{
                label: 'Temperature (°C)',
                data: temps,
                borderColor: 'rgba(255, 99, 132, 1)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
            }]
        }
    });

    new Chart(ctxHum, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [{
                label: 'Humidity (%)',
                data: hums,
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
            }]
        }
    });
}

window.onload = loadHistory;