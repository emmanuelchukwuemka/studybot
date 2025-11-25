from . import db
from datetime import datetime

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256))
    role = db.Column(db.String(20), default='student')
    first_name = db.Column(db.String(50))
    last_name = db.Column(db.String(50))
    profile_picture = db.Column(db.String(256))
    date_of_birth = db.Column(db.Date)
    phone_number = db.Column(db.String(20))
    address = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_active = db.Column(db.Boolean, default=True)
    last_login = db.Column(db.DateTime)
    
    # Student specific fields
    grade_level = db.Column(db.String(10))
    school = db.Column(db.String(100))
    parent_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    
    # Teacher specific fields
    subject_specialization = db.Column(db.String(100))
    years_of_experience = db.Column(db.Integer)
    
    # Admin specific fields
    school_affiliation = db.Column(db.String(100))
    
    # Relationships
    parent = db.relationship('User', remote_side=[id], backref='children')

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'role': self.role,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'profile_picture': self.profile_picture,
            'date_of_birth': self.date_of_birth.isoformat() if self.date_of_birth else None,
            'phone_number': self.phone_number,
            'address': self.address,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'is_active': self.is_active,
            'last_login': self.last_login.isoformat() if self.last_login else None,
            'grade_level': self.grade_level,
            'school': self.school,
            'parent_id': self.parent_id,
            'subject_specialization': self.subject_specialization,
            'years_of_experience': self.years_of_experience,
            'school_affiliation': self.school_affiliation
        }

    def get_full_name(self):
        if self.first_name and self.last_name:
            return f"{self.first_name} {self.last_name}"
        return self.username