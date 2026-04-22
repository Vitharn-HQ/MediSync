from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import hashlib
import time

app = FastAPI(title="MediSync Secure Health API")

class PatientRecord(BaseModel):
    id: str
    name: str
    blood_group: str
    history: List[str]
    last_visit: str

# In-memory simulated encrypted database
DATABASE = {
    "P-101": {
        "id": "P-101",
        "name": "Anand Gupta",
        "blood_group": "B+",
        "history": ["Seasonal Flu", "Allergy Test"],
        "last_visit": "2026-03-15"
    }
}

@app.get("/records/{patient_id}")
async def get_record(patient_id: str):
    if patient_id not in DATABASE:
        raise HTTPException(status_code=404, detail="Patient record not found")
    
    # Simulate a cryptographic integrity check
    record_hash = hashlib.sha256(str(DATABASE[patient_id]).encode()).hexdigest()
    
    return {
        "record": DATABASE[patient_id],
        "integrity_hash": record_hash,
        "authorized_by": "Vitarn Health Network"
    }

@app.post("/records")
async def add_record(record: PatientRecord):
    DATABASE[record.id] = record.dict()
    return {"status": "success", "message": "Record securely stored."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8006)
