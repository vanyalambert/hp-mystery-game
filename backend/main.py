from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services.llm import generate_blueprint, generate_scene
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

games = {}  # player_id → game state


class ActionRequest(BaseModel):
    player_id: str
    action: str | None = None   # action is optional now


class AccuseRequest(BaseModel):
    player_id: str
    suspect: str


@app.get("/new_game")
def new_game(player_id: str):
    seed = random.randint(1, 999999)
    blueprint = generate_blueprint(seed)

    games[player_id] = {
        "blueprint": blueprint,
        "clue_index": 0,
        "clues_found": []     # ← FIXED
    }

    return {"blueprint": blueprint}


@app.post("/action")
def action(req: ActionRequest):
    game = games.get(req.player_id)
    if not game:
        return {"error": "Game not found"}

    blueprint = game["blueprint"]

    # Reveal clue automatically
    clue = None
    if game["clue_index"] < len(blueprint["clues"]):
        clue = blueprint["clues"][game["clue_index"]]
        game["clue_index"] += 1
        game["clues_found"].append(clue)

    scene = generate_scene(blueprint, req.action)

    return {"scene": scene, "clue": clue}


@app.post("/clue")
def reveal_clue(req: ActionRequest):
    """Reveal one clue per button press."""
    game = games.get(req.player_id)
    if not game:
        return {"error": "Start a new case first"}

    blueprint = game["blueprint"]
    clues = blueprint["clues"]
    found = game["clues_found"]

    if len(found) < len(clues):
        next_clue = clues[len(found)]
        found.append(next_clue)
        return {"clue": next_clue}
    else:
        return {"clue": "No more clues available!"}


@app.post("/accuse")
def accuse(req: AccuseRequest):
    game = games.get(req.player_id)
    if not game:
        return {"error": "Start a new case first"}

    killer = game["blueprint"]["killer"]

    if req.suspect.lower() == killer.lower():
        return {"result": "WIN", "message": f"Correct! The killer is {killer}."}
    else:
        return {"result": "LOSE", "message": f"Wrong! The real killer was {killer}."}
