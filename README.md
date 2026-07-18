# AgriPredict AI - Smart Crop Recommendation System

AgriPredict AI is a production-ready, machine learning-powered Crop Recommendation web application. The system classifies and recommends the most suitable crop for cultivation based on soil chemical composition (Nitrogen, Phosphorus, Potassium) and local climate parameters (temperature, humidity, pH, rainfall).

---

## 🌟 Key Features

* **Precision ML Prediction:** Leverages a **Random Forest Classifier** trained on customized agronomic profiles to deliver crop suggestions with confidence scores.
* **Instant Interactive Dashboard:** View system analytics, total prediction counts, average inputs, and visual metrics charts (Chart.js integrations).
* **Crop Reference Library:** Complete database detailing seasons, soil types, water indexes, disease profiles, and prevention tips for 19 supported crops.
* **Report PDF Generation:** Instantly compile and download a formatted PDF certificate of the crop recommendation soil report.
* **Dual Themes (Light/Dark):** Sleek, modern agriculture-themed UI supporting manual dark mode state persistence.
* **Responsive Architecture:** Built using HTML5, CSS3 variables, Bootstrap 5, and vanilla JavaScript (completely mobile-friendly).

---

## 📂 Project Structure

```text
crop-recommendation/
│
├── app.py                # Main Flask server, API endpoints, database operations & PDF compiler
├── train_model.py        # Dataset generator, Random Forest training & evaluation script
├── model.pkl             # Trained serialization pickle of RandomForestClassifier
├── scaler.pkl            # Standard Scaler pickle to normalize test entries
├── database.db           # SQLite database storing prediction history logs
├── requirements.txt      # Python dependencies
├── README.md             # Setup and deployment documentation
│
├── dataset/
│   └── crop_recommendation.csv    # Generated CSV training data
│
├── templates/
│   ├── base.html         # Common header, footer, and theme structure
│   ├── index.html        # Main recommendation form and AJAX results card
│   ├── dashboard.html    # Interactive charts and crop agronomy library
│   ├── history.html      # Past predictions log table with PDF export buttons
│   ├── help.html         # Technical NPK soil manuals and agricultural FAQs
│   ├── about.html        # Pipeline specs and ML validation confusion matrix
│   └── contact.html      # User feedback page
│
└── static/
    ├── css/
    │   └── style.css     # Dark/Light agricultural stylesheet overrides
    ├── js/
    │   └── main.js      # AJAX form submit, client validations, and UI controls
    └── images/
        └── confusion_matrix.png  # Saved PNG evaluation confusion matrix
```

---

## 🚀 Local Installation & Setup

Follow these steps to run the application on your local machine:

### 1. Prerequisite
Ensure that you have **Python 3.8+** installed.

### 2. Navigate and Create Virtual Environment
Open your terminal inside the project directory:
```bash
# Navigate to the folder
cd crop-recommendation

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows (cmd):
venv\Scripts\activate
# On Windows (PowerShell):
.\venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies
Install all package requirements listed in `requirements.txt`:
```bash
pip install -r requirements.txt
```

### 4. Train the ML Model
Generate the synthetic agricultural dataset and train the Random Forest Classifier:
```bash
python train_model.py
```
This script will:
* Output dataset details in `dataset/crop_recommendation.csv`.
* Print training accuracy and class prediction metrics.
* Export `model.pkl` and `scaler.pkl`.
* Save the confusion matrix to `static/images/confusion_matrix.png`.

### 5. Launch the Web Application
Start the Flask development server:
```bash
python app.py
```
The terminal will display the active local URL. Open your browser and navigate to:
**`http://127.0.0.1:5000`**

---

## ☁️ Deployment Ready: Render

The repository is configured for easy deployment on **Render** (or similar PaaS providers like Heroku):

### 1. Requirements for Linux Deployment
For production Web Services on Linux, it is standard practice to run a WSGI server like `gunicorn`.
Before deploying, append `gunicorn` to your `requirements.txt` or run:
```bash
pip install gunicorn
```

### 2. Render Web Service Configurations
Create a new **Web Service** on Render connected to your GitHub repository and specify these values:
* **Environment:** `Python`
* **Region:** Choose a region close to your target users
* **Branch:** `main`
* **Build Command:**
  ```bash
  pip install -r requirements.txt && python train_model.py
  ```
  *(This ensures dependencies are installed and the ML model is trained and saved prior to starting the web app)*
* **Start Command:**
  ```bash
  gunicorn app:app
  ```

Render will automatically provision the service, compile the SQLite file, run the ML training pipeline, and spin up the web application!
