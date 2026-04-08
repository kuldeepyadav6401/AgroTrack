function LogsTable(logs) {
    let html = "<table border='1'><tr><th>ID</th><th>Disease</th><th>Risk</th><th>Temp</th><th>Humidity</th></tr>"

    logs.forEach(l => {
        html += `<tr>
        <td>${l[0]}</td>
        <td>${l[1]}</td>
        <td>${l[2]}</td>
        <td>${l[3]}</td>
        <td>${l[4]}</td>
        </tr>`
    })

    html += "</table>"
    return html
}