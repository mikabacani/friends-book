import Link from "next/link"
import { FriendForm } from "@/components/friend-form"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Add a friend</CardTitle>
          <CardDescription>Birthday and city, nothing more.</CardDescription>
        </CardHeader>
        <CardContent>
          <FriendForm />
        </CardContent>
      </Card>
      <Link
        href="/friends"
        className="text-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        View all friends →
      </Link>
    </main>
  )
}
