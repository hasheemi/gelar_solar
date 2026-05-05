import { Check, Clock, Upload, FileText } from 'lucide-react'

interface StepperProps {
  currentStep: number
}

export function NetMeteringStepper({ currentStep }: StepperProps) {
  const steps = [
    { num: 1, label: 'Persyaratan', desc: 'Siapkan dokumen' },
    { num: 2, label: 'Upload', desc: 'Unggah berkas' },
    { num: 3, label: 'Review PLN', desc: 'Menunggu proses' },
    { num: 4, label: 'Disetujui', desc: 'Selesai' },
  ]

  return (
    <div className="w-full py-4">
      <div className="flex justify-between relative">
        {/* Progress bar background */}
        <div className="absolute top-4 left-0 w-full h-1 bg-sky-100 -z-10 rounded-full" />
        
        {/* Progress bar fill */}
        <div 
          className="absolute top-4 left-0 h-1 bg-sky-500 -z-10 rounded-full transition-all duration-500" 
          style={{ width: `${(Math.max(0, currentStep - 1) / 3) * 100}%` }}
        />
        
        {steps.map((step) => {
          const isCompleted = currentStep > step.num
          const isActive = currentStep === step.num
          const isUpcoming = currentStep < step.num
          
          return (
            <div key={step.num} className="flex flex-col items-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 mb-2 bg-white transition-colors
                ${isCompleted ? 'border-sky-500 bg-sky-500 text-white' : 
                  isActive ? 'border-sky-500 text-sky-500' : 
                  'border-sky-200 text-sky-200'}
              `}>
                {isCompleted ? <Check size={16} /> : step.num}
              </div>
              <span className={`text-sm font-medium ${isActive || isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                {step.label}
              </span>
              <span className="text-xs text-slate-500 hidden sm:block mt-1">
                {step.desc}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
