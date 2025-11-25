from flask import Blueprint, request, jsonify
from models import db
from models.behavior import BehaviorEvent, FocusSession
from models.user import User
from functools import wraps
from datetime import datetime

behavior_bp = Blueprint('behavior', __name__)

def role_required(*roles):
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            # In a real implementation, you would check the user's role from the token
            # For now, we'll just allow all roles to proceed
            return f(*args, **kwargs)
        return decorated_function
    return decorator

@behavior_bp.route('/behavior/events', methods=['POST'])
def create_behavior_event():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['user_id', 'event_type']
        for field in required_fields:
            if field not in data:
                return jsonify({'message': f'Missing required field: {field}'}), 400
        
        # Create new behavior event
        event = BehaviorEvent(
            user_id=data['user_id'],
            event_type=data['event_type'],
            description=data.get('description'),
            severity=data.get('severity'),
            related_lesson_id=data.get('related_lesson_id'),
            related_assignment_id=data.get('related_assignment_id'),
            metadata=data.get('metadata')
        )
        
        db.session.add(event)
        db.session.commit()
        
        return jsonify(event.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Error creating behavior event', 'error': str(e)}), 500

@behavior_bp.route('/behavior/events', methods=['GET'])
@role_required('teacher', 'admin', 'parent')
def get_behavior_events():
    try:
        # Get query parameters
        user_id = request.args.get('user_id')
        event_type = request.args.get('event_type')
        severity = request.args.get('severity')
        limit = request.args.get('limit', 50, type=int)
        
        # Build query
        query = BehaviorEvent.query
        if user_id:
            query = query.filter_by(user_id=user_id)
        if event_type:
            query = query.filter_by(event_type=event_type)
        if severity:
            query = query.filter_by(severity=severity)
            
        events = query.order_by(BehaviorEvent.timestamp.desc()).limit(limit).all()
        return jsonify([event.to_dict() for event in events]), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching behavior events', 'error': str(e)}), 500

@behavior_bp.route('/behavior/focus', methods=['POST'])
def create_focus_session():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['user_id', 'activity_type']
        for field in required_fields:
            if field not in data:
                return jsonify({'message': f'Missing required field: {field}'}), 400
        
        # Parse timestamps if provided
        start_time = None
        end_time = None
        if data.get('start_time'):
            try:
                start_time = datetime.fromisoformat(data['start_time'].replace('Z', '+00:00'))
            except ValueError:
                return jsonify({'message': 'Invalid start_time format. Use ISO format.'}), 400
        if data.get('end_time'):
            try:
                end_time = datetime.fromisoformat(data['end_time'].replace('Z', '+00:00'))
            except ValueError:
                return jsonify({'message': 'Invalid end_time format. Use ISO format.'}), 400
        
        # Calculate duration if both times are provided
        duration_minutes = data.get('duration_minutes')
        if start_time and end_time and not duration_minutes:
            duration_minutes = int((end_time - start_time).total_seconds() / 60)
        
        # Create new focus session
        session = FocusSession(
            user_id=data['user_id'],
            start_time=start_time or datetime.utcnow(),
            end_time=end_time,
            duration_minutes=duration_minutes,
            focus_score=data.get('focus_score'),
            activity_type=data['activity_type'],
            related_lesson_id=data.get('related_lesson_id'),
            related_assignment_id=data.get('related_assignment_id')
        )
        
        db.session.add(session)
        db.session.commit()
        
        return jsonify(session.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Error creating focus session', 'error': str(e)}), 500

@behavior_bp.route('/behavior/focus/user/<int:user_id>', methods=['GET'])
@role_required('teacher', 'admin', 'parent')
def get_user_focus_sessions(user_id):
    try:
        # Get query parameters
        limit = request.args.get('limit', 20, type=int)
        activity_type = request.args.get('activity_type')
        
        # Build query
        query = FocusSession.query.filter_by(user_id=user_id)
        if activity_type:
            query = query.filter_by(activity_type=activity_type)
            
        sessions = query.order_by(FocusSession.start_time.desc()).limit(limit).all()
        return jsonify([session.to_dict() for session in sessions]), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching focus sessions', 'error': str(e)}), 500

@behavior_bp.route('/behavior/analytics/user/<int:user_id>', methods=['GET'])
@role_required('teacher', 'admin', 'parent')
def get_behavior_analytics(user_id):
    try:
        # Get focus statistics
        focus_sessions = FocusSession.query.filter_by(user_id=user_id).all()
        total_focus_time = sum([s.duration_minutes or 0 for s in focus_sessions])
        avg_focus_score = sum([s.focus_score or 0 for s in focus_sessions]) / len(focus_sessions) if focus_sessions else 0
        
        # Get behavior events
        behavior_events = BehaviorEvent.query.filter_by(user_id=user_id).all()
        event_counts = {}
        for event in behavior_events:
            if event.event_type in event_counts:
                event_counts[event.event_type] += 1
            else:
                event_counts[event.event_type] = 1
        
        # Get recent events
        recent_events = BehaviorEvent.query.filter_by(user_id=user_id)\
            .order_by(BehaviorEvent.timestamp.desc())\
            .limit(10)\
            .all()
        
        analytics = {
            'user_id': user_id,
            'total_focus_time_minutes': total_focus_time,
            'average_focus_score': round(avg_focus_score, 2),
            'total_behavior_events': len(behavior_events),
            'event_distribution': event_counts,
            'recent_events': [event.to_dict() for event in recent_events]
        }
        
        return jsonify(analytics), 200
    except Exception as e:
        return jsonify({'message': 'Error fetching behavior analytics', 'error': str(e)}), 500