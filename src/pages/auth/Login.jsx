import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('buyer')
    const { login, user } = useAuth()
    const navigate = useNavigate()

    // Redirect when user is authenticated
    useEffect(() => {
        if (user) {
            const routes = {
                admin: '/admin',
                buyer: '/buyer',
                seller: '/seller',
                surveyor: '/surveyor',
                lawyer: '/lawyer',
            }

            // Handle multi-role users
            if (user.roles && Array.isArray(user.roles)) {
                // For users with multiple roles, redirect to their primary role dashboard
                // Seller role takes precedence if present
                const primaryRole = user.roles.includes('seller') ? 'seller' : user.roles[0];
                navigate(routes[primaryRole] || '/buyer');
            } else {
                // Single role users (backward compatibility)
                navigate(routes[user.role] || routes[role] || '/buyer'); // Fallback to selected role if user.role missing or just generic default
            }
        }
    }, [user, navigate, role])

    const handleSubmit = (e) => {
        e.preventDefault()
        login(email, password, role)
        // Navigation is handled by useEffect
    }

    const handleRoleChange = (e) => {
        setRole(e.target.value)
    }

    return (
        <div className="min-h-screen bg-neutral flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">ANYIGBA</div>
                    <CardTitle>Sign in to your account</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                                I am a
                            </label>
                            <Select
                                id="role"
                                name="role"
                                value={role}
                                onChange={handleRoleChange}
                            >
                                <option value="buyer">Buyer</option>
                                <option value="seller">Seller</option>
                                <option value="surveyor">Surveyor</option>
                                <option value="lawyer">Lawyer</option>
                                <option value="admin">Admin</option>
                            </Select>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="your.email@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex items-center">
                            <input
                                id="remember"
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                                Remember me
                            </label>
                        </div>

                        <Button type="submit" className="w-full">
                            Sign In
                        </Button>

                        <div className="text-center text-sm text-gray-600">
                            <a href="#" className="text-primary hover:underline">Forgot password?</a>
                            {' | '}
                            <a href="#" className="text-primary hover:underline">Support</a>
                        </div>

                        <div className="text-center text-sm text-gray-600">
                            Don&apos;t have an account?{' '}
                            <Link to="/register" className="text-primary hover:underline font-medium">
                                Sign up
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}