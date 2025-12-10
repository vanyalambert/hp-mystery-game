import json
from openai import OpenAI
from pathlib import Path
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def load_prompt(name):
    return Path(f"prompts/{name}.txt").read_text()


def fill_prompt(template, **kwargs):
    for k, v in kwargs.items():
        template = template.replace("{" + k + "}", str(v))
    return template


def generate_blueprint(seed):
    prompt = fill_prompt(load_prompt("blueprint"), seed=seed)

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}]
    )

    text = response.choices[0].message.content

    # DEBUG PRINT
    print("\n\n===== LLM BLUEPRINT OUTPUT =====")
    print(text)
    print("===== END =====\n\n")

    # FIX: remove ```json ...``` wrappers
    clean = text.strip()

    if clean.startswith("```"):
        # split by backticks and take middle content
        parts = clean.split("```")
        if len(parts) >= 2:
            clean = parts[1]  # content between backticks
        clean = clean.replace("json", "", 1).strip()

    if clean.endswith("```"):
        clean = clean[:-3].strip()

    return json.loads(clean)


def generate_scene(blueprint, action):
    prompt = fill_prompt(
        load_prompt("scene"),
        blueprint=json.dumps(blueprint),
        action=action
    )

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    return response.choices[0].message.content
