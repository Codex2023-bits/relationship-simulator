import random
from typing import List, Tuple, Dict
from schemas import UserProfileBase, SimulationOutcome

ACTIONS = ["Support", "Repair", "Defend", "Withdraw", "Attack"]

def get_action_probabilities(profile: UserProfileBase) -> Dict[str, float]:
    probs = {
        "Support": profile.cooperation,
        "Repair": (profile.repairInitiation + profile.forgiveness) / 2.0,
        "Attack": profile.retaliation,
        "Withdraw": profile.withdrawal,
        "Defend": 0.5 # baseline fallback
    }
    total = sum(probs.values())
    if total > 0:
        return {k: v / total for k, v in probs.items()}
    return {k: 1.0/len(ACTIONS) for k in ACTIONS}

def sample_action(probs: Dict[str, float]) -> str:
    r = random.random()
    cumulative = 0.0
    for action, p in probs.items():
        cumulative += p
        if r <= cumulative:
            return action
    return ACTIONS[-1]

def detect_loops(history: List[Tuple[str, str]]) -> Dict[str, float]:
    loops = {
        "Escalation Loop": 0,
        "Withdrawal Loop": 0,
        "Repair Loop": 0,
        "Exploitation Loop": 0
    }
    total_rounds = len(history)
    
    for i in range(total_rounds - 2):
        u1, p1 = history[i]
        u2, p2 = history[i+1]
        u3, p3 = history[i+2]
        
        # Escalation: Attack -> Defend -> Attack
        if (p1 == "Attack" and u2 == "Defend" and p3 == "Attack") or \
           (u1 == "Attack" and p2 == "Defend" and u3 == "Attack"):
            loops["Escalation Loop"] += 1
            
        # Repair Loop: Conflict (Attack/Defend) -> Repair -> Support
        if p1 in ["Attack", "Defend"] and u2 == "Repair" and p3 == "Support" or \
           u1 in ["Attack", "Defend"] and p2 == "Repair" and u3 == "Support":
            loops["Repair Loop"] += 1

        # Exploitation Loop: Support -> Attack -> Forgiveness (Repair/Support)
        if (u1 == "Support" and p2 == "Attack" and u3 in ["Repair", "Support"]) or \
           (p1 == "Support" and u2 == "Attack" and p3 in ["Repair", "Support"]):
            loops["Exploitation Loop"] += 1

    for i in range(total_rounds - 1):
        u1, p1 = history[i]
        u2, p2 = history[i+1]
        
        # Withdrawal Loop: Attack -> Withdraw
        if (u1 == "Attack" and p2 == "Withdraw") or (p1 == "Attack" and u2 == "Withdraw"):
            loops["Withdrawal Loop"] += 1

    # Normalize roughly to a probability-like score (per 100 rounds)
    # This is a heuristic.
    max_possible = max(1, total_rounds // 2) 
    
    return {
        "cooperationProbability": sum(1 for u, p in history if u == "Support" and p == "Support") / max(1, total_rounds),
        "escalationProbability": min(1.0, loops["Escalation Loop"] / (max_possible / 2)),
        "withdrawalProbability": min(1.0, loops["Withdrawal Loop"] / max_possible),
        "repairProbability": min(1.0, loops["Repair Loop"] / (max_possible / 2)),
        "exploitationProbability": min(1.0, loops["Exploitation Loop"] / (max_possible / 2))
    }

def run_simulation(user_profile: UserProfileBase, partner_profile: UserProfileBase, rounds: int = 100) -> SimulationOutcome:
    u_probs = get_action_probabilities(user_profile)
    p_probs = get_action_probabilities(partner_profile)
    
    history = []
    for _ in range(rounds):
        u_action = sample_action(u_probs)
        p_action = sample_action(p_probs)
        history.append((u_action, p_action))
        
    stats = detect_loops(history)
    return SimulationOutcome(**stats)
