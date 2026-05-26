from flask import Blueprint, request, jsonify
from backend.db import users_collection, usage_collection
from bson import ObjectId
from datetime import datetime

energy_bp = Blueprint('energy', __name__)

# ==============================
# CALCULATE ENERGY + SAVE HISTORY
# ==============================
@energy_bp.route('/calculate-energy', methods=['POST'])
def calculate_energy():

    try:

        data = request.get_json(force=True)

        user_id = data.get("user_id")
        raw_units = data.get("total_units")

        print("DEBUG RAW UNITS:", raw_units)

        try:
            total_units = float(raw_units)
        except:
            return jsonify({
                "status": "error",
                "message": "Invalid units received from frontend"
            })

        if total_units <= 0:
            return jsonify({
                "status": "error",
                "message": "Units must be greater than 0"
            })

        user = users_collection.find_one({
            "_id": ObjectId(user_id)
        })

        if not user:
            return jsonify({
                "status": "error",
                "message": "User not found"
            })

        appliances = user.get("appliances", [])

        total_watt = sum(
            int(app.get("watt", 0) or 0)
            for app in appliances
        )

        if total_watt == 0:
            return jsonify({
                "status": "error",
                "message": "No valid appliances found"
            })

        breakdown = []

        for app in appliances:
            watt = int(app.get("watt", 0) or 0)
            ratio = watt / total_watt if total_watt else 0
            breakdown.append({
                "name": app.get("name", "Unknown"),
                "watt": watt,
                "units": round(total_units * ratio, 2)
            })

        bill = round(total_units * 5.8, 2)

        # ==============================
        # SAVE TO usage_collection ✅
        # ==============================
        usage_record = {
            "user_id": user_id,
            "name": user.get("name", ""),
            "email": user.get("email", ""),
            "house_type": user.get("house_type", ""),
            "members": user.get("members", 0),
            "total_units": total_units,
            "bill": bill,
            "breakdown": breakdown,
            "appliances_snapshot": appliances,
            "temporary_members": user.get("temporary_members", []),
            "calculated_at": datetime.utcnow().isoformat()
        }

        usage_collection.insert_one(usage_record)

        print("✅ Usage saved to MongoDB")

        return jsonify({
            "status": "success",
            "adjusted_units": total_units,
            "bill": bill,
            "breakdown": breakdown
        })

    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        })


# ==============================
# GET USAGE HISTORY
# ==============================
@energy_bp.route('/get-history/<user_id>', methods=['GET'])
def get_history(user_id):

    try:

        records = list(
            usage_collection.find(
                {"user_id": user_id}
            ).sort("calculated_at", -1).limit(10)
        )

        for record in records:
            record["_id"] = str(record["_id"])

        return jsonify({
            "status": "success",
            "history": records
        })

    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        })