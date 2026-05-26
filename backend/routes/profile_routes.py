from flask import Blueprint, request, jsonify
from backend.db import users_collection
from bson import ObjectId

profile_bp = Blueprint('profile', __name__)

# ==============================
# CREATE PROFILE
# ==============================
@profile_bp.route('/create-profile', methods=['POST'])
def create_profile():
    try:
        data = request.json
        user_id = data.get("user_id")
        profile_name = data.get("profile_name")
        house_type = data.get("house_type")
        members = data.get("members")
        appliances = data.get("appliances")

        users_collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {
                "name": profile_name,
                "house_type": house_type,
                "members": members,
                "appliances": appliances
            }}
        )

        return jsonify({"status": "success", "message": "Profile Saved Successfully"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# ==============================
# GET PROFILE
# ==============================
@profile_bp.route('/get-profile/<user_id>', methods=['GET'])
def get_profile(user_id):
    try:
        user = users_collection.find_one({"_id": ObjectId(user_id)})

        if not user:
            return jsonify({"status": "error", "message": "User not found"})

        user["_id"] = str(user["_id"])

        return jsonify({"status": "success", "data": user})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# ==============================
# UPDATE APPLIANCES
# ==============================
@profile_bp.route('/update-appliances', methods=['POST'])
def update_appliances():
    try:
        data = request.json
        user_id = data.get("user_id")
        new_appliances = data.get("appliances")

        user = users_collection.find_one({"_id": ObjectId(user_id)})
        existing_apps = user.get("appliances", [])
        updated_apps = existing_apps + new_appliances

        users_collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {"appliances": updated_apps}}
        )

        return jsonify({"status": "success", "message": "Appliances Updated"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# ==============================
# ADD MEMBER
# ==============================
@profile_bp.route('/add-member', methods=['POST'])
def add_member():
    try:
        data = request.json
        user_id = data.get("user_id")
        member_name = data.get("member_name")
        days_stayed = data.get("days_stayed")

        user = users_collection.find_one({"_id": ObjectId(user_id)})
        members = user.get("temporary_members", [])

        members.append({
            "member_name": member_name,
            "days_stayed": days_stayed
        })

        users_collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {"temporary_members": members}}
        )

        return jsonify({"status": "success", "message": "Member Added"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})


# ==============================
# DELETE APPLIANCE ✅ NEW
# ==============================
@profile_bp.route('/delete-appliance', methods=['POST'])
def delete_appliance():
    try:
        data = request.json
        user_id = data.get("user_id")
        appliance_name = data.get("appliance_name")

        user = users_collection.find_one({"_id": ObjectId(user_id)})
        appliances = user.get("appliances", [])

        # Remove the appliance by name
        updated = [a for a in appliances if a.get("name") != appliance_name]

        users_collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {"appliances": updated}}
        )

        return jsonify({"status": "success", "message": "Appliance Deleted"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})