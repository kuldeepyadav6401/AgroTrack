async function loadData() {
    let res = await fetch("http://127.0.0.1:5000/logs")
    let logs = await res.json()

    document.getElementById("logs").innerHTML = LogsTable(logs)
    document.getElementById("stats").innerHTML = ModelStats(logs)

    drawGraph(logs)
}

setInterval(loadData, 3000)