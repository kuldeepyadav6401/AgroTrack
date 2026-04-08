def compute_risk(disease, temp, humidity):
    score = 0

    if disease != "Tomato___Healthy":
        score += 50
    if humidity > 80:
        score += 30
    if temp > 30:
        score += 20

    if score >= 70:
        return "HIGH"
    elif score >= 40:
        return "MODERATE"
    return "LOW"