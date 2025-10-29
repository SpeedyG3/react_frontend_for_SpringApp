import React, { useState } from 'react';
import { replyToFeedback } from '../services/api';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const FeedbackReply = () => {
    const [feedbackId, setFeedbackId] = useState('');
    const [adminComment, setAdminComment] = useState('');
    const [allowAdditional, setAllowAdditional] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            await replyToFeedback({
                feedbackId: parseInt(feedbackId, 10),
                adminComment,
                allowAdditional,
            });
            setSuccess('Successfully replied to feedback.');
            // Optionally navigate away or clear form
        } catch (err) {
            console.error(err);
            setError('Failed to reply to feedback. Please check the ID and try again.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <Card title="Reply to Feedback">
                <form onSubmit={handleSubmit}>
                    {error && <p className="text-red-500">{error}</p>}
                    {success && <p className="text-green-500">{success}</p>}
                    <Input
                        label="Feedback ID"
                        type="number"
                        value={feedbackId}
                        onChange={(e) => setFeedbackId(e.target.value)}
                        required
                    />
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="adminComment">
                            Admin Comment
                        </label>
                        <textarea
                            id="adminComment"
                            value={adminComment}
                            onChange={(e) => setAdminComment(e.target.value)}
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="inline-flex items-center">
                            <input
                                type="checkbox"
                                checked={allowAdditional}
                                onChange={(e) => setAllowAdditional(e.target.checked)}
                                className="form-checkbox"
                            />
                            <span className="ml-2">Allow Additional Comments</span>
                        </label>
                    </div>
                    <Button type="submit">Submit Reply</Button>
                </form>
            </Card>
        </div>
    );
};

export default FeedbackReply;
