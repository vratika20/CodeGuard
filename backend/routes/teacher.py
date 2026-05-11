from flask import Blueprint, request, jsonify
from models.assignment import Assignment
from extensions import db

teacher_bp = Blueprint("teacher", __name__)

@teacher_bp.route("/create", methods=["POST"])
def create_assignment():
    data = request.get_json()

    assignment = Assignment(
        title=data["title"],
        description=data["description"],
        created_by="teacher"
    )

    db.session.add(assignment)
    db.session.commit()

    return jsonify({"message": "Assignment created"}), 201


@teacher_bp.route("/all", methods=["GET"])
def get_assignments():
    assignments = Assignment.query.all()

    return jsonify([
        {
            "id": a.id,
            "title": a.title,
            "description": a.description
        }
        for a in assignments
    ])

@teacher_bp.route("/stats", methods=["GET"])
def stats():
    from models.user import User
    from models.submission import Submission

    total_students = User.query.filter_by(role="student").count()
    total_submissions = Submission.query.count()

    # You can improve this later with real similarity logic
    high_risk = 0  

    return jsonify({
        "total_students": total_students,
        "submissions": total_submissions,
        "high_risk": high_risk
    })