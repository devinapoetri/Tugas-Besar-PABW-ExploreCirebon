import { login } from '@/routes';
import { store } from '@/routes/register';
import { Form, Head } from '@inertiajs/react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';

export default function Register() {
    return (
        <AuthLayout>
            <Head title="Register Page" />

            <main className="flex min-h-screen items-center justify-center px-4">
                <div className="w-full max-w-md rounded-xl bg-white/10 backdrop-blur-md p-15 shadow-lg">
                    <h1 className="mb-6 text-3xl font-bold text-white">
                        Register
                    </h1>

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password', 'password_confirmation']}
                        disableWhileProcessing
                        className="space-y-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div>
                                    <Input
                                        id="name"
                                        type="text"
                                        name="name"
                                        placeholder="Full name"
                                        className="h-10 rounded-xl border border-white bg-transparent text-white placeholder-white/70"
                                        required
                                        autoFocus
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                <div>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="Email"
                                        className="h-10 rounded-xl border border-white bg-transparent text-white placeholder-white/70"
                                        required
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
                                    />
                                    <InputError message={errors.password} />
                                </div>

                                <div>
                                    <Input
                                        id="password_confirmation"
                                        type="password"
                                        name="password_confirmation"
                                        placeholder="Confirm password"
                                        className="h-10 rounded-xl border border-white bg-transparent text-white placeholder-white/70"
                                        required
                                    />
                                    <InputError
                                        message={errors.password_confirmation}
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="h-10 w-full rounded-xl bg-[#4e86ff] font-bold text-white hover:bg-[#0f3e74]"
                                >
                                    {processing && <Spinner />}
                                    Create account
                                </Button>
                            </>
                        )}
                    </Form>

                    <p className="mt-6 text-center text-white">
                        Already have an account?{' '}
                        <TextLink
                            href={login()}
                            className="font-semibold hover:underline"
                        >
                            Log in
                        </TextLink>
                    </p>
                </div>
            </main>
        </AuthLayout>
    );
}
