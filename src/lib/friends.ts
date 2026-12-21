import { createClient } from "@supabase/supabase-js"
import { cacheTag } from "next/cache"

export type Friend = {
  id: string
  firstName: string
  lastName: string
  birthday: string // YYYY-MM-DD
  city: string
  createdAt: string
}

export type NewFriend = Pick<Friend, "firstName" | "lastName" | "birthday" | "city">

// Friends live in the `friends` table in Supabase. These env vars are read
// on the server only; they are never sent to the browser.
function supabase() {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) {
    throw new Error("SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY must be set.")
  }
  return createClient(url, key, { auth: { persistSession: false } })
}

type FriendRow = {
  id: string
  first_name: string
  last_name: string
  birthday: string
  city: string
  created_at: string
}

export async function getFriends(): Promise<Friend[]> {
  "use cache"
  cacheTag("friends")
  const { data, error } = await supabase()
    .from("friends")
    .select("id, first_name, last_name, birthday, city, created_at")
    .order("last_name")
    .order("first_name")
  if (error) throw new Error(`Could not load friends: ${error.message}`)
  return (data as FriendRow[]).map((r) => ({
    id: r.id,
    firstName: r.first_name,
    lastName: r.last_name,
    birthday: r.birthday,
    city: r.city,
    createdAt: r.created_at,
  }))
}

export async function saveFriend(friend: NewFriend): Promise<void> {
  const { error } = await supabase().from("friends").insert({
    first_name: friend.firstName,
    last_name: friend.lastName,
    birthday: friend.birthday,
    city: friend.city,
  })
  if (error) throw new Error(`Could not save friend: ${error.message}`)
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

// "1994-03-14" -> "March 14, 1994" (no Date object, so no timezone slips)
export function formatBirthday(birthday: string): string {
  const [y, m, d] = birthday.split("-").map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}
