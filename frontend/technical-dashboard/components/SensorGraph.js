let chart

function drawGraph(logs) {
    let temps = logs.map(l => l[3]).reverse()
    let labels = logs.map((_, i) => i).reverse()

    let ctx = document.getElementById("chart").getContext("2d")

    if (chart) chart.destroy()

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Temperature",
                data: temps
            }]
        }
    })
}