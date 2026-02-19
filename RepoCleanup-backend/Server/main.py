import os
from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import List, Optional
import joblib
from fastapi.middleware.cors import CORSMiddleware

# Placeholder for the ClassificationItem class


class ClassificationItem(BaseModel):
    label: str
    title: str
    body: str

# Placeholder for the Issue class


class Issue(BaseModel):
    url: str
    number: int
    state: str
    user: str
    title: Optional[str] = Field(default="")
    body: Optional[str] = Field(default="")


origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,   # Required if sending cookies or auth headers
    allow_methods=["*"],      # Allows GET, POST, OPTIONS, etc.
    # Allows all headers (Content-Type, Authorization, etc.)
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "Hello World"}


@app.post("/classify-issues")
async def classify(request: List[Issue]):
    print(request)
    MODEL_URI = os.path.join('model', 'model.pkl')
    binary_classifier = joblib.load(MODEL_URI)
    response = [{"issue_title": issue[1].title,"issue_body": issue[1].body, "issue_number": issue[1].number, "issue_label": binary_classifier.predict([f"{issue[1].title} {issue[1].body}"])[0], "issue_state": issue[1].state, "issue_user": issue[1].user, "issue_url": issue[1].url}
               for issue in enumerate(request)]
    return response


@app.post("/classify-issue")
async def classify(request):
    # Placeholder for the classification logic
    return {"issue_id": request.issue_id, "issue_label": "spam"}

# Run the app using `uvicorn` by executing:
# uvicorn app:app --reload
