# Technical Documentation: Smart Crop Recommendation System

---

## 📌 Project Details
* **Project Title:** Smart Crop Recommendation System
* **Developer Name:** Kamireddy Chandravardhan Reddy
* **Internship ID:** BOV26O-0501
* **Organization:** Brainovision Solutions India Pvt. Ltd.
* **Date:** July 27, 2026

---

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

### Components:
* **Client Interface (PWA):** Responsive interface compatible with mobile viewports. Implements caching headers and runs a localized client service worker.
* **Flask Backend:** Exposes REST interfaces to execute model inference, parse PDF text structure, query weather telemetry, and build reports.
* **Predictive Pipeline:** Runs scaling matrices and class inferences via pre-trained weights serialized with Pickle.
* **Relational Storage:** Maintains system logs, query details, and onboarding entries with SQLite.

---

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

---

## 3. PWA Specification
* **Web App Manifest (`static/manifest.json`):** Sets display properties to `standalone`, sets orientation to `portrait`, defines theme colors (`#1b5e20`), and defines shortcut icons.
* **Service Worker (`static/service-worker.js`):** Implements cache-first loading for local assets (`style.css`, `main.js`, icons) and pre-caches the home shell. Includes safe network fallbacks for POST queries and API routes.

---

## 4. Deployment Guide
Deploying the system on **Render** (Free Tier):

1. **GitHub Connection:** Push the repository to GitHub.
2. **Create Web Service:** Go to `render.com` -> click **New +** -> **Web Service** -> select your repository.
3. **Environment Settings:**
   * **Runtime:** `Python`
   * **Build Command:** `pip install -r requirements.txt`
   * **Start Command:** `gunicorn app:app`
   * **Instance Type:** `Free`
4. **Deploy:** Click **Create Web Service**. The `.python-version` file will automatically pin the runtime environment to **Python 3.10.12**, resolving compilation errors.
