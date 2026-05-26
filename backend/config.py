from dotenv import load_dotenv
import os

# ==============================
# LOAD ENV VARIABLES
# ==============================

load_dotenv()

# ==============================
# SMART ENERGY ANALYZER CONFIG
# ==============================

# ==============================
# MONGODB SETTINGS
# ==============================

MONGO_URI = os.getenv("MONGO_URI")

DB_NAME = "smart_energy_db"

# ==============================
# FLASK SETTINGS
# ==============================

DEBUG = True

HOST = "0.0.0.0"

PORT = 5000

# ==============================
# BILL SETTINGS
# ==============================

RATE_PER_UNIT = 5.8

# ==============================
# APPLICATION SETTINGS
# ==============================

APP_NAME = "Smart Energy Analyzer"

VERSION = "2.0"

# ==============================
# DEFAULT HOUSE TYPES
# ==============================

HOUSE_TYPES = [

    "1BHK",

    "2BHK",

    "3BHK",

    "Villa"
]

# ==============================
# HIGH POWER LIMIT
# ==============================

HIGH_POWER_LIMIT = 1000