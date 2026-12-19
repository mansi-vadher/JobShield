

import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, classification_report

# 1. Load dataset
print("Loading dataset...")

df = pd.read_csv("dataset/DataSet.csv")

# 2. Select useful text columns
text_columns = [
    "title",
    "location",
    "company_profile",
    "description",
    "requirements",
    "benefits",
    "employment_type",
    "industry"
]

# Fill missing values and combine text
df[text_columns] = df[text_columns].fillna("")

df["job_text"] = df[text_columns].agg(" ".join, axis=1)

# 3. Select input and output
X = df["job_text"]
y = df["fraudulent"]

# 4. Divide data into training and testing
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# 5. Create ML model
model = Pipeline([
    ("tfidf", TfidfVectorizer(
        stop_words="english",
        max_features=10000,
        ngram_range=(1, 2)
    )),
    ("classifier", LogisticRegression(
        max_iter=1000,
        class_weight="balanced"
    ))
])

# 6. Train model
print("Training JobShield model...")
model.fit(X_train, y_train)

# 7. Test model
predictions = model.predict(X_test)

print("\nModel Accuracy:", accuracy_score(y_test, predictions))
print("\nClassification Report:")
print(classification_report(y_test, predictions))

# 8. Save trained model
joblib.dump(model, "jobshield_model.pkl")

print("\nJobShield model saved successfully!")

