import React, { useState } from 'react';
import { Check, CreditCard, Shield } from 'lucide-react';
import api from '../../services/api';

const Subscription = () => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const plans = [
        {
            id: 'basic',
            name: 'Basic',
            price: 'Free',
            features: ['Access to basic lessons', 'Limited AI Tutor', 'Standard Support'],
            recommended: false
        },
        {
            id: 'premium',
            name: 'Premium',
            price: '$9.99/mo',
            features: ['Unlimited AI Tutor', 'Advanced Analytics', 'Priority Support', 'Offline Access'],
            recommended: true
        },
        {
            id: 'family',
            name: 'Family',
            price: '$19.99/mo',
            features: ['Up to 5 Students', 'All Premium Features', 'Parent Dashboard', 'Weekly Reports'],
            recommended: false
        }
    ];

    const handleSubscribe = async (planId) => {
        setLoading(true);
        setMessage('');
        try {
            // Mock API call
            const response = await api.post('/payments/subscribe', {
                plan_id: planId,
                payment_method: 'mock_card'
            });
            setMessage(`Successfully subscribed to ${planId} plan!`);
        } catch (error) {
            console.error("Subscription error:", error);
            setMessage('Failed to process subscription. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4 text-gray-900">Choose Your Plan</h1>
                <p className="text-xl text-gray-600">Unlock the full potential of StudyBolt</p>
            </div>

            {message && (
                <div className={`p-4 mb-8 rounded-lg text-center ${message.includes('Success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <div
                        key={plan.id}
                        className={`relative bg-white rounded-2xl shadow-sm border ${plan.recommended ? 'border-indigo-500 ring-2 ring-indigo-500 ring-opacity-50' : 'border-gray-200'
                            } p-8 flex flex-col`}
                    >
                        {plan.recommended && (
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                                Recommended
                            </div>
                        )}

                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                        <div className="text-4xl font-bold text-gray-900 mb-6">{plan.price}</div>

                        <ul className="space-y-4 mb-8 flex-1">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center text-gray-600">
                                    <Check size={20} className="text-green-500 mr-3 flex-shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button
                            onClick={() => handleSubscribe(plan.id)}
                            disabled={loading}
                            className={`w-full py-3 px-6 rounded-xl font-medium transition-all ${plan.recommended
                                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg'
                                    : 'bg-gray-50 text-gray-900 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {loading ? 'Processing...' : 'Get Started'}
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-16 text-center text-gray-500 flex items-center justify-center gap-2">
                <Shield size={16} />
                <span className="text-sm">Secure payment processing via Stripe (Mock)</span>
            </div>
        </div>
    );
};

export default Subscription;
