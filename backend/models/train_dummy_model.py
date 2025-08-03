from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification
import joblib

# Create dummy classification data
X, y = make_classification(n_samples=1000, n_features=4, n_informative=2)

# Train model
clf = RandomForestClassifier()
clf.fit(X, y)

# Save model
joblib.dump(clf, "models/dummy_model.joblib")
print("✅ Dummy model saved to models/dummy_model.joblib")
