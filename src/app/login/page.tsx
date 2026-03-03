"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { createClient } from "@/utils/supabase/client"
import { useRouter } from "next/navigation"

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true)
    const [identifier, setIdentifier] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [successMsg, setSuccessMsg] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    const prepareEmail = (id: string) => {
        const trimmed = id.trim()
        if (trimmed.toLowerCase() === 'admin') {
            return 'admin@luxurynail.com'
        }
        return trimmed
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setSuccessMsg(null)

        const finalEmail = prepareEmail(identifier)

        if (!finalEmail.includes('@')) {
            setError('Please enter a valid email address.')
            setLoading(false)
            return
        }

        if (isLogin) {
            const { error } = await supabase.auth.signInWithPassword({
                email: finalEmail,
                password,
            })

            if (error) {
                setError(error.message)
                setLoading(false)
            } else {
                router.push('/admin/dashboard')
                router.refresh()
            }
        } else {
            const { error } = await supabase.auth.signUp({
                email: finalEmail,
                password,
            })

            if (error) {
                setError(error.message)
                setLoading(false)
            } else {
                setSuccessMsg('Registration successful! You can now log in.')
                setIsLogin(true) // Switch to login view
                setLoading(false)
            }
        }
    }

    return (
        <div className="flex-1 flex items-center justify-center bg-background py-24 px-4">
            <div className="bg-card w-full max-w-md p-8 md:p-10 rounded-3xl border border-primary/20 shadow-2xl">

                <div className="flex rounded-full bg-background p-1 mb-8 border border-primary/20">
                    <button
                        type="button"
                        onClick={() => setIsLogin(true)}
                        className={`flex-1 py-2 text-sm font-semibold rounded-full transition-colors ${isLogin ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Sign In
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsLogin(false)}
                        className={`flex-1 py-2 text-sm font-semibold rounded-full transition-colors ${!isLogin ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Register Account
                    </button>
                </div>

                <div className="text-center mb-8">
                    <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
                        {isLogin ? 'Welcome Back' : 'Create an Account'}
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        {isLogin ? 'Sign in to access your bookings and profile.' : 'Join us to easily manage your luxury appointments.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm text-center border border-destructive/20">
                            {error}
                        </div>
                    )}
                    {successMsg && (
                        <div className="bg-green-500/10 text-green-500 p-3 rounded-lg text-sm text-center border border-green-500/20">
                            {successMsg}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                            Email Address <span className="text-muted-foreground font-normal">(or Username)</span>
                        </label>
                        <Input
                            type="text"
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            placeholder={isLogin ? "email@example.com or 'admin'" : "email@example.com"}
                            required
                            className="bg-background border-primary/20 focus-visible:ring-primary py-6"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Password</label>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="bg-background border-primary/20 focus-visible:ring-primary py-6"
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg rounded-xl"
                    >
                        {loading ? "Processing..." : isLogin ? "Sign In" : "Create Account"}
                    </Button>
                </form>
            </div>
        </div>
    )
}
