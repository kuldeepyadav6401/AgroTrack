def generate_alert(risk):
    if risk == "HIGH":
        return "Immediate action required"
    if risk == "MODERATE":
        return "Monitor conditions"
    return "Safe"