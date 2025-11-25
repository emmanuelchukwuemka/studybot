from . import db
from datetime import datetime

class BehaviorEvent(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    event_type = db.Column(db.String(50), nullable=False)  # phone_detected, screen_recording, off_task, focus_lost
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    description = db.Column(db.Text)
    severity = db.Column(db.String(20))  # low, medium, high, critical
    related_lesson_id = db.Column(db.Integer, db.ForeignKey('lesson.id'))
    related_assignment_id = db.Column(db.Integer, db.ForeignKey('assignment.id'))
    event_metadata = db.Column(db.Text)  # JSON string for additional data
    
    # Relationships
    user = db.relationship('User', backref='behavior_events')
    lesson = db.relationship('Lesson', backref='behavior_events')
    assignment = db.relationship('Assignment', backref='behavior_events')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'event_type': self.event_type,
            'timestamp': self.timestamp.isoformat() if self.timestamp else None,
            'description': self.description,
            'severity': self.severity,
            'related_lesson_id': self.related_lesson_id,
            'related_assignment_id': self.related_assignment_id,
            'event_metadata': self.event_metadata
        }

class FocusSession(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    start_time = db.Column(db.DateTime, default=datetime.utcnow)
    end_time = db.Column(db.DateTime)
    duration_minutes = db.Column(db.Integer)
    focus_score = db.Column(db.Integer)  # 0-100
    activity_type = db.Column(db.String(50))  # lesson, assignment, study
    related_lesson_id = db.Column(db.Integer, db.ForeignKey('lesson.id'))
    related_assignment_id = db.Column(db.Integer, db.ForeignKey('assignment.id'))
    
    # Relationships
    user = db.relationship('User', backref='focus_sessions')
    lesson = db.relationship('Lesson', backref='focus_sessions')
    assignment = db.relationship('Assignment', backref='focus_sessions')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'start_time': self.start_time.isoformat() if self.start_time else None,
            'end_time': self.end_time.isoformat() if self.end_time else None,
            'duration_minutes': self.duration_minutes,
            'focus_score': self.focus_score,
            'activity_type': self.activity_type,
            'related_lesson_id': self.related_lesson_id,
            'related_assignment_id': self.related_assignment_id
        }