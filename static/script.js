
const jobText = document.getElementById("jobText");
const characterCount = document.getElementById("characterCount");
const analyzeBtn = document.getElementById("analyzeBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");
const resultBox = document.getElementById("result");
const emptyState = document.getElementById("emptyState");

const MAX_LENGTH = 50000;

const sampleJob = `Remote Work Opportunity - Online Assistant

We are looking for motivated people to join our remote team.

Position: Online Assistant
Location: Work from anywhere
Experience: No experience required

Responsibilities:
- Complete simple online tasks.
- Assist with basic administrative activities.
- Communicate with the team online.

Benefits:
- Flexible working hours.
- Work from home.
- Attractive earning potential.

Important:
A registration payment is required before starting.
Selected applicants must pay a training fee.
No interview is required. Apply immediately as positions are limited.

Contact the recruitment team for further details.`;


// Character counter
function updateCharacterCount() {
    const count = jobText.value.length;

    characterCount.textContent =
        `${count.toLocaleString()} / 50,000`;

    characterCount.classList.toggle(
        "near-limit",
        count > MAX_LENGTH * 0.9
    );
}

jobText.addEventListener("input", updateCharacterCount);


// Safe text element creation
function createTextElement(tag, className, content) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    element.textContent = content;

    return element;
}


// Reset report
function resetReport() {
    resultBox.className = "result hidden";
    resultBox.replaceChildren();

    emptyState.classList.remove("hidden");
}


// Load sample
function loadSample() {
    jobText.value = sampleJob;

    updateCharacterCount();
    resetReport();

    jobText.focus();
}

sampleBtn.addEventListener("click", loadSample);


// Clear everything
function clearInput() {
    jobText.value = "";

    updateCharacterCount();
    resetReport();

    jobText.focus();
}

clearBtn.addEventListener("click", clearInput);


// Loading state
function showLoading() {
    emptyState.classList.add("hidden");

    resultBox.className = "result loading-result";
    resultBox.replaceChildren();

    const loader = document.createElement("div");
    loader.className = "loader";

    resultBox.appendChild(loader);

    resultBox.appendChild(
        createTextElement(
            "h3",
            "",
            "Reviewing job description..."
        )
    );

    resultBox.appendChild(
        createTextElement(
            "p",
            "result-description",
            "Please wait while JobShield examines the submitted text."
        )
    );

    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


// Error display
function showError(message) {
    emptyState.classList.add("hidden");

    resultBox.className = "result error-result";
    resultBox.replaceChildren();

    resultBox.appendChild(
        createTextElement(
            "span",
            "result-label",
            "REVIEW NOT COMPLETED"
        )
    );

    resultBox.appendChild(
        createTextElement(
            "h2",
            "",
            "Something went wrong."
        )
    );

    resultBox.appendChild(
        createTextElement(
            "p",
            "result-description",
            message
        )
    );

    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


// Display analysis result
function showResult(data) {

    const prediction = data.prediction;

    const warnings = Array.isArray(data.warning_signs)
        ? data.warning_signs
        : [];

    const isFraud = prediction === "Potentially Fraudulent";

    const isLegitimate = prediction === "Likely Legitimate";

    if (!isFraud && !isLegitimate) {
        showError("The server returned an unexpected result.");
        return;
    }

    emptyState.classList.add("hidden");

    resultBox.className = `result ${
        isFraud ? "fraud-result" : "safe-result"
    }`;

    resultBox.replaceChildren();


    // Report heading
    resultBox.appendChild(
        createTextElement(
            "span",
            "result-label",
            "JOBSHIELD / SCREENING REPORT"
        )
    );


    // Prediction
    resultBox.appendChild(
        createTextElement(
            "h2",
            "",
            prediction
        )
    );


    // Explanation
    const description = isFraud
        ? "The submitted job description contains patterns associated with potentially fraudulent job advertisements. Review the warning signs below carefully."
        : "The model did not identify the submitted text as potentially fraudulent. However, this does not guarantee that the employer or opportunity is genuine.";

    resultBox.appendChild(
        createTextElement(
            "p",
            "result-description",
            description
        )
    );


    // Warning count
    const summary = document.createElement("div");

    summary.className = "warning-summary";

    summary.appendChild(
        createTextElement(
            "span",
            "",
            "Warning signs identified"
        )
    );

    summary.appendChild(
        createTextElement(
            "strong",
            "",
            String(warnings.length)
        )
    );

    resultBox.appendChild(summary);


    // Warning details
    if (warnings.length > 0) {

        const warningBox = document.createElement("div");

        warningBox.className = "warning-box";

        warningBox.appendChild(
            createTextElement(
                "h3",
                "",
                "Points that need attention"
            )
        );

        const list = document.createElement("ul");

        warnings.forEach((warning) => {

            const item = document.createElement("li");

            item.textContent = String(warning);

            list.appendChild(item);

        });

        warningBox.appendChild(list);

        resultBox.appendChild(warningBox);

    } else {

        resultBox.appendChild(
            createTextElement(
                "p",
                "no-warnings",
                "No warning phrases were identified by the additional text checks."
            )
        );

    }


    // Important disclaimer
    resultBox.appendChild(
        createTextElement(
            "p",
            "result-disclaimer",
            "Important: This is an AI-assisted text screening, not independent verification. Always verify the employer through official websites and contact details. Never pay unexpected recruitment fees or share sensitive information without verifying the request."
        )
    );


    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


// Analyse job
async function analyzeJob() {

    const text = jobText.value.trim();

    if (!text) {
        showError(
            "Please paste a job description before starting the review."
        );

        jobText.focus();
        return;
    }

    if (text.length > MAX_LENGTH) {
        showError(
            "The job description is too long. Maximum 50,000 characters."
        );

        return;
    }

    analyzeBtn.disabled = true;

    const buttonText = analyzeBtn.querySelector("span:first-child");

    buttonText.textContent = "Analysing...";

    showLoading();


    try {

        const response = await fetch("/predict", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                job_text: text
            })
        });


        const data = await response.json();


        if (!response.ok) {
            throw new Error(
                data.error ||
                "The server could not process your request."
            );
        }


        if (!data.prediction) {
            throw new Error(
                "The server returned an incomplete result."
            );
        }


        showResult(data);


    } catch (error) {

        console.error("JobShield error:", error);

        showError(
            error.message ||
            "Unable to connect to JobShield. Please check that the Flask server is running."
        );

    } finally {

        analyzeBtn.disabled = false;

        buttonText.textContent = "Analyse this opportunity";

    }

}


// Analyse button
analyzeBtn.addEventListener("click", analyzeJob);


// Keyboard shortcut: Ctrl + Enter
jobText.addEventListener("keydown", (event) => {

    if (event.ctrlKey && event.key === "Enter") {

        event.preventDefault();

        if (!analyzeBtn.disabled) {
            analyzeJob();
        }

    }

});


// Initial setup
updateCharacterCount();
resetReport();
