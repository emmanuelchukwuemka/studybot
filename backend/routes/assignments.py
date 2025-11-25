from flask import Blueprint, request, jsonify
from models import db
from models.assignment import Assignment, Submission
from models.user import User
from functools import wraps
from datetime import datetime

assignments_bp = Blueprint('assignments', __name__)

def role_required(*roles):
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            # In a real implementation, you would check the user's role from the token
            # For now, we'll just allow all roles to proceed
            return f(*args, **kwargs)
        return decorated_function
    return decorator

@assignments_bp.route('/assignments', methods=['GET'])
def get_assignments():
    try:
        # Get query parameters
        subject = request.args.get('subject')
        grade_level = request.args.get('grade_level')
        published_only = request.args.get('published', 'true').lower() == 'true'
        
        # Build query
        query = Assignment.query
        if subject:
            query = query.filter_by(subject=subject)
        if grade_level:
            query = query.filter_by(grade_level=grade_level)
        if published_only:
            query = query.filter_by(is_published=True)
            
        assignments = query.all()
        return jsonify([assignment.to_dict() for assignment in assignments]), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching assignments', 'error': str(e)}), 500

@assignments_bp.route('/assignments', methods=['POST'])
@role_required('teacher', 'admin')
def create_assignment():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['title', 'subject', 'grade_level', 'due_date', 'created_by']
        for field in required_fields:
            if field not in data:
                return jsonify({'message': f'Missing required field: {field}'}), 400
        
        # Parse due_date
        try:
            due_date = datetime.fromisoformat(data['due_date'].replace('Z', '+00:00'))
        except ValueError:
            return jsonify({'message': 'Invalid due_date format. Use ISO format.'}), 400
        
        # Create new assignment
        assignment = Assignment(
            title=data['title'],
            description=data.get('description'),
            subject=data['subject'],
            grade_level=data['grade_level'],
            due_date=due_date,
            created_by=data['created_by'],
            is_published=data.get('is_published', False),
            max_points=data.get('max_points', 100),
            assignment_type=data.get('assignment_type'),
            instructions=data.get('instructions'),
            attachments=data.get('attachments')
        )
        
        db.session.add(assignment)
        db.session.commit()
        
        return jsonify(assignment.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Error creating assignment', 'error': str(e)}), 500

@assignments_bp.route('/assignments/<int:assignment_id>', methods=['GET'])
def get_assignment(assignment_id):
    try:
        assignment = Assignment.query.get(assignment_id)
        if not assignment:
            return jsonify({'message': 'Assignment not found'}), 404
            
        return jsonify(assignment.to_dict()), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching assignment', 'error': str(e)}), 500

@assignments_bp.route('/assignments/<int:assignment_id>/submit', methods=['POST'])
@role_required('student')
def submit_assignment(assignment_id):
    try:
        data = request.get_json()
        student_id = data.get('student_id')
        
        if not student_id:
            return jsonify({'message': 'Missing student_id'}), 400
            
        # Check if assignment exists
        assignment = Assignment.query.get(assignment_id)
        if not assignment:
            return jsonify({'message': 'Assignment not found'}), 404
            
        # Check if submission already exists
        submission = Submission.query.filter_by(assignment_id=assignment_id, student_id=student_id).first()
        
        if not submission:
            # Create new submission
            submission = Submission(
                assignment_id=assignment_id,
                student_id=student_id,
                content=data.get('content'),
                file_urls=data.get('file_urls'),
                time_spent_minutes=data.get('time_spent_minutes')
            )
            db.session.add(submission)
        else:
            # Update existing submission
            submission.content = data.get('content', submission.content)
            submission.file_urls = data.get('file_urls', submission.file_urls)
            submission.time_spent_minutes = data.get('time_spent_minutes', submission.time_spent_minutes)
            
        db.session.commit()
        return jsonify(submission.to_dict()), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Error submitting assignment', 'error': str(e)}), 500

@assignments_bp.route('/assignments/<int:assignment_id>/submissions', methods=['GET'])
@role_required('teacher', 'admin')
def get_submissions(assignment_id):
    try:
        # Check if assignment exists
        assignment = Assignment.query.get(assignment_id)
        if not assignment:
            return jsonify({'message': 'Assignment not found'}), 404
            
        submissions = Submission.query.filter_by(assignment_id=assignment_id).all()
        return jsonify([submission.to_dict() for submission in submissions]), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching submissions', 'error': str(e)}), 500

@assignments_bp.route('/assignments/<int:assignment_id>/grade', methods=['POST'])
@role_required('teacher', 'admin')
def grade_submission(assignment_id):
    try:
        data = request.get_json()
        student_id = data.get('student_id')
        grade = data.get('grade')
        feedback = data.get('feedback')
        
        if not student_id or grade is None:
            return jsonify({'message': 'Missing required fields: student_id, grade'}), 400
            
        # Find the submission
        submission = Submission.query.filter_by(assignment_id=assignment_id, student_id=student_id).first()
        if not submission:
            return jsonify({'message': 'Submission not found'}), 404
            
        # Update submission with grade
        submission.grade = grade
        submission.feedback = feedback
        submission.is_graded = True
        submission.graded_at = datetime.utcnow()
        # In a real implementation, you would set the actual grader ID
        # submission.graded_by = current_user_id
        
        db.session.commit()
        return jsonify(submission.to_dict()), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Error grading submission', 'error': str(e)}), 500