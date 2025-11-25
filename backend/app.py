from flask import Flask
from flask_cors import CORS
from config import Config
from models import db
from routes import register_routes

from flask_socketio import SocketIO

socketio = SocketIO()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app)
    db.init_app(app)
    socketio.init_app(app, cors_allowed_origins="*")

    register_routes(app)

    return app

if __name__ == '__main__':
    app = create_app()
    with app.app_context():
        from models.user import User
        from models.lesson import Lesson, LessonProgress
        from models.assignment import Assignment, Submission
        from models.behavior import BehaviorEvent, FocusSession
        db.create_all()
    socketio.run(app, debug=True, port=5000)