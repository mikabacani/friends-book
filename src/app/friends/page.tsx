import Link from "next/link"
import { formatBirthday, getFriends } from "@/lib/friends"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export const metadata = { title: "Friends · Address Book" }

export default async function FriendsPage() {
  const friends = await getFriends()

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-16">
      <div className="mb-8 flex items-baseline justify-between">
        <h1 className="tracking-tight">Friends</h1>
        <Link
          href="/"
          className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          ← Add a friend
        </Link>
      </div>

      {friends.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No friends yet. <Link href="/" className="underline">Add your first one.</Link>
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Birthday</TableHead>
              <TableHead>City</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {friends.map((f) => (
              <TableRow key={f.id}>
                <TableCell className="font-medium">
                  {f.firstName} {f.lastName}
                </TableCell>
                <TableCell>{formatBirthday(f.birthday)}</TableCell>
                <TableCell>{f.city}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </main>
  )
}
