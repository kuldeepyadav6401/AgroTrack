def generate_suggestion(disease, risk):
    if disease == "Tomato___Bacterial_spot":
        return "Apply copper-based fungicide and improve air circulation."
    elif disease == "Tomato___Early_blight":
        return "Remove infected leaves and apply fungicide like chlorothalonil."
    elif disease == "Tomato___Late_blight":
        return "Use fungicides containing mancozeb or copper, and avoid overhead watering."
    elif disease == "Tomato___Leaf_Mold":
        return "Increase ventilation and apply fungicide if necessary."
    elif disease == "Tomato___Septoria_leaf_spot":
        return "Remove affected leaves and apply fungicide."
    elif disease == "Tomato___Spider_mites_Two_spotted_spider_mite":
        return "Use insecticidal soap or neem oil to control mites."
    elif disease == "Tomato___Target_Spot":
        return "Apply fungicide and ensure proper plant spacing."
    elif disease == "Tomato___Tomato_mosaic_virus":
        return "Remove infected plants and control aphids that spread the virus."
    elif disease == "Tomato___Tomato_YellowLeaf_Curl_Virus":
        return "Use virus-resistant varieties and control whiteflies."
    elif disease == "Tomato___Healthy":
        return "Keep monitoring and maintain good plant health practices."
    else:
        return "Consult a local agricultural expert for advice."