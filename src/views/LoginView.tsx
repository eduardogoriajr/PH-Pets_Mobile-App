import React, { useState } from 'react'
import { ArrowLeft, Eye, EyeOff, CheckCircle2, X } from 'lucide-react'
import { UserRole } from '../types'

interface LoginViewProps {
  onBack: () => void
  onLoginSuccess: (payload?: { identifier: string; role: UserRole }) => void
  onGoToRegister: () => void
  darkMode?: boolean
}

export const LoginView: React.FC<LoginViewProps> = ({
  onBack,
  onLoginSuccess,
  onGoToRegister,
  darkMode = false
}) => {
  const [identifier, setIdentifier] = useState('marco.santos@phpets.demo')
  const [password, setPassword] = useState('password123')
  const [role, setRole] = useState<UserRole>('Adopter')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [resetEmail, setResetEmail] = useState('marco.santos@phpets.demo')
  const [resetSent, setResetSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!identifier.trim() || password.trim().length < 4) {
      setErrorMsg('Please enter your email/phone and password (min 4 characters).')
      return
    }
    setErrorMsg('')
    onLoginSuccess({ identifier: identifier.trim(), role })
  }

  return (
    <div className={`flex-1 flex flex-col justify-between p-6 relative ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div>
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-neutral-800'} />
        </button>

        <h1 className="text-3xl font-extrabold mt-4 mb-2 font-brand text-[#FA8A34]">
          Login
        </h1>
        <p className="text-xs text-neutral-400 mb-6">Welcome back to PH PETS</p>

        {/* Multi-User Profile Role Selector */}
        <div className="mb-4">
          <label className="block text-[11px] font-bold mb-1.5 text-neutral-500">
            Continue As
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['Buyer', 'Adopter', 'Seller'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  role === r
                    ? 'bg-[#FA8A34] text-white border-[#FA8A34] shadow-xs'
                    : darkMode
                    ? 'bg-[#25201E] text-neutral-300 border-neutral-700'
                    : 'bg-neutral-50 text-neutral-600 border-neutral-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1 text-neutral-500">
              Email or Phone Number
            </label>
            <input
              type="text"
              placeholder="Input your email or phone number"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode
                  ? 'bg-[#25201E] border-neutral-700 text-white placeholder-neutral-500'
                  : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400'
              }`}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1 text-neutral-500">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Input your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3.5 pr-11 rounded-xl border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                  darkMode
                    ? 'bg-[#25201E] border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-semibold text-red-500">{errorMsg}</p>
          )}

          <div className="text-right pt-1">
            <button
              type="button"
              onClick={() => {
                setResetSent(false)
                setShowForgotModal(true)
              }}
              className="text-xs font-semibold text-[#FA8A34] hover:underline"
            >
              Forgot your password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-base rounded-full shadow-md transition-all"
          >
            Login
          </button>
        </form>

        <div className="text-center mt-5">
          <p className="text-xs text-neutral-500">
            Don’t have an account?{' '}
            <button
              onClick={onGoToRegister}
              className="text-[#FA8A34] font-bold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>

      {/* Social Login Options */}
      <div className="pb-4">
        <div className="relative flex py-3 items-center">
          <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800"></div>
          <span className="flex-shrink mx-4 text-xs text-neutral-400 uppercase tracking-wider font-semibold">
            OR login with
          </span>
          <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800"></div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-1">
          <button
            type="button"
            onClick={() => onLoginSuccess({ identifier: 'marco.santos@phpets.demo', role })}
            className={`flex items-center justify-center py-3 px-4 border rounded-xl font-semibold text-xs space-x-2 transition-all active:scale-95 ${
              darkMode
                ? 'border-neutral-700 text-neutral-200 hover:bg-[#25201E]'
                : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Google</span>
          </button>

          <button
            type="button"
            onClick={() => onLoginSuccess({ identifier: 'marco.santos@phpets.demo', role })}
            className={`flex items-center justify-center py-3 px-4 border rounded-xl font-semibold text-xs space-x-2 transition-all active:scale-95 ${
              darkMode
                ? 'border-neutral-700 text-neutral-200 hover:bg-[#25201E]'
                : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span>Facebook</span>
          </button>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="absolute inset-0 z-50 bg-black/50 flex items-center justify-center p-5">
          <div className={`w-full rounded-3xl p-5 shadow-xl ${darkMode ? 'bg-[#25201E] text-white' : 'bg-white text-[#222222]'}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-extrabold text-sm">Reset Password</h3>
              <button onClick={() => setShowForgotModal(false)} className="p-1 text-neutral-400">
                <X size={18} />
              </button>
            </div>
            {resetSent ? (
              <div className="py-4 text-center space-y-2">
                <CheckCircle2 size={36} className="text-green-500 mx-auto" />
                <p className="text-xs font-bold">Reset link sent to {resetEmail}</p>
                <p className="text-[11px] text-neutral-400">Check your inbox or SMS to continue.</p>
                <button
                  onClick={() => setShowForgotModal(false)}
                  className="mt-2 w-full py-2.5 bg-[#FA8A34] text-white rounded-full text-xs font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-neutral-400">
                  Enter your registered email or mobile number to receive a verification link.
                </p>
                <input
                  type="text"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium ${
                    darkMode ? 'bg-[#181514] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setResetSent(true)}
                  className="w-full py-2.5 bg-[#FA8A34] hover:bg-[#E77520] text-white rounded-full text-xs font-bold"
                >
                  Send Reset Link
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
