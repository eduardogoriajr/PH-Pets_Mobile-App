import React from 'react'

interface AdoptSuccessViewProps {
  onBackToHome: () => void
  onViewAppointments?: () => void
  darkMode?: boolean
}

export const AdoptSuccessView: React.FC<AdoptSuccessViewProps> = ({
  onBackToHome,
  onViewAppointments,
  darkMode = false
}) => {
  return (
    <div className={`flex-1 flex flex-col justify-between items-center p-8 text-center ${
      darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'
    }`}>
      <div className="flex-1 flex flex-col items-center justify-center max-w-xs">
        <div className="w-52 h-52 mb-6 rounded-3xl overflow-hidden flex items-center justify-center animate-in zoom-in duration-300 bg-white">
          <img
            src="/assets/success_adopt.jpg"
            alt="Adoption Application Success"
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-3xl font-extrabold font-brand tracking-tight text-[#3D1E0B] dark:text-white mb-2">
          Thank you!
        </h1>

        <p className="text-sm text-neutral-500 dark:text-neutral-300 leading-relaxed font-medium">
          An application with the pet owner is successfully created.
        </p>
      </div>

      <div className="w-full pb-6 space-y-2.5">
        {onViewAppointments && (
          <button
            onClick={onViewAppointments}
            className="w-full py-3 border-2 border-[#FA8A34] text-[#FA8A34] font-bold text-sm rounded-full hover:bg-orange-50 transition-all"
          >
            View Appointments
          </button>
        )}
        <button
          onClick={onBackToHome}
          className="w-full py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-sm rounded-full shadow-md transition-all"
        >
          Back to home
        </button>
      </div>
    </div>
  )
}
