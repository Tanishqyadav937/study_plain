import { useState, useEffect } from 'react'
import { sendEmailVerification } from 'firebase/auth'
import { AlertCircle, X } from 'lucide-react'

function VerificationBanner({ user }) {
  const [isVisible, setIsVisible] = useState(false)
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (user && !user.emailVerified && user.providerData[0]?.providerId === 'password') {
      setIsVisible(true)
      
      const interval = setInterval(async () => {
        await user.reload()
        if (user.emailVerified) {
          setIsVisible(false)
          clearInterval(interval)
        }
      }, 10000)

      return () => clearInterval(interval)
    }
  }, [user])

  const handleResend = async () => {
    setSending(true)
    setMessage('')
    try {
      await sendEmailVerification(user)
      setMessage('Verification email sent! Check your inbox.')
      setTimeout(() => setMessage(''), 5000)
    } catch (error) {
      setMessage('Error sending email. Please try again.')
    } finally {
      setSending(false)
    }
  }

  if (!isVisible) return null

  return (
    <div className="bg-yellow-500/20 border-b border-yellow-500/30 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-yellow-100">
              Please verify your email. Check your inbox.
              {message && <span className="ml-2 text-yellow-200 font-semibold">{message}</span>}
            </p>
          </div>
          <button
            onClick={handleResend}
            disabled={sending}
            className="px-4 py-1 rounded-full bg-yellow-500/30 hover:bg-yellow-500/40 text-yellow-100 text-sm font-semibold transition-colors disabled:opacity-50"
          >
            {sending ? 'Sending...' : 'Resend'}
          </button>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-yellow-400 hover:text-yellow-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

export default VerificationBanner
