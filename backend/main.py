from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# CORS Middleware
origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Models
class ClassifyRequest(BaseModel):
    k: int

class ChatRequest(BaseModel):
    prompt: str

# API Endpoints
@app.post("/api/classify")
async def classify_point(request: ClassifyRequest):
    if request.k < 5:
        return {"result": "Red"}
    else:
        return {"result": "Blue"}

@app.get("/api/get-code/knn")
async def get_code():
    return {
        "code": """
import numpy as np

def euclidean_distance(x1, x2):
    return np.sqrt(np.sum((x1 - x2)**2))

class KNN:
    def __init__(self, k=3):
        self.k = k

    def fit(self, X, y):
        self.X_train = X
        self.y_train = y

    def predict(self, X):
        y_pred = [self._predict(x) for x in X]
        return np.array(y_pred)

    def _predict(self, x):
        # Compute distances between x and all examples in the training set
        distances = [euclidean_distance(x, x_train) for x_train in self.X_train]
        # Sort by distance and return indices of the first k neighbors
        k_indices = np.argsort(distances)[:self.k]
        # Extract the labels of the k nearest neighbor training samples
        k_nearest_labels = [self.y_train[i] for i in k_indices]
        # Return the most common class label
        most_common = Counter(k_nearest_labels).most_common(1)
        return most_common[0][0]
"""
    }

@app.get("/api/get-concept/knn")
async def get_concept():
    return {
        "concept": "k-Nearest Neighbors (k-NN) is a simple, supervised machine learning algorithm that can be used for both classification and regression tasks. It's a non-parametric method, meaning it doesn't make any assumptions about the underlying data distribution. The core idea is to classify a new data point based on the majority class of its 'k' closest neighbors in the feature space."
    }

@app.post("/api/chat-with-ai")
async def chat_with_ai(request: ChatRequest):
    return {"response": f"This is the AI's answer to: {request.prompt}"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
