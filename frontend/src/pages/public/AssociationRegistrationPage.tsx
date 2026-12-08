import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { RegistrationLayout } from '@/layouts/RegistrationLayout'
import {
  getCategories,
  getRegistrationError,
  registerAssociation,
  type AssociationRegistrationPayload,
  type CategoryOption,
} from '@/services/registration'

type AssociationForm = Omit<AssociationRegistrationPayload, 'domaineActionId' | 'conditionsAcceptees'> & {
  domaineActionId: string
  conditionsAcceptees: boolean
}

const initialForm: AssociationForm = {
  nomAssociation: '', description: '', domaineActionId: '', siteWeb: '',
  adresse: '', ville: '', telephoneAssociation: '', statutJuridique: '',
  numeroEnregistrement: '', nomResponsable: '', emailResponsable: '',
  telephoneResponsable: '', fonctionResponsable: '', motDePasse: '',
  confirmationMotDePasse: '', conditionsAcceptees: false,
}
const stepLabels = ['Informations de l’association', 'Informations du responsable', 'Confirmation']

export function AssociationRegistrationPage() {
  const [form, setForm] = useState(initialForm)
  const [categories, setCategories] = useState<CategoryOption[]>([])
  const [logo, setLogo] = useState<File | null>(null)
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    getCategories().then(setCategories)
      .catch((categoryError: unknown) => setError(getRegistrationError(categoryError)))
  }, [])

  function update<K extends keyof AssociationForm>(key: K, value: AssociationForm[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function continueTo(next: number) {
    setError('')
    if (!formRef.current?.reportValidity()) return
    if (step === 2 && form.motDePasse !== form.confirmationMotDePasse) {
      setError('La confirmation du mot de passe ne correspond pas.')
      return
    }
    setStep(next)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (form.motDePasse !== form.confirmationMotDePasse) {
      setStep(2)
      setError('La confirmation du mot de passe ne correspond pas.')
      return
    }
    setLoading(true)
    try {
      const response = await registerAssociation({
        ...form,
        domaineActionId: Number(form.domaineActionId),
      }, logo)
      setSuccess(response.message)
      setStep(4)
    } catch (submitError) {
      setError(getRegistrationError(submitError))
    } finally {
      setLoading(false)
    }
  }

  if (success && step === 4) {
    return (
      <RegistrationLayout title="Demande envoyée !" subtitle={success}>
        <div className="text-center">
          <span className="mx-auto mb-5 grid size-20 place-items-center rounded-full bg-blue-100 text-4xl text-blue-700">✉</span>
          <p className="mb-6 text-sm text-slate-600">Votre demande est en attente de validation. Vous recevrez une notification après son examen.</p>
          <Link to="/" className="inline-flex rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">Retour à l’accueil</Link>
        </div>
      </RegistrationLayout>
    )
  }

  return (
    <RegistrationLayout title="Créer votre compte association" subtitle="Remplissez les informations ci-dessous pour présenter votre association et créer votre compte." wide>
      <div className="association-stepper" aria-label="Étapes de l’inscription">
        {stepLabels.map((label, index) => {
          const number = index + 1
          const completed = step > number
          return (
            <div className="association-step" key={label} aria-current={step === number ? 'step' : undefined}>
              <span className={'association-step-number ' + (completed || step === number ? 'is-active' : '')}>
                {completed ? '✓' : number}
              </span>
              <span className={step === number ? 'text-slate-800' : 'text-slate-500'}>{label}</span>
              {number < stepLabels.length && <span className="association-step-line" />}
            </div>
          )
        })}
      </div>

      <form ref={formRef} onSubmit={submit}>
        {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

        {step === 1 && (
          <section>
            <StepBanner icon={<BuildingIcon />} title="Informations de l’association" description="Renseignez les informations générales de votre association." />
            <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
              <div className="space-y-3">
                <label className="association-field">Nom de l’association *
                  <input required maxLength={200} value={form.nomAssociation} onChange={(e) => update('nomAssociation', e.target.value)} className="association-input" placeholder="Nom de l’association" />
                </label>
                <label className="association-field">Description *
                  <textarea required value={form.description} onChange={(e) => update('description', e.target.value)} rows={3} className="association-input association-textarea" placeholder="Décrivez votre association, vos objectifs et vos activités…" />
                </label>
                <label className="association-field">Domaine d’action *
                  <select required value={form.domaineActionId} onChange={(e) => update('domaineActionId', e.target.value)} className="association-input">
                    <option value="">Sélectionner un domaine</option>
                    {categories.map((category) => <option key={category.id} value={category.id}>{category.nom}</option>)}
                  </select>
                  {categories.length === 0 && <span className="mt-1 block text-xs font-normal text-amber-700">Aucun domaine n’est disponible pour le moment.</span>}
                </label>
                <label className="association-field">Site web (optionnel)
                  <input type="url" maxLength={255} value={form.siteWeb} onChange={(e) => update('siteWeb', e.target.value)} className="association-input" placeholder="https://www.exemple.org" />
                </label>
                <label className="association-field">Adresse du siège *
                  <input required maxLength={255} value={form.adresse} onChange={(e) => update('adresse', e.target.value)} className="association-input" placeholder="Adresse complète" />
                </label>
              </div>

              <div className="space-y-3">
                <div className="association-field">
                  Logo de l’association (optionnel)
                  <label className="association-logo-drop">
                    <input type="file" accept="image/png,image/jpeg" aria-label="Ajouter un logo PNG ou JPG, 2 Mo maximum" onChange={(e) => {
                      const file = e.target.files?.[0] ?? null
                      if (file && file.size > 2 * 1024 * 1024) {
                        setError('Le logo ne doit pas dépasser 2 Mo.')
                        e.target.value = ''
                        setLogo(null)
                        return
                      }
                      setError('')
                      setLogo(file)
                    }} />
                    {logo ? <span className="text-sm font-semibold text-blue-700">{logo.name}</span> : <>
                      <ImageIcon />
                      <span>Cliquez pour ajouter un logo</span>
                      <span className="text-xs font-normal text-slate-500">(PNG, JPG, max 2 Mo)</span>
                    </>}
                  </label>
                </div>
                <label className="association-field">Ville *
                  <input required maxLength={100} value={form.ville} onChange={(e) => update('ville', e.target.value)} className="association-input" placeholder="Ville" />
                </label>
                <label className="association-field">Téléphone *
                  <input required maxLength={30} value={form.telephoneAssociation} onChange={(e) => update('telephoneAssociation', e.target.value)} className="association-input" placeholder="Numéro de téléphone" />
                </label>
                <label className="association-field">Statut juridique *
                  <select required value={form.statutJuridique} onChange={(e) => update('statutJuridique', e.target.value)} className="association-input">
                    <option value="">Sélectionner un statut</option>
                    {['Association à but non lucratif', 'Fondation', 'Coopérative', 'Autre'].map((status) => <option key={status}>{status}</option>)}
                  </select>
                </label>
                <label className="association-field">Numéro d’enregistrement (optionnel)
                  <input maxLength={100} value={form.numeroEnregistrement} onChange={(e) => update('numeroEnregistrement', e.target.value)} className="association-input" placeholder="Ex. : RNA, SIRET, …" />
                </label>
              </div>
            </div>
            <div className="association-actions">
              <Link to="/register" className="association-button association-button-secondary">Annuler</Link>
              <button type="button" onClick={() => continueTo(2)} className="association-button association-button-primary">Suivant</button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section>
            <StepBanner icon={<PersonIcon />} title="Informations du responsable" description="Ces informations seront utilisées pour gérer le compte association." />
            <div className="space-y-3">
              <label className="association-field">Nom complet *
                <input required maxLength={150} autoComplete="name" value={form.nomResponsable} onChange={(e) => update('nomResponsable', e.target.value)} className="association-input" placeholder="Nom et prénom" />
              </label>
              <label className="association-field">Email *
                <input required type="email" maxLength={255} autoComplete="email" value={form.emailResponsable} onChange={(e) => update('emailResponsable', e.target.value)} className="association-input" placeholder="Adresse email" />
              </label>
              <label className="association-field">Téléphone *
                <input required maxLength={30} autoComplete="tel" value={form.telephoneResponsable} onChange={(e) => update('telephoneResponsable', e.target.value)} className="association-input" placeholder="Numéro de téléphone" />
              </label>
              <label className="association-field">Fonction dans l’association *
                <input required maxLength={120} value={form.fonctionResponsable} onChange={(e) => update('fonctionResponsable', e.target.value)} className="association-input" placeholder="Ex. : Président, Coordinateur, Trésorier, …" />
              </label>
              <label className="association-field">Mot de passe *
                <span className="association-password">
                  <input required minLength={8} pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" title="8 caractères minimum, avec au moins une lettre et un chiffre" type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={form.motDePasse} onChange={(e) => update('motDePasse', e.target.value)} className="association-input" placeholder="Créer un mot de passe" />
                  <button type="button" aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} onClick={() => setShowPassword(!showPassword)}><EyeIcon /></button>
                </span>
              </label>
              <label className="association-field">Confirmer le mot de passe *
                <span className="association-password">
                  <input required type={showConfirmation ? 'text' : 'password'} autoComplete="new-password" value={form.confirmationMotDePasse} onChange={(e) => update('confirmationMotDePasse', e.target.value)} className="association-input" placeholder="Confirmer le mot de passe" />
                  <button type="button" aria-label={showConfirmation ? 'Masquer la confirmation' : 'Afficher la confirmation'} onClick={() => setShowConfirmation(!showConfirmation)}><EyeIcon /></button>
                </span>
              </label>
            </div>
            <div className="association-actions">
              <button type="button" onClick={() => setStep(1)} className="association-button association-button-secondary">Retour</button>
              <button type="button" onClick={() => continueTo(3)} className="association-button association-button-primary">Suivant</button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="space-y-5">
            <StepBanner icon={<BuildingIcon />} title="Vérifiez vos informations" description="Veuillez vérifier les informations ci-dessous avant d’envoyer votre demande." />
            <ReviewCard title="Informations de l’association" onEdit={() => setStep(1)}>
              <Review label="Nom" value={form.nomAssociation} />
              <Review label="Domaine" value={categories.find((item) => String(item.id) === form.domaineActionId)?.nom ?? ''} />
              <Review label="Ville" value={form.ville} />
              <Review label="Téléphone" value={form.telephoneAssociation} />
              <Review label="Adresse" value={form.adresse} />
              <Review label="Statut juridique" value={form.statutJuridique} />
              <Review label="Site web" value={form.siteWeb} />
              <Review label="Enregistrement" value={form.numeroEnregistrement} />
              <Review label="Logo" value={logo?.name ?? 'Non fourni'} />
              <div className="sm:col-span-2"><Review label="Description" value={form.description} /></div>
            </ReviewCard>
            <ReviewCard title="Informations du responsable" onEdit={() => setStep(2)}>
              <Review label="Nom" value={form.nomResponsable} />
              <Review label="Email" value={form.emailResponsable} />
              <Review label="Téléphone" value={form.telephoneResponsable} />
              <Review label="Fonction" value={form.fonctionResponsable} />
            </ReviewCard>
            <label className="flex items-start gap-3 text-sm leading-5 text-slate-700">
              <input type="checkbox" required checked={form.conditionsAcceptees} onChange={(e) => update('conditionsAcceptees', e.target.checked)} className="mt-1 size-4 accent-blue-600" />
              <span>J’accepte les <a href="/conditions" className="font-semibold underline">conditions d’utilisation</a> et la <a href="/confidentialite" className="font-semibold underline">politique de confidentialité</a>.</span>
            </label>
            <div className="association-actions">
              <button type="button" onClick={() => setStep(2)} className="association-button association-button-secondary">Retour</button>
              <button type="submit" disabled={loading} className="association-button association-button-primary disabled:opacity-60">{loading ? 'Envoi en cours…' : 'Envoyer ma demande'}</button>
            </div>
          </section>
        )}
      </form>
    </RegistrationLayout>
  )
}

function StepBanner({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="association-banner">
      <span className="association-banner-icon">{icon}</span>
      <span><strong>{title}</strong><span>{description}</span></span>
    </div>
  )
}

function ReviewCard({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 p-4">
      <div className="mb-3 flex justify-between gap-3">
        <h3 className="font-bold">{title}</h3>
        <button type="button" onClick={onEdit} className="text-sm font-semibold text-blue-700 underline">Modifier</button>
      </div>
      <dl className="grid gap-2 text-sm sm:grid-cols-2">{children}</dl>
    </section>
  )
}

function Review({ label, value }: { label: string; value: string }) {
  return <div className="min-w-0"><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt><dd className="break-words text-slate-900">{value || '—'}</dd></div>
}

function BuildingIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-none stroke-current stroke-[1.8]"><path d="M4 21V4h11v17M15 10h5v11M8 8h3m-3 4h3m-3 4h3m7-1h1m-1 3h1M2 21h20" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function PersonIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-none stroke-current stroke-[1.8]"><circle cx="12" cy="7" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2z" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function ImageIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="mb-1 size-7 fill-none stroke-current stroke-[1.7]"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function EyeIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-[1.8]"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>
}

