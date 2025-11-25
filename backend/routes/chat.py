from flask import Blueprint, jsonify, request

chat_bp = Blueprint('chat', __name__)

# Mock database for chat messages
MOCK_MESSAGES = [
    {"id": 1, "sender": "Teacher", "text": "Welcome to the class!", "timestamp": "10:00 AM"},
    {"id": 2, "sender": "Student", "text": "Hello! Excited to be here.", "timestamp": "10:01 AM"}
]

@chat_bp.route('/history', methods=['GET'])
def get_chat_history():
    return jsonify(MOCK_MESSAGES)

@chat_bp.route('/send', methods=['POST'])
def send_message():
    data = request.json
    new_message = {
        "id": len(MOCK_MESSAGES) + 1,
        "sender": data.get("sender", "Anonymous"),
        "text": data.get("text", ""),
        "timestamp": "Now" # In real app, use datetime
    }
    MOCK_MESSAGES.append(new_message)
    return jsonify(new_message), 201
