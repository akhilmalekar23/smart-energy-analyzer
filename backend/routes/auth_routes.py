from flask import Blueprint, request, jsonify
from backend.db import users_collection

auth_bp = Blueprint('auth', __name__)

# ==============================
# SIGNUP
# ==============================
@auth_bp.route('/signup', methods=['POST'])
def signup():

    try:

        data = request.json

        name = data.get("name")

        email = data.get("email")

        password = data.get("password")

        # CHECK EXISTING USER
        existing_user = users_collection.find_one({

            "email": email
        })

        if existing_user:

            return jsonify({

                "status": "error",

                "message": "User already exists"
            })

        # CREATE NEW USER
        user = {

            "name": name,

            "email": email,

            "password": password,

            "house_type": "",

            "members": 0,

            "appliances": [],

            "temporary_members": []
        }

        result = users_collection.insert_one(user)

        return jsonify({

            "status": "success",

            "message": "Signup Successful",

            "user_id": str(
                result.inserted_id
            )
        })

    except Exception as e:

        return jsonify({

            "status": "error",

            "message": str(e)
        })


# ==============================
# LOGIN
# ==============================
@auth_bp.route('/login', methods=['POST'])
def login():

    try:

        data = request.json

        email = data.get("email")

        password = data.get("password")

        user = users_collection.find_one({

            "email": email,

            "password": password
        })

        if not user:

            return jsonify({

                "status": "error",

                "message":
                "Invalid Email or Password"
            })

        # CHECK PROFILE STATUS
        profile_exists = False

        if (
            "house_type" in user and
            user.get("house_type") != "" and
            len(user.get("appliances", [])) > 0
        ):

            profile_exists = True

        return jsonify({

            "status": "success",

            "message": "Login Successful",

            "user_id": str(user["_id"]),

            "name": user["name"],

            "profile_exists": profile_exists
        })

    except Exception as e:

        return jsonify({

            "status": "error",

            "message": str(e)
        })