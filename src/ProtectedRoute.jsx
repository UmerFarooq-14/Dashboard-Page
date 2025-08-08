import React from 'react'
import useAppStore from './store'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
    const { userId } = useAppStore()
    if (!userId) {
        return <Navigate to={"/login"} replace />
    }
    return children;
}

export default ProtectedRoute;
