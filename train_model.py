import os
import numpy as np
import pandas as pd
import pickle
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix

# Create directory for dataset if not exists
os.makedirs('dataset', exist_ok=True)
os.makedirs('static/images', exist_ok=True)

# 1. Define crop profiles representing realistic agricultural needs
# format: (mean, std) for N, P, K, Temp, Humidity, pH, Rainfall
crop_profiles = {
    'Rice': {
        'N': (90, 10), 'P': (47, 5), 'K': (40, 4), 
        'temp': (24, 2), 'hum': (82, 4), 'ph': (6.3, 0.3), 'rain': (230, 20)
    },
    'Wheat': {
        'N': (100, 8), 'P': (58, 6), 'K': (45, 5), 
        'temp': (19, 2), 'hum': (60, 5), 'ph': (6.5, 0.4), 'rain': (70, 10)
    },
    'Maize': {
        'N': (110, 12), 'P': (53, 5), 'K': (38, 4), 
        'temp': (24, 3), 'hum': (68, 5), 'ph': (6.2, 0.4), 'rain': (95, 15)
    },
    'Cotton': {
        'N': (108, 10), 'P': (58, 5), 'K': (45, 4), 
        'temp': (28, 3), 'hum': (61, 6), 'ph': (6.8, 0.5), 'rain': (78, 12)
    },
    'Sugarcane': {
        'N': (132, 12), 'P': (72, 7), 'K': (60, 6), 
        'temp': (29, 2), 'hum': (73, 5), 'ph': (6.6, 0.4), 'rain': (190, 25)
    },
    'Groundnut': {
        'N': (30, 4), 'P': (50, 4), 'K': (40, 4), 
        'temp': (26, 2), 'hum': (62, 5), 'ph': (6.6, 0.3), 'rain': (65, 10)
    },
    'Tomato': {
        'N': (120, 10), 'P': (70, 6), 'K': (80, 8), 
        'temp': (24, 2), 'hum': (70, 5), 'ph': (6.4, 0.3), 'rain': (82, 12)
    },
    'Potato': {
        'N': (110, 8), 'P': (88, 7), 'K': (140, 12), 
        'temp': (18, 2), 'hum': (73, 6), 'ph': (5.7, 0.4), 'rain': (75, 10)
    },
    'Onion': {
        'N': (90, 6), 'P': (50, 4), 'K': (70, 6), 
        'temp': (21, 2), 'hum': (60, 4), 'ph': (6.4, 0.3), 'rain': (62, 8)
    },
    'Soybean': {
        'N': (30, 5), 'P': (70, 6), 'K': (60, 5), 
        'temp': (25, 2), 'hum': (70, 5), 'ph': (6.5, 0.3), 'rain': (80, 12)
    },
    'Chickpea': {
        'N': (28, 4), 'P': (50, 5), 'K': (40, 4), 
        'temp': (20, 2), 'hum': (50, 4), 'ph': (6.8, 0.5), 'rain': (45, 8)
    },
    'Black Gram': {
        'N': (25, 3), 'P': (45, 4), 'K': (35, 3), 
        'temp': (29, 2), 'hum': (62, 6), 'ph': (6.7, 0.4), 'rain': (65, 10)
    },
    'Green Gram': {
        'N': (25, 3), 'P': (45, 4), 'K': (35, 3), 
        'temp': (29, 2), 'hum': (63, 6), 'ph': (6.7, 0.4), 'rain': (60, 8)
    },
    'Pigeon Pea': {
        'N': (25, 3), 'P': (45, 4), 'K': (35, 3), 
        'temp': (26, 3), 'hum': (62, 5), 'ph': (6.7, 0.4), 'rain': (75, 12)
    },
    'Banana': {
        'N': (115, 8), 'P': (80, 6), 'K': (225, 15), 
        'temp': (29, 2), 'hum': (80, 5), 'ph': (6.5, 0.3), 'rain': (200, 20)
    },
    'Mango': {
        'N': (75, 6), 'P': (40, 4), 'K': (50, 4), 
        'temp': (29, 2), 'hum': (60, 5), 'ph': (6.1, 0.4), 'rain': (75, 12)
    },
    'Coconut': {
        'N': (75, 6), 'P': (55, 4), 'K': (135, 10), 
        'temp': (28, 2), 'hum': (80, 4), 'ph': (6.5, 0.6), 'rain': (190, 20)
    },
    'Coffee': {
        'N': (92, 5), 'P': (45, 4), 'K': (100, 6), 
        'temp': (21, 2), 'hum': (80, 4), 'ph': (6.1, 0.3), 'rain': (190, 18)
    },
    'Jute': {
        'N': (82, 4), 'P': (35, 3), 'K': (44, 4), 
        'temp': (29, 2), 'hum': (80, 4), 'ph': (6.7, 0.4), 'rain': (190, 15)
    }
}

np.random.seed(42)
num_samples_per_crop = 150
data_rows = []

for crop, profile in crop_profiles.items():
    for _ in range(num_samples_per_crop):
        N = max(0.0, np.random.normal(profile['N'][0], profile['N'][1]))
        P = max(0.0, np.random.normal(profile['P'][0], profile['P'][1]))
        K = max(0.0, np.random.normal(profile['K'][0], profile['K'][1]))
        temp = np.random.normal(profile['temp'][0], profile['temp'][1])
        hum = np.clip(np.random.normal(profile['hum'][0], profile['hum'][1]), 10.0, 100.0)
        ph = np.clip(np.random.normal(profile['ph'][0], profile['ph'][1]), 3.5, 9.5)
        rain = max(0.0, np.random.normal(profile['rain'][0], profile['rain'][1]))
        
        data_rows.append([N, P, K, temp, hum, ph, rain, crop])

df = pd.DataFrame(data_rows, columns=['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall', 'label'])
csv_path = 'dataset/crop_recommendation.csv'
df.to_csv(csv_path, index=False)
print(f"Generated synthetic dataset with {len(df)} rows and saved to {csv_path}")

# 2. Split dataset into train and test sets
X = df.drop('label', axis=1)
y = df['label']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# 3. Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# 4. Train RandomForest Classifier
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train_scaled, y_train)

# 5. Evaluate the model
y_pred = model.predict(X_test_scaled)
accuracy = accuracy_score(y_test, y_pred)
report = classification_report(y_test, y_pred)

print(f"Model accuracy: {accuracy * 100:.2f}%")
print("\nClassification Report:\n", report)

# Write accuracy report to a text file
with open('accuracy_report.txt', 'w') as f:
    f.write(f"Model accuracy: {accuracy * 100:.2f}%\n\n")
    f.write("Classification Report:\n")
    f.write(report)

# 6. Generate confusion matrix image
try:
    import matplotlib
    matplotlib.use('Agg') # run in headless mode
    import matplotlib.pyplot as plt
    import seaborn as sns
    
    cm = confusion_matrix(y_test, y_pred)
    plt.figure(figsize=(12, 10))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Greens', 
                xticklabels=sorted(crop_profiles.keys()), 
                yticklabels=sorted(crop_profiles.keys()))
    plt.title('Confusion Matrix - Crop Recommendation Model')
    plt.ylabel('Actual Crop')
    plt.xlabel('Predicted Crop')
    plt.tight_layout()
    plt.savefig('static/images/confusion_matrix.png')
    print("Saved confusion matrix image to static/images/confusion_matrix.png")
except Exception as e:
    print(f"Failed to generate confusion matrix plot: {e}")

# 7. Save model and scaler to pickle files
with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)
with open('scaler.pkl', 'wb') as f:
    pickle.dump(scaler, f)

print("Saved model.pkl and scaler.pkl successfully!")
