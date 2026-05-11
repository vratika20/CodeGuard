import os
import uuid
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from flask_jwt_extended import jwt_required, get_jwt_identity

from extensions import db
from models.submission import Submission

upload_bp = Blueprint("upload", __name__)

UPLOAD_FOLDER = "uploads"
ALLOWED_EXTENSIONS = {"py"}


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


@upload_bp.route("/submit", methods=["POST"])
@jwt_required()
def upload_file():
    try:
        if "file" not in request.files:
            return jsonify({"message": "No file uploaded"}), 400

        file = request.files["file"]

        if file.filename == "":
            return jsonify({"message": "No selected file"}), 400

        if file and allowed_file(file.filename):

            # ✅ UNIQUE FILE NAME (fix overwrite bug)
            unique_name = str(uuid.uuid4()) + "_" + secure_filename(file.filename)

            os.makedirs(UPLOAD_FOLDER, exist_ok=True)

            filepath = os.path.join(UPLOAD_FOLDER, unique_name)
            file.save(filepath)

            student_email = get_jwt_identity()

            # ✅ GET ASSIGNMENT ID
            assignment_id = request.form.get("assignment_id")

            new_submission = Submission(
                student_email=student_email,
                filename=unique_name,
                filepath=filepath,
                language="python",
                assignment_id=assignment_id  # 🔥 NEW
            )

            db.session.add(new_submission)
            db.session.commit()

            return jsonify({
                "message": "Python file uploaded successfully"
            }), 201

        return jsonify({
            "message": "Only .py files are allowed"
        }), 400

    except Exception as e:
        return jsonify({
            "message": str(e)
        }), 