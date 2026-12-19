
from flask import Flask, request, jsonify, render_template
import joblib

app = Flask(__name__)

# Load trained machine learning model
model = joblib.load("jobshield_model.pkl")


# Detect warning signs using text-matching rules
def detect_warning_signs(text):

    warning_patterns = {
        "Unexpected registration or recruitment fees": [
            "registration fee",
            "pay a fee",
            "upfront payment",
            "processing fee",
            "recruitment fee"
        ],

        "Unrealistic income promises": [
            "guaranteed income",
            "earn $5000",
            "earn $10000",
            "make thousands",
            "guaranteed salary"
        ],

        "No interview or selection process": [
            "no interview required",
            "guaranteed selection",
            "no experience or interview"
        ],

        "High-pressure recruitment language": [
            "limited vacancies",
            "apply immediately",
            "urgent hiring",
            "last chance to apply"
        ],

        "Requests for sensitive information": [
            "send your passport",
            "share your password",
            "send your bank details"
        ]
    }

    text = text.lower()
    detected_signs = []

    for warning, phrases in warning_patterns.items():

        if any(phrase in text for phrase in phrases):
            detected_signs.append(warning)

    return detected_signs


# Website homepage
@app.route("/")
def home():
    return render_template("index.html")


# Job analysis API
@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Invalid request. Please try again."
        }), 400

    job_text = data.get("job_text", "")

    if not isinstance(job_text, str) or not job_text.strip():
        return jsonify({
            "error": "Please enter a valid job description."
        }), 400

    if len(job_text) > 50000:
        return jsonify({
            "error": "Job description is too long. Maximum 50,000 characters."
        }), 400

    try:

        prediction = model.predict([job_text])[0]

        if prediction == "t":
            result = "Potentially Fraudulent"
        else:
            result = "Likely Legitimate"

        warning_signs = detect_warning_signs(job_text)

        return jsonify({
            "prediction": result,
            "warning_signs": warning_signs
        })

    except Exception:
        app.logger.exception("Job analysis failed")

        return jsonify({
            "error": "Unable to analyse this job description. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
