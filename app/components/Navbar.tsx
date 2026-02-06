import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { usePuterStore } from '~/lib/puter'

const Navbar = () => {
    const { auth, isLoading } = usePuterStore()
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
    const confirmationRef = useRef<HTMLDivElement>(null)

    const handleSignIn = async () => {
        await auth.signIn()
    }

    const handleLogout = async () => {
        await auth.signOut()
        setShowLogoutConfirm(false)
    }

    const getUserInitials = (username: string) => {
        return username
            .split(' ')
            .map(name => name.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2)
    }

    // Close confirmation dialog when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (confirmationRef.current && !confirmationRef.current.contains(event.target as Node)) {
                setShowLogoutConfirm(false)
            }
        }

        if (showLogoutConfirm) {
            document.addEventListener('mousedown', handleClickOutside)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [showLogoutConfirm])

    return (
        <nav className='navbar'>
            <Link to="/">
                <p className='text-2xl font-bold text-gradient'>RESUMIND</p>
            </Link>
            <div className="flex items-center gap-2 sm:gap-4">
                {auth.isAuthenticated && (
                    <Link to="/upload" className='primary-button w-fit text-sm sm:text-base px-3 sm:px-4 py-1 sm:py-2'>
                        <span className="hidden sm:inline">Upload Resume</span>
                        <span className="sm:hidden">Upload</span>
                    </Link>
                )}
                
                {auth.isAuthenticated ? (
                    <div className="relative">
                        <button 
                            onClick={() => setShowLogoutConfirm(true)}
                            className="user-profile-button"
                        >
                            <div className="user-avatar">
                                {getUserInitials(auth.user?.username || 'U')}
                            </div>
                            <div className="user-info hidden sm:flex">
                                <span className="username">{auth.user?.username}</span>
                                <span className="user-status">Signed In</span>
                            </div>
                            <svg 
                                className="dropdown-arrow hidden sm:block" 
                                width="16" 
                                height="16" 
                                viewBox="0 0 24 24" 
                                fill="none"
                            >
                                <path 
                                    d="M6 9L12 15L18 9" 
                                    stroke="currentColor" 
                                    strokeWidth="2" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        {showLogoutConfirm && (
                            <div className="logout-confirmation" ref={confirmationRef}>
                                <div className="confirmation-content">
                                    <div className="confirmation-header">
                                        <div className="warning-icon">⚠️</div>
                                        <h3>Sign Out</h3>
                                    </div>
                                    <p>Are you sure you want to sign out?</p>
                                    <div className="confirmation-actions">
                                        <button 
                                            onClick={handleLogout}
                                            className="confirm-logout-btn"
                                        >
                                            Yes, Sign Out
                                        </button>
                                        <button 
                                            onClick={() => setShowLogoutConfirm(false)}
                                            className="cancel-logout-btn"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <button 
                        onClick={handleSignIn}
                        disabled={isLoading}
                        className="sign-in-button text-sm sm:text-base px-3 sm:px-4 py-1 sm:py-2"
                    >
                        {isLoading ? (
                            <div className="flex items-center gap-1 sm:gap-2">
                                <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-white"></div>
                                <span className="hidden sm:inline">Signing In...</span>
                                <span className="sm:hidden">...</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-1 sm:gap-2">
                                <svg 
                                    width="16" 
                                    height="16" 
                                    viewBox="0 0 24 24" 
                                    fill="none"
                                    className="sm:w-5 sm:h-5"
                                >
                                    <path 
                                        d="M15 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H15" 
                                        stroke="currentColor" 
                                        strokeWidth="2" 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round"
                                    />
                                    <path 
                                        d="M10 17L15 12L10 7" 
                                        stroke="currentColor" 
                                        strokeWidth="2" 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round"
                                    />
                                    <path 
                                        d="M15 12H3" 
                                        stroke="currentColor" 
                                        strokeWidth="2" 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                <span className="hidden sm:inline">Sign In</span>
                                <span className="sm:hidden">Login</span>
                            </div>
                        )}
                    </button>
                )}
            </div>
        </nav>
    )
}

export default Navbar
