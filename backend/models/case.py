from pydantic import BaseModel
from typing import List, Dict

class CaseBlueprint(BaseModel):
    victim: Dict
    suspects: List[Dict]
    killer: str
    clues: List[Dict]
    locations: List[str]
    crime_method: str
