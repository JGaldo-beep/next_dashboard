import { signIn, signOut, auth } from "@/auth"
import { Button } from "@/components/ui/button"
import { LogIn, LogOut } from "lucide-react"

export async function AuthButton() {
    const session = await auth()

    if (!session?.user) {
        return (
            <form
                action={async () => {
                    "use server"
                    await signIn("tiktok")
                }}
                className="w-full"
            >
                <Button variant="outline" className="w-full justify-start gap-3" type="submit">
                    <LogIn className="h-4 w-4" />
                    Connect TikTok
                </Button>
            </form>
        )
    }

    return (
        <div className="flex flex-col gap-2 w-full">
            <div className="flex items-center gap-2 px-2 text-sm text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="truncate max-w-[150px]">{session.user.name || session.user.email}</span>
            </div>
            <form
                action={async () => {
                    "use server"
                    await signOut()
                }}
                className="w-full"
            >
                <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive" type="submit">
                    <LogOut className="h-4 w-4" />
                    Disconnect
                </Button>
            </form>
        </div>
    )
}
