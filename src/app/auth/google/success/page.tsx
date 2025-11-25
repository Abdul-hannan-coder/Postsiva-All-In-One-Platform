'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { 
  generateSessionId, 
  setSessionId, 
  setActiveUserId,
} from '@/lib/auth'
import { STORAGE_KEYS } from '@/lib/hooks/auth/authConstants'

function GoogleAuthSuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing')
  const [message, setMessage] = useState('Processing authentication...')

  useEffect(() => {
    const handleSuccess = async () => {
      try {
        // Extract parameters from URL
        const token = searchParams.get('token')
        const user = searchParams.get('user')
        const email = searchParams.get('email')
        const success = searchParams.get('success')

        // Validate required parameters
        if (!token || !email || success !== 'true') {
          throw new Error('Missing required authentication parameters')
        }

        // Construct user object
        const userData = {
          id: user || email.split('@')[0], // Use email prefix as ID if user not provided
          email: email,
          username: user || email.split('@')[0],
          full_name: user || email.split('@')[0],
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }

        // Helper function to process auth and store data
        const processAuth = async (): Promise<void> => {
          // Check if there's already an active session with a different user
          const existingToken = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)
          const existingUser = localStorage.getItem(STORAGE_KEYS.USER_DATA)

          if (existingToken && existingUser) {
            try {
              const existingUserData = JSON.parse(existingUser)
              if (existingUserData.email !== email) {
                console.warn('⚠️ Google login with different account detected')
                // Clear existing session
                localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
                localStorage.removeItem(STORAGE_KEYS.USER_DATA)
                localStorage.removeItem(STORAGE_KEYS.SESSION_ID)
                localStorage.removeItem(STORAGE_KEYS.ACTIVE_USER_ID)
                localStorage.removeItem(STORAGE_KEYS.USER_ID)
              }
            } catch (error) {
              console.error('❌ Error checking existing session:', error)
            }
          }

          // Generate new session ID
          const newSessionId = generateSessionId()

          // Store authentication data
          localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token)
          localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData))
          localStorage.setItem(STORAGE_KEYS.USER_ID, userData.id)
          
          // Save session data
          setSessionId(newSessionId)
          setActiveUserId(userData.id)

          console.log('✅ Google authentication successful')

          // Quietly fetch and cache Gemini API key (non-blocking, ignore errors)
          try {
            const res = await fetch('https://backend.postsiva.com/gemini-keys/', {
              method: 'GET',
              headers: {
                'accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
            })
            if (res.ok) {
              const data = await res.json() as { api_key_preview?: string; is_active?: boolean } | null | undefined
              if (data) {
                if (data.api_key_preview) {
                  localStorage.setItem(STORAGE_KEYS.GEMINI_API_KEY_PREVIEW, String(data.api_key_preview))
                }
                localStorage.setItem(STORAGE_KEYS.HAS_GEMINI_KEY, String(!!(data.api_key_preview || data.is_active)))
                console.log('🔑 Cached Gemini key presence from server')
              } else {
                localStorage.setItem(STORAGE_KEYS.HAS_GEMINI_KEY, 'false')
                localStorage.removeItem(STORAGE_KEYS.GEMINI_API_KEY_PREVIEW)
              }
            }
          } catch (e) {
            console.warn('⚠️ Gemini key fetch failed (ignored)')
          }
        }

        // Check if we're in a popup window
        if (typeof window !== 'undefined' && window.opener && !window.opener.closed) {
          // We're in a popup - send message to parent and close
          try {
            // Process auth in popup's localStorage (will be accessible to parent via postMessage)
            await processAuth()
            
            // Send success message to parent window
            window.opener.postMessage(
              {
                type: 'GOOGLE_AUTH_SUCCESS',
                token: token,
                user: userData,
              },
              window.location.origin
            )
            
            setStatus('success')
            setMessage('Authentication successful! Closing window...')
            
            // Close popup after a short delay
            setTimeout(() => {
              window.close()
            }, 1000)
          } catch (err) {
            console.error('Error sending message to parent:', err)
            // Fallback: process in popup and redirect
            await processAuth()
            setStatus('success')
            setMessage('Authentication successful! Redirecting...')
            setTimeout(() => {
              router.push('/connect')
            }, 1000)
          }
        } else {
          // Not in popup - process normally (direct navigation)
          await processAuth()
          setStatus('success')
          setMessage('Authentication successful! Redirecting...')
          
          // Redirect to dashboard after a short delay
          setTimeout(() => {
            router.push('/connect')
          }, 1000)
        }

      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Authentication failed'
        console.error('Error processing Google auth success:', err)
        setStatus('error')
        setMessage(errorMessage)
        
        // If in popup, send error to parent
        if (typeof window !== 'undefined' && window.opener && !window.opener.closed) {
          window.opener.postMessage(
            {
              type: 'GOOGLE_AUTH_ERROR',
              error: errorMessage,
            },
            window.location.origin
          )
          setTimeout(() => {
            window.close()
          }, 2000)
        } else {
          // Redirect to signin page after error
          setTimeout(() => {
            router.push('/signin?error=google_auth_failed')
          }, 3000)
        }
      }
    }

    handleSuccess()
  }, [searchParams, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-400 to-blue-600">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4 text-center">
        {status === 'processing' && (
          <>
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Processing...</h2>
            <p className="text-gray-600">{message}</p>
          </>
        )}
        {status === 'success' && (
          <>
            <div className="inline-block rounded-full h-12 w-12 bg-green-100 mb-4 flex items-center justify-center">
              <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Success!</h2>
            <p className="text-gray-600">{message}</p>
          </>
        )}
        {status === 'error' && (
          <>
            <div className="inline-block rounded-full h-12 w-12 bg-red-100 mb-4 flex items-center justify-center">
              <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Error</h2>
            <p className="text-gray-600">{message}</p>
            <button
              onClick={() => router.push('/signin')}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Go to Sign In
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default function GoogleAuthSuccess() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-400 to-blue-600">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading...</h2>
          <p className="text-gray-600">Processing authentication...</p>
        </div>
      </div>
    }>
      <GoogleAuthSuccessContent />
    </Suspense>
  )
}

