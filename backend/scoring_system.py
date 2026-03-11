from schemas import QuestionnaireResponses, UserProfileBase

def calculate_score(responses: QuestionnaireResponses) -> UserProfileBase:
    scores = {
        "cooperation": 0.0,
        "forgiveness": 0.0,
        "retaliation": 0.0,
        "withdrawal": 0.0,
        "repairInitiation": 0.0
    }
    counts = {k: 0 for k in scores.keys()}

    def add_score(trait, value):
        scores[trait] += value
        counts[trait] += 1

    # Q1: upset with you
    if responses.q1 == 'A': add_score('cooperation', 1.0)
    elif responses.q1 == 'B': add_score('repairInitiation', 1.0)
    elif responses.q1 == 'C': add_score('retaliation', 0.5)
    elif responses.q1 == 'D': add_score('withdrawal', 1.0)

    # Q2: forgive apology (1-5)
    add_score('forgiveness', (responses.q2 - 1) / 4.0)

    # Q3: criticize unfairly
    if responses.q3 == 'A': add_score('cooperation', 1.0)
    elif responses.q3 == 'B': add_score('retaliation', 0.5)
    elif responses.q3 == 'C': add_score('retaliation', 1.0)
    elif responses.q3 == 'D': add_score('withdrawal', 1.0)

    # Q4: withdraw (1-5)
    add_score('withdrawal', (responses.q4 - 1) / 4.0)

    # Q5: hurt someone
    if responses.q5 == 'A': add_score('repairInitiation', 1.0)
    elif responses.q5 == 'B': add_score('cooperation', 0.5)
    elif responses.q5 == 'C': add_score('withdrawal', 0.5)
    elif responses.q5 == 'D': add_score('withdrawal', 1.0)

    # Q6: escalate conflict (1-5)
    add_score('retaliation', (responses.q6 - 1) / 4.0)

    # Q7: emotionally distant
    if responses.q7 == 'A': add_score('repairInitiation', 1.0)
    elif responses.q7 == 'B': add_score('cooperation', 1.0)
    elif responses.q7 == 'C': add_score('retaliation', 1.0)
    elif responses.q7 == 'D': add_score('withdrawal', 1.0)

    # Q8: initiate reconciliation (1-5)
    add_score('repairInitiation', (responses.q8 - 1) / 4.0)

    # Q9: breaks small promises
    if responses.q9 == 'A': add_score('cooperation', 1.0)
    elif responses.q9 == 'B': add_score('forgiveness', 1.0)
    elif responses.q9 == 'C': add_score('retaliation', 1.0)
    elif responses.q9 == 'D': add_score('withdrawal', 1.0)

    # Q10: return to normal (1-5)
    add_score('forgiveness', (responses.q10 - 1) / 4.0)

    final_scores = {}
    for trait in scores:
        final_scores[trait] = scores[trait] / counts[trait] if counts[trait] > 0 else 0.5

    return UserProfileBase(**final_scores)
