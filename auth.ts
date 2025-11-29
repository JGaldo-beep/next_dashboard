import NextAuth from "next-auth"
import TikTok from "next-auth/providers/tiktok"

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [TikTok],
    callbacks: {
        async jwt({ token, account }) {
            if (account) {
                token.accessToken = account.access_token
            }
            return token
        },
        async session({ session, token }) {
            // @ts-ignore
            session.accessToken = token.accessToken
            return session
        },
    },
})
