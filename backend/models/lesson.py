from . import db
from datetime import datetime

class Lesson(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    subject = db.Column(db.String(100), nullable=False)
    grade_level = db.Column(db.String(10), nullable=False)
    content = db.Column(db.Text)  # Markdown or HTML content
    video_url = db.Column(db.String(500))
    duration_minutes = db.Column(db.Integer)
    difficulty_level = db.Column(db.String(20))  # beginner, intermediate, advanced
    created_by = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_published = db.Column(db.Boolean, default=False)
    thumbnail_url = db.Column(db.String(500))
    tags = db.Column(db.String(500))  # Comma-separated tags
    
    # Relationships
    creator = db.relationship('User', backref='lessons_created')
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'subject': self.subject,
            'grade_level': self.grade_level,
            'content': self.content,
            'video_url': self.video_url,
            'duration_minutes': self.duration_minutes,
            'difficulty_level': self.difficulty_level,
            'created_by': self.created_by,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'is_published': self.is_published,
            'thumbnail_url': self.thumbnail_url,
            'tags': self.tags.split(',') if self.tags else []
        }

class LessonProgress(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    lesson_id = db.Column(db.Integer, db.ForeignKey('lesson.id'), nullable=False)
    progress_percentage = db.Column(db.Integer, default=0)
    time_spent_minutes = db.Column(db.Integer, default=0)
    is_completed = db.Column(db.Boolean, default=False)
    last_accessed = db.Column(db.DateTime, default=datetime.utcnow)
    focus_score = db.Column(db.Integer)  # 0-100 score
    confusion_flags = db.Column(db.Integer, default=0)
    
    # Relationships
    user = db.relationship('User', backref='lesson_progress')
    lesson = db.relationship('Lesson', backref='progress_records')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'lesson_id': self.lesson_id,
            'progress_percentage': self.progress_percentage,
            'time_spent_minutes': self.time_spent_minutes,
            'is_completed': self.is_completed,
            'last_accessed': self.last_accessed.isoformat() if self.last_accessed else None,
            'focus_score': self.focus_score,
            'confusion_flags': self.confusion_flags
        }