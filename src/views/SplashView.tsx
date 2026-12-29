import React from 'react'

interface SplashViewProps {
  onGoToLogin: () => void
  onGoToRegister: () => void
}

export const SplashView: React.FC<SplashViewProps> = ({ onGoToLogin, onGoToRegister }) => {
  return (
    <div className="flex-1 flex flex-col justify-between items-center px-8 py-10 bg-[#FDD9B5] min-h-full">
      <div className="flex-1 flex flex-col items-center justify-center text-center max-w-xs mt-6">
        {/* Clean Brand Wordmark */}
        <h1 className="text-[#3D1E0B] font-extrabold text-3xl tracking-wider font-brand mb-3">
          PH PETS
        </h1>

        {/* Brand Paw Logo */}
        <div className="w-44 h-44 rounded-full overflow-hidden shadow-md border-4 border-[#3D1E0B]/10 flex items-center justify-center mb-5 transition-transform hover:scale-105 duration-300 bg-[#FDD9B5]">
          <img
            src="/assets/logo.jpg"
            alt="PH PETS Logo"
            className="w-full h-full object-cover scale-125"
          />
        </div>

        {/* Brand Slogan */}
        <h2 className="text-[#3D1E0B] font-extrabold text-[14px] tracking-wider uppercase leading-snug px-2 font-brand">
          THE ONE-STOP PLATFORM FOR PET LOVERS IN THE PHILIPPINES
        </h2>
      </div>

      {/* Action Buttons */}
      <div className="w-full flex flex-col space-y-3.5 pb-6">
        <button
          onClick={onGoToRegister}
          className="w-full py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-base rounded-full shadow-md transition-all"
        >
          Register
        </button>
        <button
          onClick={onGoToLogin}
          className="w-full py-3.5 bg-white hover:bg-orange-50 active:scale-[0.98] text-[#FA8A34] border-2 border-[#FA8A34] font-bold text-base rounded-full shadow-sm transition-all"
        >
          Login
        </button>
      </div>
    </div>
  )
}
