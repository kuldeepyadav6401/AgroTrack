function ModelStats(logs) {
    if (logs.length === 0) return ""

    let latest = logs[0]

    return `
    <div>
        <h2>Latest Prediction</h2>
        <p>Disease: ${latest[1]}</p>
        <p>Risk: ${latest[2]}</p>
    </div>`
}