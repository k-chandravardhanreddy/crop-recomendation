# Project Documentation: Smart Crop Recommendation System

---

## 📌 Project Details
* **Project Title:** Smart Crop Recommendation System
* **Developer Name:** Kamireddy Chandravardhan Reddy
* **Internship ID:** BOV26O-0501
* **Organization:** Brainovision Solutions India Pvt. Ltd.
* **Date:** July 27, 2026

---

This document contains the comprehensive project report, technical documentation, code documentation, and guide templates matching the requested files:
1. **Project Report** (Problem Statement, Objectives, ML Model, Features)
2. **Technical Documentation** (System Architecture, Database Schema, PWA Setup, Deployment)
3. **Code Documentation** (Files, API Endpoints, Frontend Scripts)

---

# Part 1: Project Report (`PROJECT_REPORT`)

## 1. Introduction & Problem Statement
Modern agriculture faces substantial challenges due to soil degradation, unpredictable weather patterns, and improper crop selection. Farmers often rely on traditional guesswork or outdated practices to select crops, leading to sub-optimal yields, financial instability, and resource wastage. 
The **Smart Crop Recommendation System (AgriPredict AI)** is an intelligent, data-driven web and mobile (PWA) application designed to assist farmers, agricultural officers, and hobbyists in selecting the most suitable crop for cultivation based on soil nutrients and climatic parameters.

## 2. Project Objectives
* **Precision Agronomy:** Leverage machine learning to recommend the highest-yield crop based on soil nutrients (NPK, pH) and environmental metrics (Temperature, Humidity, Rainfall).
* **Zero-Autofill Security:** Ensure complete privacy for users during the onboarding/registration phase by disabling all browser caches, history tracking, and autofills.
* **Responsive Accessibility:** Deploy a lightweight Progressive Web App (PWA) with offline capabilities to ensure smooth operation on mobile screens in rural regions.
* **Instant Actionable Guidelines:** Redirect users directly to detailed crop profiles containing state suitability, market demand, current pricing, and disease prevention tips immediately after calculation.

## 3. Core Features
1. **Secure Onboarding Welcomer:** Fullscreen landing page requiring Name, Age, Phone, and Language. Purges browser storage and ignores autofill suggestions to prevent credential leakage.
2. **Multilingual Interface:** Supports English, Telugu, Hindi, Tamil, Kannada, and Malayalam.
3. **AI Crop Prediction Engine:** Integrated Random Forest Classifier trained on soil-agronomy matrices.
4. **Soil Report Parser (OCR):** Extracts NPK and pH levels directly from uploaded PDF reports.
5. **Real-time Regional Weather Integration:** Integrates with Open-Meteo API to fetch instant temperature and humidity for a specified city.
6. **Detailed Crop Guidelines & PDF Export:** Comprehensive profiles for all 19 crops, including disease treatment, government schemes, and market pricing, with single-click PDF report downloads.
7. **Interactive Dashboard & History Log:** Visualizes analytics of queries using Chart.js and lists prediction histories with delete options.
8. **Admin Panel:** Centralized interface to track all registered users and onboarding lead feedback with CSV export utilities.

## 4. Machine Learning Model details
* **Classifier:** Random Forest Classifier (Multi-class).
* **Features Used:** 
  1. Nitrogen (N) content in soil (mg/kg)
  2. Phosphorus (P) content in soil (mg/kg)
  3. Potassium (K) content in soil (mg/kg)
  4. Temperature (°C)
  5. Humidity (%)
  6. Soil pH level
  7. Rainfall (mm)
* **Performance:** Achieved **99.3% accuracy** on validation partitions. Features are normalized using a pre-trained `StandardScaler`.

---

# Part 2: Technical Documentation (`TECHNICAL_DOCUMENTATION`)

## 1. System Architecture
AgriPredict AI is built on a modular client-server architecture:
```mermaid
graph TD
    User[Web Browser / PWA Client] -->|HTTP Requests / AJAX| Flask[Flask Backend Server]
    Flask -->|Model Inference| ML[Random Forest Model & Scaler]
    Flask -->|Query / Insert| DB[(SQLite Database)]
    Flask -->|Fetch Coordinates & Climate| Weather[Open-Meteo API]
    Flask -->|Parse PDF Text| OCR[PyPDF OCR Parser]
    Flask -->|Generate PDF| PDF[ReportLab PDF Engine]
    Flask -->|CSV Logs| CSV[CSV File Reports]
```

## 2. Database Schema
The SQLite database (`database.db`) consists of three tables:

### Table 1: `users` (Tracks registered users)
| Field | Type | Description |
|---|---|---|
| `id` | INTEGER | Primary Key (Autoincrement) |
| `name` | TEXT | Full name of the user |
| `age` | INTEGER | Age of the user |
| `phone` | TEXT | 10-digit mobile number |
| `language` | TEXT | Selected language preference |
| `timestamp` | DATETIME | Time of registration |

