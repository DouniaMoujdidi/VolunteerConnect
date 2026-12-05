import type { FormEvent } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'

export function RegisterPage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Créer un compte</h1>
      <Card title="Inscription (à brancher)">
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <Input name="firstName" placeholder="Prénom" required />
          <Input name="lastName" placeholder="Nom" required />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="password" type="password" placeholder="Mot de passe" required />
          <Button type="submit">S'inscrire</Button>
        </form>
      </Card>
    </div>
  )
}
