from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

import models
import schemas
from database import engine, get_db
from scoring_system import calculate_score
from simulation_engine import run_simulation

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Relationship Simulation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/submit-questionnaire", response_model=schemas.UserProfile)
def submit_questionnaire(responses: schemas.QuestionnaireResponses, db: Session = Depends(get_db)):
    profile_base = calculate_score(responses)
    db_profile = models.UserProfile(**profile_base.dict())
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile

@app.post("/simulate-interaction", response_model=schemas.SimulationResult)
def simulate_interaction(req: schemas.SimulationRequest, db: Session = Depends(get_db)):
    user_prof = db.query(models.UserProfile).filter(models.UserProfile.id == req.userProfileId).first()
    partner_prof = db.query(models.UserProfile).filter(models.UserProfile.id == req.partnerProfileId).first()
    
    if not user_prof or not partner_prof:
        raise HTTPException(status_code=404, detail="Profile not found")

    outcome = run_simulation(schemas.UserProfileBase(**user_prof.__dict__), schemas.UserProfileBase(**partner_prof.__dict__))
    
    db_result = models.SimulationResult(
        userProfileId=user_prof.id,
        partnerProfileId=partner_prof.id,
        **outcome.dict()
    )
    db.add(db_result)
    db.commit()
    db.refresh(db_result)
    return db_result

@app.get("/simulation-results/{result_id}", response_model=schemas.SimulationResult)
def get_simulation_result(result_id: int, db: Session = Depends(get_db)):
    res = db.query(models.SimulationResult).filter(models.SimulationResult.id == result_id).first()
    if not res:
        raise HTTPException(status_code=404, detail="Result not found")
    return res
