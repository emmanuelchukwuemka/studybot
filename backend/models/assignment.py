from . import db
from datetime import datetime

class Assignment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    subject = db.Column(db.String(100), nullable=False)
    grade_level = db.Column(db.String(10), nullable=False)
    due_date = db.Column(db.DateTime, nullable=False)
    created_by = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_published = db.Column(db.Boolean, default=False)
    max_points = db.Column(db.Integer, default=100)
    assignment_type = db.Column(db.String(50))  # homework, quiz, project, exam
    instructions = db.Column(db.Text)
    attachments = db.Column(db.Text)  # JSON string of file URLs
    
    # Relationships
    creator = db.relationship('User', backref='assignments_created')
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'subject': self.subject,
            'grade_level': self.grade_level,
            'due_date': self.due_date.isoformat() if self.due_date else None,
            'created_by': self.created_by,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'is_published': self.is_published,
            'max_points': self.max_points,
            'assignment_type': self.assignment_type,
            'instructions': self.instructions,
            'attachments': self.attachments
        }

class Submission(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    assignment_id = db.Column(db.Integer, db.ForeignKey('assignment.id'), nullable=False)
    student_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    submitted_at = db.Column(db.DateTime, default=datetime.utcnow)
    content = db.Column(db.Text)  # Text submission
    file_urls = db.Column(db.Text)  # JSON string of file URLs
    grade = db.Column(db.Integer)
    feedback = db.Column(db.Text)
    is_graded = db.Column(db.Boolean, default=False)
    graded_at = db.Column(db.DateTime)
    graded_by = db.Column(db.Integer, db.ForeignKey('user.id'))
    plagiarism_score = db.Column(db.Float)  # 0.0 to 1.0
    time_spent_minutes = db.Column(db.Integer)
    
    # Relationships
    assignment = db.relationship('Assignment', backref='submissions')
    student = db.relationship('User', foreign_keys=[student_id], backref='submissions')
    grader = db.relationship('User', foreign_keys=[graded_by], backref='graded_submissions')
    
    def to_dict(self):
        return {
            'id': self.id,
            'assignment_id': self.assignment_id,
            'student_id': self.student_id,
            'submitted_at': self.submitted_at.isoformat() if self.submitted_at else None,
            'content': self.content,
            'file_urls': self.file_urls,
            'grade': self.grade,
            'feedback': self.feedback,
            'is_graded': self.is_graded,
            'graded_at': self.graded_at.isoformat() if self.graded_at else None,
            'graded_by': self.graded_by,
            'plagiarism_score': self.plagiarism_score,
            'time_spent_minutes': self.time_spent_minutes
        }