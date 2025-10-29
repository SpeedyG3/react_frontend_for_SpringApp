import { Navigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import api from '../../services/api'

// Very small helper to decode JWT payload without verification (client-side only)
function parseJwt(token) {
	try {
		const payload = token.split('.')[1]
		const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
		return JSON.parse(decodeURIComponent(escape(decoded)))
		} catch {
			return null
		}
}

export default function ProtectedRoute({ children, requiredRole }) {
	const token = localStorage.getItem('token')
	const location = useLocation()
	const [hasFeedback, setHasFeedback] = useState(false)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		if (token && location.pathname === '/survey') {
			api.get('/feedback/my-feedback')
				.then(() => {
					setHasFeedback(true)
					setLoading(false)
				})
				.catch(err => {
					if (err.response?.status === 404) {
						setHasFeedback(false)
					}
					setLoading(false)
				})
		} else {
			setLoading(false)
		}
	}, [token, location.pathname])

	if (!token) {
		// redirect to appropriate login page
		return <Navigate to={requiredRole === 'ADMIN' ? '/admin/login' : '/login'} replace />
	}

	if (requiredRole) {
		const payload = parseJwt(token)
		const role = payload?.role || payload?.rol || payload?.role?.toString()
		if (!role) return <Navigate to={requiredRole === 'ADMIN' ? '/admin/login' : '/login'} replace />
		// some tokens use different claim names; do a simple contains check
		if (role !== requiredRole && role !== 'SUPER_ADMIN') {
			// not authorized
			return <Navigate to="/" replace />
		}
	}

	if (loading) {
		return <div>Loading...</div> // Or a proper loading spinner
	}

	if (location.pathname === '/survey' && hasFeedback) {
		return <Navigate to="/feedback" replace />
	}

	return children
}
