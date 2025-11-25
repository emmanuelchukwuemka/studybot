from flask import Blueprint, jsonify

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/student/<int:student_id>', methods=['GET'])
def get_student_analytics(student_id):
    # Mock data for student analytics
    return jsonify({
        "student_id": student_id,
        "progress": {
            "math": 85,
            "science": 72,
            "history": 90
        },
        "recent_activity": [
            {"date": "2023-10-26", "activity": "Completed Math Quiz", "score": 90},
            {"date": "2023-10-25", "activity": "Watched Science Lesson", "duration": "15m"}
        ],
        "strengths": ["Algebra", "World History"],
        "areas_for_improvement": ["Chemistry"]
    })

@analytics_bp.route('/class/<int:class_id>', methods=['GET'])
def get_class_analytics(class_id):
    # Mock data for class analytics
    return jsonify({
        "class_id": class_id,
        "average_score": 78,
        "attendance_rate": 92,
        "top_performers": ["Alice", "Bob", "Charlie"],
        "needs_support": ["David", "Eve"]
    })
