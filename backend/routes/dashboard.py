from flask import Blueprint, jsonify
from models.submission import Submission
from utils.detector import calculate_similarity

dashboard_bp = Blueprint("dashboard", __name__)

@dashboard_bp.route("/stats", methods=["GET"])
def get_stats():
    submissions = Submission.query.all()
    total = len(submissions)

    if len(submissions) < 2:
        return jsonify({
            "total_uploads": total,
            "latest_score": 0,
            "status": "Low Risk"
        })

    # Compare latest two files
    file1 = submissions[-1]
    file2 = submissions[-2]

    similarity = calculate_similarity(file1.filepath, file2.filepath)

    # Status logic
    if similarity >= 70:
        status = "High Risk"
    elif similarity >= 40:
        status = "Medium Risk"
    else:
        status = "Low Risk"

    return jsonify({
        "total_uploads": total,
        "latest_score": similarity,
        "status": status
    })