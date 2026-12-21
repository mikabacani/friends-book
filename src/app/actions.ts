"use server"

import { randomUUID } from "crypto"
import { updateTag } from "next/cache"
import { saveFriend } from "@/lib/friends"

export type FormState = {
  ok: boolean
  message: string
  errors?: Partial<Record<"firstName" | "lastName" | "birthday" | "city", string>>
}

export async function addFriend(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const firstName = String(formData.get("firstName") ?? "").trim()
  const lastName = String(formData.get("lastName") ?? "").trim()
  const birthday = String(formData.get("birthday") ?? "").trim()
  const city = String(formData.get("city") ?? "").trim()

  const errors: FormState["errors"] = {}
  if (!firstName) errors.firstName = "First name is required."
  if (!lastName) errors.lastName = "Last name is required."
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthday)) errors.birthday = "Pick a birthday."
  if (!city) errors.city = "City is required."

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please fill in every field.", errors }
  }

  await saveFriend({
    id: randomUUID(),
    firstName,
    lastName,
    birthday,
    city,
    createdAt: new Date().toISOString(),
  })
  updateTag("friends")

  return { ok: true, message: `${firstName} was added to your address book.` }
}
