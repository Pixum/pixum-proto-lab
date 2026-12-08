import { useState } from 'react'
import { DesignTemplates } from './DesignTemplates/DesignTemplates'
import { Embossing } from './Embossing/Embossing'
import { Photopicker } from './Photopicker/Photopicker'
import { ProjectBuilder } from './ProjectBuilder/ProjectBuilder'

type Step = 'designs' | 'embossing' | 'photos' | 'builder'

// Copy of the Journey 1 flow (App.tsx), so Journey 2 can change without touching Journey 1.
export function Journey2({ onExit }: { onExit: () => void }) {
  const [step, setStep] = useState<Step>('designs')
  return (
    <>
      {step === 'designs' && <DesignTemplates onBack={onExit} onNext={() => setStep('embossing')} />}
      {step === 'embossing' && <Embossing onBack={() => setStep('designs')} onNext={() => setStep('photos')} />}
      {step === 'photos' && <Photopicker onBack={() => setStep('embossing')} onNext={() => setStep('builder')} />}
      {step === 'builder' && <ProjectBuilder onBack={() => setStep('photos')} onFinish={onExit} />}
    </>
  )
}
