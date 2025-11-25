from flask import Blueprint, request, jsonify
from models import db
from models.lesson import Lesson, LessonProgress
from models.user import User
from functools import wraps

lessons_bp = Blueprint('lessons', __name__)

def role_required(*roles):
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            # In a real implementation, you would check the user's role from the token
            # For now, we'll just allow all roles to proceed
            return f(*args, **kwargs)
        return decorated_function
    return decorator

@lessons_bp.route('/lessons', methods=['GET'])
def get_lessons():
    try:
        # Get query parameters
        subject = request.args.get('subject')
        grade_level = request.args.get('grade_level')
        published_only = request.args.get('published', 'true').lower() == 'true'
        
        # Build query
        query = Lesson.query
        if subject:
            query = query.filter_by(subject=subject)
        if grade_level:
            query = query.filter_by(grade_level=grade_level)
        if published_only:
            query = query.filter_by(is_published=True)
            
        lessons = query.all()
        return jsonify([lesson.to_dict() for lesson in lessons]), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching lessons', 'error': str(e)}), 500

@lessons_bp.route('/lessons', methods=['POST'])
@role_required('teacher', 'admin')
def create_lesson():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['title', 'subject', 'grade_level', 'created_by']
        for field in required_fields:
            if field not in data:
                return jsonify({'message': f'Missing required field: {field}'}), 400
        
        # Create new lesson
        lesson = Lesson(
            title=data['title'],
            description=data.get('description'),
            subject=data['subject'],
            grade_level=data['grade_level'],
            content=data.get('content'),
            video_url=data.get('video_url'),
            duration_minutes=data.get('duration_minutes'),
            difficulty_level=data.get('difficulty_level'),
            created_by=data['created_by'],
            is_published=data.get('is_published', False),
            thumbnail_url=data.get('thumbnail_url'),
            tags=','.join(data.get('tags', [])) if data.get('tags') else None
        )
        
        db.session.add(lesson)
        db.session.commit()
        
        return jsonify(lesson.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Error creating lesson', 'error': str(e)}), 500

@lessons_bp.route('/lessons/<int:lesson_id>', methods=['GET'])
def get_lesson(lesson_id):
    try:
        lesson = Lesson.query.get(lesson_id)
        if not lesson:
            return jsonify({'message': 'Lesson not found'}), 404
            
        return jsonify(lesson.to_dict()), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching lesson', 'error': str(e)}), 500

@lessons_bp.route('/lessons/<int:lesson_id>/progress', methods=['POST'])
def update_lesson_progress(lesson_id):
    try:
        data = request.get_json()
        user_id = data.get('user_id')
        
        if not user_id:
            return jsonify({'message': 'Missing user_id'}), 400
            
        # Check if progress record already exists
        progress = LessonProgress.query.filter_by(user_id=user_id, lesson_id=lesson_id).first()
        
        if not progress:
            # Create new progress record
            progress = LessonProgress(
                user_id=user_id,
                lesson_id=lesson_id,
                progress_percentage=data.get('progress_percentage', 0),
                time_spent_minutes=data.get('time_spent_minutes', 0),
                is_completed=data.get('is_completed', False),
                focus_score=data.get('focus_score'),
                confusion_flags=data.get('confusion_flags', 0)
            )
            db.session.add(progress)
        else:
            # Update existing progress record
            progress.progress_percentage = data.get('progress_percentage', progress.progress_percentage)
            progress.time_spent_minutes = data.get('time_spent_minutes', progress.time_spent_minutes)
            progress.is_completed = data.get('is_completed', progress.is_completed)
            progress.focus_score = data.get('focus_score', progress.focus_score)
            progress.confusion_flags = data.get('confusion_flags', progress.confusion_flags)
            
        db.session.commit()
        return jsonify(progress.to_dict()), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Error updating lesson progress', 'error': str(e)}), 500

@lessons_bp.route('/lessons/<int:lesson_id>/progress/<int:user_id>', methods=['GET'])
def get_lesson_progress(lesson_id, user_id):
    try:
        progress = LessonProgress.query.filter_by(user_id=user_id, lesson_id=lesson_id).first()
        if not progress:
            return jsonify({'message': 'Progress not found'}), 404
            
        return jsonify(progress.to_dict()), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching lesson progress', 'error': str(e)}), 500