import { useState } from 'react'
import { DesignTemplates } from './DesignTemplates/DesignTemplates'
import { Embossing } from './Embossing/Embossing'
import { Photopicker } from './Photopicker/Photopicker'
import { ProjectBuilder } from './ProjectBuilder/ProjectBuilder'

type Step = 'designs' | 'embossing' | 'photos' | 'builder'

// Copy of the Journey 2 flow, so Journey 3 can change the Design page without touching Journey 2.
export function Journey3({ onExit }: { onExit: () => void }) {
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
