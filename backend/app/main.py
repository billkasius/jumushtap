from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import sqlite3
import json
from datetime import datetime

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB
def init_db():
    conn = sqlite3.connect('jobs.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            company TEXT NOT NULL,
            category TEXT NOT NULL,
            location TEXT NOT NULL,
            salary TEXT,
            description TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# Models
class Job(BaseModel):
    title: str
    company: str
    category: str
    location: str
    salary: Optional[str] = ""
    description: str

class JobUpdate(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    category: Optional[str] = None
    location: Optional[str] = None
    salary: Optional[str] = None
    description: Optional[str] = None

# Routes
@app.get("/")
def read_root():
    return {"message": "Job Board API"}

@app.get("/api/jobs")
def get_jobs(category: Optional[str] = None, search: Optional[str] = None):
    conn = sqlite3.connect('jobs.db')
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    
    query = "SELECT * FROM jobs WHERE 1=1"
    params = []
    
    if category and category != "all":
        query += " AND category = ?"
        params.append(category)
    
    if search:
        query += " AND (title LIKE ? OR company LIKE ? OR description LIKE ?)"
        search_param = f"%{search}%"
        params.extend([search_param, search_param, search_param])
    
    query += " ORDER BY created_at DESC"
    
    cursor.execute(query, params)
    jobs = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    return jobs

@app.get("/api/jobs/{job_id}")
def get_job(job_id: int):
    conn = sqlite3.connect('jobs.db')
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    
    cursor.execute("SELECT * FROM jobs WHERE id = ?", (job_id,))
    job = cursor.fetchone()
    conn.close()
    
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    return dict(job)

@app.post("/api/jobs")
def create_job(job: Job):
    conn = sqlite3.connect('jobs.db')
    cursor = conn.cursor()
    
    created_at = datetime.now().isoformat()
    
    cursor.execute('''
        INSERT INTO jobs (title, company, category, location, salary, description, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ''', (job.title, job.company, job.category, job.location, job.salary, job.description, created_at))
    
    job_id = cursor.lastrowid
    conn.commit()
    conn.close()
    
    return {"id": job_id, **job.dict(), "created_at": created_at}

@app.put("/api/jobs/{job_id}")
def update_job(job_id: int, job: JobUpdate):
    conn = sqlite3.connect('jobs.db')
    cursor = conn.cursor()
    
    cursor.execute("SELECT * FROM jobs WHERE id = ?", (job_id,))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="Job not found")
    
    update_fields = []
    params = []
    
    if job.title is not None:
        update_fields.append("title = ?")
        params.append(job.title)
    if job.company is not None:
        update_fields.append("company = ?")
        params.append(job.company)
    if job.category is not None:
        update_fields.append("category = ?")
        params.append(job.category)
    if job.location is not None:
        update_fields.append("location = ?")
        params.append(job.location)
    if job.salary is not None:
        update_fields.append("salary = ?")
        params.append(job.salary)
    if job.description is not None:
        update_fields.append("description = ?")
        params.append(job.description)
    
    if update_fields:
        params.append(job_id)
        query = f"UPDATE jobs SET {', '.join(update_fields)} WHERE id = ?"
        cursor.execute(query, params)
        conn.commit()
    
    conn.close()
    return {"message": "Job updated successfully"}

@app.delete("/api/jobs/{job_id}")
def delete_job(job_id: int):
    conn = sqlite3.connect('jobs.db')
    cursor = conn.cursor()
    
    cursor.execute("DELETE FROM jobs WHERE id = ?", (job_id,))
    
    if cursor.rowcount == 0:
        conn.close()
        raise HTTPException(status_code=404, detail="Job not found")
    
    conn.commit()
    conn.close()
    
    return {"message": "Job deleted successfully"}

@app.get("/api/categories")
def get_categories():
    return [
        "Разработка",
        "Дизайн",
        "Маркетинг",
        "Продажи",
        "HR",
        "Финансы",
        "Менеджмент",
        "Другое"
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)