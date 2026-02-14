import React, { useContext, useEffect, useState } from 'react'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const UserProtectedWrapper = ({ children }) => {
    const navigate = useNavigate()
    const { user, setUser } = useContext(UserDataContext)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem('token')
        
        if (!token || token === 'undefined' || token === 'null') {
            navigate('/login')
            return
        }

        // Check if token is expired
        try {
            const payload = JSON.parse(atob(token.split('.')[1]))
            const currentTime = Math.floor(Date.now() / 1000)
            
            if (payload.exp && payload.exp < currentTime) {
                console.log('🚨 Token expired, redirecting to login')
                localStorage.removeItem('token')
                navigate('/login')
                return
            }
        } catch (e) {
            console.log('🚨 Invalid token format')
            localStorage.removeItem('token')
            navigate('/login')
            return
        }

        const fetchUserProfile = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
                    headers: {
                        Authorization: `bearer ${token}`
                    }
                })
                
                if (response.status === 200) {
                    setUser(response.data)
                }
            } catch (err) {
                console.log('Profile fetch error:', err.response?.status)
                if (err.response?.status === 401) {
                    localStorage.removeItem('token')
                    navigate('/login')
                }
            } finally {
                setIsLoading(false)
            }
        }

        fetchUserProfile()
    }, [navigate, setUser])

    if (isLoading) {
        return <div>Loading...</div>
    }

    return <>{children}</>
}

export default UserProtectedWrapper
