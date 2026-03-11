from sqlalchemy import Column, Integer, Float, ForeignKey
from database import Base

class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)
    cooperation = Column(Float, default=0.0)
    forgiveness = Column(Float, default=0.0)
    retaliation = Column(Float, default=0.0)
    withdrawal = Column(Float, default=0.0)
    repairInitiation = Column(Float, default=0.0)

class SimulationResult(Base):
    __tablename__ = "simulation_results"

    id = Column(Integer, primary_key=True, index=True)
    userProfileId = Column(Integer, ForeignKey("user_profiles.id"))
    partnerProfileId = Column(Integer, ForeignKey("user_profiles.id"))
    cooperationProbability = Column(Float, default=0.0)
    escalationProbability = Column(Float, default=0.0)
    withdrawalProbability = Column(Float, default=0.0)
    repairProbability = Column(Float, default=0.0)
    exploitationProbability = Column(Float, default=0.0)