### Table 2: `predictions` (Tracks crop recommendation history)
| Field | Type | Description |
|---|---|---|
| `id` | INTEGER | Primary Key (Autoincrement) |
| `N` | REAL | Nitrogen input value |
| `P` | REAL | Phosphorus input value |
| `K` | REAL | Potassium input value |
| `temperature` | REAL | Temperature value |
| `humidity` | REAL | Humidity percentage |
| `ph` | REAL | Soil pH |
| `rainfall` | REAL | Rainfall input value |
| `predicted_crop`| TEXT | ML classification output |
| `confidence` | REAL | Prediction confidence score (%) |
| `timestamp` | DATETIME | Query execution time |

### Table 3: `feedback` (Centralizes support and onboarding leads)
| Field | Type | Description |
|---|---|---|
| `id` | INTEGER | Primary Key (Autoincrement) |
| `name` | TEXT | Name of user |
| `email` | TEXT | Contact email or phone number |
| `subject` | TEXT | Subject Category (e.g. 'onboarding', 'feedback') |
| `message` | TEXT | Lead details or message content |
| `timestamp` | DATETIME | Submission date |

## 3. PWA Specification
* **Web App Manifest (`static/manifest.json`):** Sets display properties to `standalone`, sets orientation to `portrait`, defines theme colors (`#1b5e20`), and defines shortcut icons.
* **Service Worker (`static/service-worker.js`):** Implements cache-first loading for local assets (`style.css`, `main.js`, icons) and pre-caches the home shell. Includes safe network fallbacks for POST queries and API routes.

---

# Part 3: Code Documentation (`CODE_DOCUMENTATION`)

## 1. Directory Tree Structure
```
crop-recommendation/
│
├── app.py                      # Main Flask Backend Server
├── train_model.py              # ML Training & Serialization Script
├── model.pkl                   # Trained Random Forest Model
├── scaler.pkl                  # Trained StandardScaler Model
├── database.db                 # SQLite Database File
├── requirements.txt            # Project Dependencies
├── .python-version             # Python Runtime Pinning File
│
├── reports/                    # Auto-saved report directory
│   ├── users.csv               # User spreadsheet logs
│   └── enquiries.txt           # Structured lead enquiries
│
├── static/                     # Static assets directory
│   ├── css/style.css           # Styling rules
│   ├── js/main.js              # JavaScript controllers
│   ├── manifest.json           # PWA manifest configurations
│   └── service-worker.js       # PWA caching service worker
│
└── templates/                  # Jinja HTML templates
    ├── base.html               # Main base layout wrapper
    ├── welcome.html            # Anti-Autofill onboarding landing page
    ├── index.html              # Central parameters form page
    ├── crop_details.html       # Crop guidelines details page
    ├── dashboard.html          # Stats and charts panel
    ├── history.html            # Prediction log table
    ├── about.html              # Architecture benchmarks
    └── admin.html              # Lead monitoring panel
```

## 2. API Endpoints Reference

### `GET /`
Renders the fullscreen welcome onboarding screen. Purges browser storages and displays clean registration inputs.

### `POST /register-user`
* **Payload:** `{ name, age, phone, language }`
* **Behavior:** Saves details to the `users` table and `feedback` table. Simulates an SMTP alert console log for lead allocation. Writes details to `reports/users.csv` and `reports/enquiries.txt`.

### `GET /app`
Renders the manual parameter entry form.

### `POST /recommend`
* **Payload:** `{ N, P, K, temperature, humidity, ph, rainfall }`
* **Behavior:** Scales inputs, runs classifier inference, saves prediction to SQLite, and returns predicted crop details.

### `GET /crop-details/<crop_name>`
Renders the full guideline page for the specified crop. Includes a dynamic prediction PDF download link.

### `GET /download-pdf/<prediction_id>`
Generates and streams a custom-designed PDF certificate containing prediction confidence, grew guidelines, and nutrient ratings.

### `GET /fetch-weather?city=<city_name>`
Geocodes city name and fetches temperature/humidity from the Open-Meteo API.

---

# Part 4: Deployment Guide (`TECHNICAL_DOCUMENTATION`)

Deploying the system on **Render** (Free Tier):

1. **GitHub Connection:** Push the repository to GitHub.
2. **Create Web Service:** Go to `render.com` -> click **New +** -> **Web Service** -> select your repository.
3. **Environment Settings:**
   * **Runtime:** `Python`
   * **Build Command:** `pip install -r requirements.txt`
   * **Start Command:** `gunicorn app:app`
   * **Instance Type:** `Free`
4. **Deploy:** Click **Create Web Service**. The `.python-version` file will automatically pin the runtime environment to **Python 3.10.12**, resolving compilation errors.