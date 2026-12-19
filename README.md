# JobShield – AI-Powered Global Job Safety Assistant

**JobShield** is a machine-learning-based web application designed to help job seekers identify potentially fraudulent job advertisements.

It analyzes job descriptions, predicts potential fraud indicators, and highlights suspicious warning signs to help users make more informed career decisions.

🌐 **Live Website:** https://jobshield-hgry.onrender.com

---

## 1. Problem Statement

Online recruitment platforms provide numerous employment opportunities, but fraudulent job advertisements can mislead job seekers through fake recruitment processes, unexpected fees, unrealistic salary promises, and suspicious requests for personal information.

JobShield aims to address this problem by providing an AI-assisted tool for preliminary job advertisement screening.

## 2. Project Objectives

- Identify potentially fraudulent job advertisements using Machine Learning.
- Help users recognize suspicious recruitment patterns.
- Provide quick and accessible job advertisement analysis.
- Highlight warning signs associated with possible recruitment scams.
- Develop a user-friendly web application accessible globally.

## 3. Key Features

- **AI-Based Screening:** Uses a trained Machine Learning model to analyze job advertisements.
- **Fraud Risk Identification:** Classifies advertisements as potentially fraudulent or likely legitimate.
- **Warning Sign Detection:** Identifies suspicious phrases and recruitment patterns.
- **Instant Results:** Displays analysis results through a simple interface.
- **Global Accessibility:** Designed for job advertisements from different regions.
- **User-Friendly Design:** Provides a clean and easy-to-understand experience.

## 4. Technologies Used

| Component | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, Flask |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas, NumPy |
| Model Storage | Joblib |
| Deployment | Render, Gunicorn |
| Version Control | GitHub |

## 5. Dataset

The project uses the Employment Scam Aegean Dataset (EMSCAD).

- Approximately 17,880 job advertisements.
- Contains legitimate and fraudulent job postings.
- Used to train and evaluate the Machine Learning model.

The dataset contains historical job advertisements, so it may not represent every current recruitment scam pattern.

## 6. Machine Learning Methodology

JobShield uses supervised Machine Learning to classify job advertisements.

The general workflow is:

1. Load the employment advertisement dataset.
2. Prepare and process the text data.
3. Train the classification model.
4. Evaluate model performance.
5. Save the trained model using Joblib.
6. Integrate the saved model with the Flask application.
7. Analyze user-submitted job advertisements.

## 7. Model Evaluation

The trained model achieved approximately **97.06% accuracy** on the test dataset.

Additional evaluation results:

| Metric | Legitimate | Fraudulent |
|---|---:|---:|
| Precision | 99% | 64% |
| Recall | 97% | 90% |
| F1-Score | 98% | 75% |

**Note:** The dataset is imbalanced. Accuracy alone does not indicate how reliably the model identifies fraudulent advertisements. False positives and false negatives are possible.

## 8. System Workflow

1. User enters a job advertisement.
2. The application receives the submitted text.
3. The trained Machine Learning model analyzes the advertisement.
4. The application checks for additional suspicious warning signs.
5. The prediction and warning signs are displayed to the user.

## 9. Project Structure

```text
JobShield/
│
├── app.py
├── train_model.py
├── jobshield_model.pkl
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## 10. Installation and Setup

### Step 1: Clone the repository

```bash
git clone https://github.com/mansi-vadher/JobShield.git
```

### Step 2: Open the project directory

```bash
cd JobShield
```

### Step 3: Create a virtual environment

```bash
python -m venv venv
```

### Step 4: Activate the environment

Windows:

```bash
venv\Scripts\activate
```

### Step 5: Install dependencies

```bash
pip install -r requirements.txt
```

### Step 6: Run the application

```bash
python app.py
```

Open your browser and visit:

http://127.0.0.1:5000

**Note:** The saved model file `jobshield_model.pkl` must be present to run the application. Retraining the model requires the dataset in the expected location.

## 11. Limitations

- The model is trained on historical data.
- The dataset may not cover all modern recruitment fraud patterns.
- Predictions are not guaranteed to be correct.
- Legitimate advertisements may sometimes be flagged.
- Fraudulent advertisements may sometimes go undetected.

## 12. Future Scope

- Integration of updated job advertisement datasets.
- Improved model performance and fraud detection.
- Support for multiple languages.
- Browser extension for job advertisement screening.
- Advanced explainable AI features.
- Integration with additional recruitment platforms.

## 13. Disclaimer

JobShield is an AI-assisted screening tool. Its predictions indicate potential risks and do not prove that an advertisement is genuine or fraudulent.

Users should independently verify employers and recruitment opportunities before sharing sensitive information or making payments.

---

**Developed as an academic Machine Learning project.**
