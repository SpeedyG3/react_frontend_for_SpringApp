import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function AdminDashboard() {
	const [stats, setStats] = useState(null);
	const [pending, setPending] = useState([]);

	useEffect(() => {
		api.get('/admin/dashboard')
			.then(res => setStats(res.data))
			.catch(err => console.error('Failed to load dashboard', err))

		api.get('/admin/feedbacks/pending')
			.then(res => setPending(res.data || []))
			.catch(err => console.error('Failed to load pending feedbacks', err))
	}, [])

	return (
		<div className="p-8">
			<div className="flex justify-between items-center mb-4">
				<h1 className="text-2xl font-bold">Admin Dashboard</h1>
				<div>
                    <Link to="/admin/register" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2">
                        Register New Admin
                    </Link>
                    <Link to="/admin/feedback/reply" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                        Reply to Feedback
                    </Link>
                </div>
			</div>
			{stats ? (
				<div className="grid grid-cols-2 gap-4 mb-6">
					<div className="p-4 bg-white shadow rounded">Total Feedbacks: {stats.totalFeedbacks}</div>
					<div className="p-4 bg-white shadow rounded">Pending: {stats.pendingFeedbacks}</div>
					<div className="p-4 bg-white shadow rounded">Replied: {stats.repliedFeedbacks}</div>
					<div className="p-4 bg-white shadow rounded">Average Sentiment: {stats.averageSentiment}</div>
				</div>
			) : (
				<div>Loading stats...</div>
			)}

			<h2 className="text-xl font-semibold mb-2">Pending Feedbacks</h2>
			{pending.length === 0 ? (
				<div>No pending feedbacks</div>
			) : (
				<ul className="space-y-4">
					{pending.map(f => (
						<li key={f.id} className="p-4 bg-white shadow rounded">
							<div className="font-semibold">{f.userName} — {f.userEmail}</div>
							<div className="text-sm mt-1">{f.userComment}</div>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}
