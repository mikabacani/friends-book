import { promises as fs } from "fs"
import path from "path"
import { cacheTag } from "next/cache"

export type Friend = {
  id: string
  firstName: string
  lastName: string
  birthday: string // YYYY-MM-DD
  city: string
  createdAt: string
}

// For now, friends live in a plain JSON file. Swap these two functions
// for real database calls later and nothing else needs to change.
const DATA_FILE = path.join(process.cwd(), "data", "friends.json")

async function readFile(): Promise<Friend[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8")
    return JSON.parse(raw) as Friend[]
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return []
    throw err
  }
}

export async function getFriends(): Promise<Friend[]> {
  "use cache"
  cacheTag("friends")
  const friends = await readFile()
  return friends.sort((a, b) =>
    `${a.lastName} ${a.firstName}`.localeCompare(`${b.lastName} ${b.firstName}`)
  )
}

export async function saveFriend(friend: Friend): Promise<void> {
  const friends = await readFile()
  friends.push(friend)
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(friends, null, 2) + "\n")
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
