import React, { useState, useRef } from 'react'
import { ArrowLeft, ChevronDown, ChevronUp, Check, ShieldCheck, Upload, FileCheck2 } from 'lucide-react'

interface SellerVerificationViewProps {
  onBack: () => void
  onVerifiedSuccess: (idType: string) => void
  darkMode?: boolean
}

export const SellerVerificationView: React.FC<SellerVerificationViewProps> = ({
  onBack,
  onVerifiedSuccess,
  darkMode = false
}) => {
  const [openWhatCanISell, setOpenWhatCanISell] = useState(true)
  const [openRequirements, setOpenRequirements] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [selectedIdType, setSelectedIdType] = useState('Philippine National ID')
  const [uploadedFileName, setUploadedFileName] = useState<string>('')
  const [uploadedPreview, setUploadedPreview] = useState<string>('')
  const [verifiedDone, setVerifiedDone] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadedFileName(file.name)
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = () => {
        if (typeof reader.result === 'string') setUploadedPreview(reader.result)
      }
      reader.readAsDataURL(file)
    } else {
      setUploadedPreview('')
    }
  }

  const handleProceed = () => {
    setIsUploading(true)
    setTimeout(() => {
      setIsUploading(false)
      setVerifiedDone(true)
      onVerifiedSuccess(selectedIdType)
    }, 800)
  }

  return (
    <div className={`flex-1 flex flex-col justify-between overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-[#FAFAFA] text-[#222222]'}`}>
      <div>
        <div className={`px-4 pt-3 pb-5 ${darkMode ? 'bg-[#25201E]' : 'bg-[#FDD9B5]'}`}>
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="p-1.5 -ml-1 rounded-full hover:bg-black/5 active:scale-95 transition-transform"
            >
              <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-[#3D1E0B]'} />
            </button>
            <h1 className="font-extrabold text-base tracking-tight text-[#3D1E0B] dark:text-white">
              Seller Verification
            </h1>
            <div className="w-8" />
          </div>
        </div>

        <div className="p-4 space-y-4 -mt-2">
          {/* Card 1 */}
          <div className={`rounded-2xl border p-4 shadow-xs transition-all ${
            darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
          }`}>
            <button
              type="button"
              onClick={() => setOpenWhatCanISell(!openWhatCanISell)}
              className="w-full flex items-center justify-between text-left"
            >
              <h3 className="font-extrabold text-sm">What can I sell?</h3>
              {openWhatCanISell ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {openWhatCanISell && (
              <div className="mt-3 text-xs space-y-3 pt-2 border-t border-neutral-100 dark:border-neutral-700">
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-200 mb-1.5">
                    Pet Products (Approved by FDA/BAI)
                  </h4>
                  <ul className="space-y-1 text-neutral-600 dark:text-neutral-300">
                    {[
                      'Pet food and treats',
                      'Pet grooming products',
                      'Pet accessories',
                      'Pet healthcare items',
                      'Animal feeds and veterinary medicines'
                    ].map((item) => (
                      <li key={item} className="flex items-center space-x-2">
                        <Check size={14} className="text-[#FA8A34] stroke-[3]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-200 mb-1.5">
                    Allowed Pet Services
                  </h4>
                  <ul className="space-y-1 text-neutral-600 dark:text-neutral-300">
                    {[
                      'Pet grooming services',
                      'Pet boarding and daycare',
                      'Pet training and behavior services',
                      'Veterinary consultations and services (licensed professionals only)'
                    ].map((item) => (
                      <li key={item} className="flex items-center space-x-2">
                        <Check size={14} className="text-[#FA8A34] stroke-[3]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Card 2 */}
          <div className={`rounded-2xl border p-4 shadow-xs transition-all ${
            darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
          }`}>
            <button
              type="button"
              onClick={() => setOpenRequirements(!openRequirements)}
              className="w-full flex items-center justify-between text-left"
            >
              <h3 className="font-extrabold text-sm">What are the ID/Permit requirements?</h3>
              {openRequirements ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {openRequirements && (
              <div className="mt-3 text-xs space-y-2.5 pt-2 border-t border-neutral-100 dark:border-neutral-700">
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-[11px]">
                  For individual sellers, at least one valid ID is required. For businesses operating regularly, a valid Business Permit is mandatory to ensure compliance with legal regulations.
                </p>

                <ul className="space-y-1 text-neutral-600 dark:text-neutral-300">
                  {[
                    'Philippine National ID',
                    'Passport',
                    'Driver’s License',
                    'Voters ID',
                    'SSS ID / UMID',
                    'Postal ID'
                  ].map((id) => (
                    <li key={id} className="flex items-center space-x-2">
                      <Check size={14} className="text-[#FA8A34] stroke-[3]" />
                      <span>{id}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Real File ID Upload */}
          <div className={`p-4 rounded-2xl border ${
            darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
          }`}>
            <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 mb-2">
              Select Valid Government ID to Upload
            </label>
            <select
              value={selectedIdType}
              onChange={(e) => setSelectedIdType(e.target.value)}
              className={`w-full p-2.5 rounded-xl border text-xs font-semibold ${
                darkMode ? 'bg-[#181514] border-neutral-700 text-white' : 'bg-transparent border-neutral-200'
              }`}
            >
              <option value="Philippine National ID">Philippine National ID</option>
              <option value="Passport">Passport</option>
              <option value="Driver’s License">Driver’s License</option>
              <option value="Voters ID">Voters ID</option>
              <option value="SSS ID / UMID">SSS ID / UMID</option>
              <option value="Postal ID">Postal ID</option>
            </select>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 border-2 border-dashed border-[#FA8A34]/50 rounded-xl p-4 text-center cursor-pointer hover:bg-orange-50/30 transition-colors"
            >
              {uploadedPreview ? (
                <div className="space-y-2">
                  <img src={uploadedPreview} alt="Uploaded ID" className="h-24 mx-auto rounded-lg object-contain" />
                  <p className="text-xs font-bold text-green-600">{uploadedFileName}</p>
                </div>
              ) : uploadedFileName ? (
                <div className="space-y-1 text-green-600">
                  <FileCheck2 size={24} className="mx-auto" />
                  <p className="text-xs font-bold">{uploadedFileName}</p>
                </div>
              ) : (
                <>
                  <Upload size={22} className="mx-auto text-[#FA8A34] mb-1" />
                  <span className="text-xs font-bold text-neutral-700 dark:text-neutral-200">
                    Tap to upload {selectedIdType} photo
                  </span>
                  <p className="text-[10px] text-neutral-400 mt-0.5">JPG, PNG or PDF up to 10MB</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 safe-bottom">
        <button
          onClick={handleProceed}
          disabled={isUploading}
          className="w-full py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-sm rounded-full shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-70"
        >
          {isUploading ? (
            <span>Verifying Credentials...</span>
          ) : verifiedDone ? (
            <>
              <ShieldCheck size={18} />
              <span>Verification Approved!</span>
            </>
          ) : (
            <span>Proceed Verification Process</span>
          )}
        </button>
      </div>
    </div>
  )
}
