from flask import Blueprint, jsonify, request
# from flask_jwt_extended import jwt_required

from models.submission import Submission
from utils.detector import calculate_similarity

plagiarism_bp = Blueprint("plagiarism", __name__)


@plagiarism_bp.route("/check", methods=["GET"])
# @jwt_required()
def check_plagiarism():

    try:

        # 🔥 GET ASSIGNMENT ID
        assignment_id = request.args.get("assignment_id")

        # 🔥 FILTER BY ASSIGNMENT
        if assignment_id:
            submissions = Submission.query.filter_by(
                assignment_id=assignment_id
            ).all()
        else:
            submissions = Submission.query.all()

        # 🔥 NEED AT LEAST 2 FILES
        if len(submissions) < 2:
            return jsonify([])

        results = []
        seen_pairs = set()

        for i in range(len(submissions)):
            for j in range(i + 1, len(submissions)):

                file1 = submissions[i]
                file2 = submissions[j]

                # 🔥 SKIP SAME FILE
                if file1.filename == file2.filename:
                    continue

                # 🔥 AVOID DUPLICATE COMPARISON
                pair = tuple(
                    sorted([file1.filename, file2.filename])
                )

                if pair in seen_pairs:
                    continue

                seen_pairs.add(pair)

                # 🔥 CALCULATE REAL SIMILARITY
                similarity = calculate_similarity(
                    file1.filepath,
                    file2.filepath
                )

                results.append({
                    "file1": file1.filename,
                    "file2": file2.filename,
                    "student1": file1.student_email,
                    "student2": file2.student_email,
                    "similarity_percent": similarity
                })

        return jsonify(results), 200

    except Exception as e:

        print("ERROR:", str(e))

        return jsonify({
            "message": str(e)
        }), 500