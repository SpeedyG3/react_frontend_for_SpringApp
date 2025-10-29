import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { submitAdditionalFeedback } from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

export default function FeedbackView() {
  const [feedback, setFeedback] = useState(null);
  const [additionalFeedback, setAdditionalFeedback] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchFeedback = useCallback(() => {
    api.get('/feedback/my')
      .then(res => {
        setFeedback(res.data);
      })
      .catch(err => {
        console.error('Error fetching feedback:', err);
        if (err.response?.status === 404) {
          navigate('/welcome');
        }
      });
  }, [navigate]);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  const handleAdditionalSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await submitAdditionalFeedback({
        feedbackId: feedback.id,
        additionalFeedback,
      });
      setAdditionalFeedback('');
      fetchFeedback(); // Refresh feedback to show the new comment
    } catch (err) {
      console.error(err);
      setError('Failed to submit additional feedback. Please try again.');
    }
  };

  if (!feedback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your feedback...</p>
        </div>
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4">
    <div className="max-w-3xl mx-auto">
      <Card>
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Feedback Submission</h1>

          {/* <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto"> */}
            {/* {JSON.stringify(feedback, null, 2)} */}
          {/* </pre> */}

          <div className="space-y-6 mt-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-700">Question 1</h2>
              <p className="mt-1 text-gray-600">{feedback.q1}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700">Question 2</h2>
              <p className="mt-1 text-gray-600">{feedback.q2}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700">Question 3</h2>
              <p className="mt-1 text-gray-600">{feedback.q3}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700">Your Comment</h2>
              <p className="mt-1 text-gray-600">{feedback.userComment}</p>
            </div>

            {feedback.adminComment && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h2 className="text-lg font-semibold text-blue-700">Admin Response</h2>
                <p className="mt-1 text-blue-600">{feedback.adminComment}</p>
              </div>
            )}

            {feedback.allowAdditional && !feedback.additionalFeedback && (
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-gray-700">Add Additional Comments</h2>
                <form onSubmit={handleAdditionalSubmit}>
                  {error && <p className="text-red-500">{error}</p>}
                  <textarea
                    value={additionalFeedback}
                    onChange={(e) => setAdditionalFeedback(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mt-2 leading-tight focus:outline-none focus:shadow-outline"
                    required
                  />
                  <Button type="submit" className="mt-2">Submit Additional Feedback</Button>
                </form>
              </div>
            )}

            {feedback.additionalFeedback && (
                <div className="bg-green-50 p-4 rounded-lg">
                    <h2 className="text-lg font-semibold text-green-700">Your Additional Feedback</h2>
                    <p className="mt-1 text-green-600">{feedback.additionalFeedback}</p>
                </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  </div>
);

}