from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token

from extensions import db
from models.user import User

auth_bp = Blueprint("auth", __name__)

# -----------------------------------
# Test Route
# -----------------------------------
@auth_bp.route("/test", methods=["GET"])
def test():
    return jsonify({
        "message": "Auth route working"
    })


# -----------------------------------
# Register User
# -----------------------------------
@auth_bp.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        full_name = data.get("full_name")
        email = data.get("email")
        password = data.get("password")
        role = data.get("role", "student").lower()

        # Validate fields
        if not full_name or not email or not password:
            return jsonify({
                "message": "All fields are required"
            }), 400

        # Allow only student / teacher
        if role not in ["student", "teacher"]:
            return jsonify({
                "message": "Role must be student or teacher"
            }), 400

        # Check existing email
        existing_user = User.query.filter_by(email=email).first()

        if existing_user:
            return jsonify({
                "message": "Email already registered"
            }), 409

        # Hash password
        hashed_password = generate_password_hash(password)

        # Create user
        new_user = User(
            full_name=full_name,
            email=email,
            password=hashed_password,
            role=role
        )

        db.session.add(new_user)
        db.session.commit()

        return jsonify({
            "message": f"{role.capitalize()} registered successfully"
        }), 201

    except Exception as e:
        return jsonify({
            "message": str(e)
        }), 500


# -----------------------------------
# Login User
# -----------------------------------
@auth_bp.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return jsonify({
                "message": "Email and password required"
            }), 400

        # Find user
        user = User.query.filter_by(email=email).first()

        if not user:
            return jsonify({
                "message": "User not found"
            }), 404

        # Verify password
        if not check_password_hash(user.password, password):
            return jsonify({
                "message": "Invalid password"
            }), 401

        # JWT token with role claims
        token = create_access_token(
            identity=user.email,
            additional_claims={
                "role": user.role,
                "name": user.full_name
            }
        )

        return jsonify({
            "message": "Login successful",
            "token": token,
            "name": user.full_name,
            "email": user.email,
            "role": user.role
        }), 200

    except Exception as e:
        return jsonify({
            "message": str(e)
        }), 500