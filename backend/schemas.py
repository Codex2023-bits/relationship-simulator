from pydantic import BaseModel

class QuestionnaireResponses(BaseModel):
    q1: str
    q2: int
    q3: str
    q4: int
    q5: str
    q6: int
    q7: str
    q8: int
    q9: str
    q10: int

class UserProfileBase(BaseModel):
    cooperation: float
    forgiveness: float
    retaliation: float
    withdrawal: float
    repairInitiation: float

class UserProfileCreate(UserProfileBase):
    pass

class UserProfile(UserProfileBase):
    id: int

    class Config:
        orm_mode = True

class SimulationRequest(BaseModel):
    userProfileId: int
    partnerProfileId: int

class SimulationOutcome(BaseModel):
    cooperationProbability: float
    escalationProbability: float
    withdrawalProbability: float
    repairProbability: float
    exploitationProbability: float

class SimulationResult(SimulationOutcome):
    id: int
    userProfileId: int
    partnerProfileId: int

    class Config:
        orm_mode = True
