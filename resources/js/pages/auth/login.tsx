import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { Form, Head } from '@inertiajs/react';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
}

export default function Login({
    status,
    canResetPassword,
    canRegister,
}: LoginProps) {
    return (
        <AuthLayout>
            <Head title="Login Page" />

            <main className="flex min-h-screen items-center justify-center px-4">
                <div className="w-full max-w-md rounded-xl bg-white/10 backdrop-blur-md p-15 shadow-lg">
                    <h1 className="mb-6 text-3xl font-bold text-white">
                        Login
                    </h1>

                    <Form
                        {...store.form()}
                        resetOnSuccess={['email, password']}
                        className="space-y-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="Email"
                                        className="h-10 rounded-xl border border-white bg-transparent text-white placeholder-white/70"
                                        required
                                        autoComplete="off"
                                    />
                                    <InputError message={errors.email} />
                                </div>
                                <div>
                                    <Input
                                        id="password"
                                        type="password"
                                        name="password"
                                        placeholder="Password"
                                        className="h-10 rounded-xl border border-white bg-transparent text-white placeholder-white/70"
                                        required
                                        autoComplete="off"
                                    />
                                    <InputError message={errors.password} />
                                </div>
                                {canResetPassword && (
                                    <div className="text-sm">
                                        <TextLink
                                            href={request()}
                                            className="text-white hover:underline"
                                        >
                                            Forgot password?
                                        </TextLink>
                                    </div>
                                )}

                                <div className="flex items-center space-x-2 text-white">
                                    <Checkbox id="remember" name="remember" className="border-white data-[state=checked]:bg-white data-[state=checked]:text-black"/>
                                    <Label htmlFor="remember">
                                        Remember me
                                    </Label> 
                                </div>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="h-10 w-full rounded-xl bg-[#4e86ff] font-bold text-white hover:bg-[#0f3e74]"
                                >
                                    {processing && <Spinner />}
                                    Login
                                </Button>
                            </>
                        )}
                    </Form>

                    {canRegister && (
                        <p className="mt-6 text-center text-white">
                            Don't have an account?{' '}
                            <TextLink
                                href={register()}
                                className="font-semibold hover:underline"
                            >
                               Sign up
                            </TextLink>
                        </p>
                    )}

                    {status && (
                        <div className="mt-4 text-center text-sm font-medium text-green-400">
                            {status}
                        </div>
                    )}
                </div>
            </main>
        </AuthLayout>
    );
}

