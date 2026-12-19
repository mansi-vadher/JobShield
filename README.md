# JobShield – AI-Powered Global Job Safety Assistant

JobShield is an AI-powered web application designed to help users identify potentially fraudulent job advertisements.

It analyzes job descriptions using a Machine Learning model and highlights suspicious warning signs to help job seekers make more informed decisions.

## Live Website

https://jobshield-hgry.onrender.com

## Problem Statement

Online job platforms provide many employment opportunities, but fraudulent job advertisements can mislead job seekers through unrealistic salary promises, registration fees, fake recruitment processes, and other suspicious practices.

JobShield aims to address this problem by providing an accessible tool for preliminary job advertisement screening.

## Key Features

- AI-based job advertisement analysis.
- Identification of potentially fraudulent job postings.
- Detection of suspicious warning signs.
- Simple and user-friendly interface.
- Global job advertisement screening.
- Instant analysis results.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Python
- Flask

**Machine Learning**
- Scikit-learn
- Pandas
- NumPy
- Joblib

**Deployment**
- GitHub
- Render
- Gunicorn

## Dataset

The project uses the Employment Scam Aegean Dataset (EMSCAD), containing approximately 17,880 job advertisements.

The dataset contains both legitimate and fraudulent job advertisements.

## Machine Learning Model

A supervised machine learning approach is used to classify job advertisements.

The trained model achieved approximately 97% accuracy on its test set.

Note: Accuracy alone does not describe the model's ability to identify fraudulent advertisements. The dataset is imbalanced, and the model may produce false positives and false negatives.

## How It Works

1. The user enters a job advertisement.
2. The text is processed by the trained machine learning model.
3. The application predicts whether the advertisement is likely legitimate or potentially fraudulent.
4. JobShield checks for additional suspicious warning signs.
5. The results are displayed to the user.

## Installation and Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd JobShield
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the application:

```bash
python app.py
```

Open the local website at:

http://127.0.0.1:5000

## Project Structure

```text
JobShield/
├── app.py
├── train_model.py
├── requirements.txt
├── jobshield_model.pkl
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Limitations

- The model is trained on historical data.
- The dataset may not represent every current job scam pattern.
- Predictions are not guaranteed to be correct.
- A legitimate advertisement may be flagged, and a fraudulent advertisement may go undetected.
- Users should independently verify employers and job opportunities.

## Future Scope

- Integration of updated job advertisement datasets.
- Improved fraud detection accuracy.
- Support for multiple languages.
- Browser extension for job platform screening.
- Advanced explainable AI features.
- Real-time analysis of job advertisements.

## Disclaimer

JobShield is an assistance tool for identifying potential job advertisement risks. It does not guarantee that a job advertisement is genuine or fraudulent. Users should independently verify employment opportunities before sharing personal information or making payments.

---

**Developed as an academic Machine Learning project.**
