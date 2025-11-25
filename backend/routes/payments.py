from flask import Blueprint, jsonify, request

payments_bp = Blueprint('payments', __name__)

@payments_bp.route('/subscribe', methods=['POST'])
def subscribe():
    data = request.json
    plan_id = data.get('plan_id')
    payment_method = data.get('payment_method')
    
    # Mock payment processing
    if not plan_id:
        return jsonify({"error": "Plan ID required"}), 400
        
    return jsonify({
        "status": "success",
        "message": f"Successfully subscribed to plan {plan_id}",
        "transaction_id": "tx_123456789"
    })

@payments_bp.route('/status/<int:user_id>', methods=['GET'])
def subscription_status(user_id):
    # Mock subscription status
    return jsonify({
        "user_id": user_id,
        "is_active": True,
        "plan": "Premium",
        "next_billing_date": "2023-11-25"
    })
