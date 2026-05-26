from pymongo import MongoClient
from dotenv import load_dotenv
import os

# ==============================
# LOAD ENV VARIABLES
# ==============================

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

# ==============================
# MONGODB CONNECTION
# ==============================

try:

    client = MongoClient(MONGO_URI)

    # DATABASE
    db = client["smart_energy_db"]

    # COLLECTIONS
    users_collection = db["users"]

    usage_collection = db["usage_history"]

    # CONNECTION CHECK
    client.admin.command("ping")

    print(
        "MongoDB Connected Successfully ✅"
    )

except Exception as e:

    print(
        "MongoDB Connection Failed ❌"
    )

    print(e)