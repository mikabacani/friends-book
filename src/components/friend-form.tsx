"use client"

import { useActionState, useEffect, useRef } from "react"
import { addFriend, type FormState } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const initialState: FormState = { ok: false, message: "" }

export function FriendForm() {
  const [state, formAction, pending] = useActionState(addFriend, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.ok) formRef.current?.reset()
  }, [state])

  return (
    <form ref={formRef} action={formAction} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="firstName" label="First name" error={state.errors?.firstName}>
          <Input id="firstName" name="firstName" autoComplete="off"
            aria-invalid={!!state.errors?.firstName} />
        </Field>
        <Field id="lastName" label="Last name" error={state.errors?.lastName}>
          <Input id="lastName" name="lastName" autoComplete="off"
            aria-invalid={!!state.errors?.lastName} />
        </Field>
      </div>
      <Field id="birthday" label="Birthday" error={state.errors?.birthday}>
        <Input id="birthday" name="birthday" type="date"
          aria-invalid={!!state.errors?.birthday} />
      </Field>
      <Field id="city" label="City" error={state.errors?.city}>
        <Input id="city" name="city" autoComplete="off"
          aria-invalid={!!state.errors?.city} />
      </Field>

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Saving…" : "Add friend"}
      </Button>

      {state.message && (
        <p
          role="status"
          className={state.ok ? "text-sm text-muted-foreground" : "text-sm text-destructive"}
        >
          {state.message}
        </p>
      )}
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
