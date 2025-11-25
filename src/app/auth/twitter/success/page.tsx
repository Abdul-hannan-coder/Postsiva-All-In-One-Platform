'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

function TwitterAuthSuccessContent() {
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing')
  const [message, setMessage] = useState('Processing authentication...')

  useEffect(() => {
    const handleSuccess = () => {
      try {
        const success = searchParams.get('success')
        const error = searchParams.get('error')

        if (error) {
          throw new Error(error)
        }

        if (success === 'true') {
          // Check if we're in a popup window
          if (typeof window !== 'undefined' && window.opener && !window.opener.closed) {
            // Send success message to parent window
            window.opener.postMessage(
              {
                type: 'TWITTER_AUTH_SUCCESS',
              },
              window.location.origin
            )
            
            setStatus('success')
            setMessage('Authentication successful! Closing window...')
            
            // Close popup after a short delay
            setTimeout(() => {
              window.close()
            }, 1000)
          } else {
            setStatus('success')
            setMessage('Authentication successful!')
          }
        } else {
          throw new Error('Authentication failed')
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Authentication failed'
        console.error('Error processing Twitter auth success:', err)
        setStatus('error')
        setMessage(errorMessage)
        
        // If in popup, send error to parent
        if (typeof window !== 'undefined' && window.opener && !window.opener.closed) {
          window.opener.postMessage(
            {
              type: 'TWITTER_AUTH_ERROR',
              error: errorMessage,
            },
            window.location.origin
          )
          setTimeout(() => {
            window.close()
          }, 2000)
        }
      }
    }

    handleSuccess()
  }, [searchParams])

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
          </>
        )}
      </div>
    </div>
  )
}

export default function TwitterAuthSuccess() {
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
      <TwitterAuthSuccessContent />
    </Suspense>
  )
}

