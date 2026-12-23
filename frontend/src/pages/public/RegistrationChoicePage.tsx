import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '@/assets/volunteerconnect-logo.png'

type AccountType = 'volunteer' | 'association'

const choices: {
  type: AccountType
  title: string
  description: string
  path: string
}[] = [
  {
    type: 'volunteer',
    title: 'Je suis un bénévole',
    description: 'Je souhaite trouver et participer à des missions.',
    path: '/register/volunteer',
  },
  {
    type: 'association',
    title: 'Je suis une association',
    description: 'Je souhaite publier des missions et gérer des bénévoles.',
    path: '/register/association',
  },
]

export function RegistrationChoicePage() {
  const [selectedType, setSelectedType] = useState<AccountType | null>(null)
  const selectedChoice = choices.find((choice) => choice.type === selectedType)

  return (
    <main className="account-choice-page">
      <section className="account-choice-panel">
        <div className="account-choice-brand">
          <img src={logo} alt="VolunteerConnect" className="mx-auto h-auto w-64 max-w-full object-contain mix-blend-multiply sm:w-72" />
        </div>
        <h1>Créer un compte</h1>
        <p className="account-choice-subtitle">
          Rejoignez notre communauté de bénévoles<br className="hidden sm:block" /> et d’associations.
        </p>

        <div className="account-choice-list" role="radiogroup" aria-label="Type de compte">
          {choices.map((choice) => {
            const selected = choice.type === selectedType
            return (
              <button
                key={choice.type}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setSelectedType(choice.type)}
                className={'account-choice-option' + (selected ? ' is-selected' : '')}
              >
                <span className="account-choice-icon">
                  {choice.type === 'volunteer' ? <VolunteersIcon /> : <AssociationIcon />}
                </span>
                <span className="account-choice-copy">
                  <strong>{choice.title}</strong>
                  <span>{choice.description}</span>
                </span>
                {selected ? (
                  <span className="account-choice-check" aria-hidden="true"><CheckIcon /></span>
                ) : (
                  <span className="account-choice-arrow" aria-hidden="true"><ChevronIcon /></span>
                )}
              </button>
            )
          })}
        </div>

        {selectedChoice && (
          <Link className="account-choice-continue" to={selectedChoice.path}>
            Continuer <span aria-hidden="true">→</span>
          </Link>
        )}

        <div className="account-choice-footer">
          <span>Vous avez déjà un compte ?</span>
          <Link to="/login">Se connecter</Link>
        </div>
      </section>
    </main>
  )
}

function VolunteersIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="account-choice-svg">
      <circle cx="24" cy="11" r="5" />
      <circle cx="10" cy="19" r="4" />
      <circle cx="38" cy="19" r="4" />
      <path d="M13 38v-3c0-6 5-10 11-10s11 4 11 10v3H13Z" />
      <path d="M4 35v-2c0-4 2-7 6-8m34 10v-2c0-4-2-7-6-8" />
    </svg>
  )
}

function AssociationIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="account-choice-svg">
      <path d="M7 42V7h21v35M28 19h13v23M3 42h42" />
      <path d="M13 14h4m-4 7h4m-4 7h4m-4 7h4m7-21h1m-1 7h1m-1 7h1m12 0h1m-1 7h1" />
    </svg>
  )
}

function CheckIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.4 3.2 7.6-7.4" /></svg>
}

function ChevronIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 3 7 7-7 7" /></svg>
}
