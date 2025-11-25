from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

# Import all models here to ensure they are registered with SQLAlchemy
from .user import User
from .lesson import Lesson, LessonProgress
from .assignment import Assignment, Submission
from .behavior import BehaviorEvent, FocusSession