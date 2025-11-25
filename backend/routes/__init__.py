from .auth import auth_bp
from .lessons import lessons_bp
from .assignments import assignments_bp
from .behavior import behavior_bp
from .ai import ai_bp
from .analytics import analytics_bp
from .chat import chat_bp
from .payments import payments_bp

def register_routes(app):
    app.register_blueprint(auth_bp, url_prefix='/auth')
    app.register_blueprint(lessons_bp, url_prefix='/api')
    app.register_blueprint(assignments_bp, url_prefix='/api')
    app.register_blueprint(behavior_bp, url_prefix='/api')
    app.register_blueprint(ai_bp, url_prefix='/api/ai')
    app.register_blueprint(analytics_bp, url_prefix='/api/analytics')
    app.register_blueprint(chat_bp, url_prefix='/api/chat')
    app.register_blueprint(payments_bp, url_prefix='/api/payments')

    @app.route('/')
    def index():
        return {"message": "StudyBolt API is running!", "status": "success"}