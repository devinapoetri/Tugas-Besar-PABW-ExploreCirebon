// Components
import { login } from '@/routes';
import { email } from '@/routes/password';
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthLayout from '@/layouts/auth-layout';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <AuthLayout>
            <Head title="Forgot Password" />

            <main className="flex min-h-screen items-center justify-center px-4">
                <div className="w-full max-w-md rounded-xl bg-white/10 backdrop-blur-md p-16 shadow-lg">
                    <h1 className="mb-4 text-3xl font-bold text-white">
                        Forgot Password
                    </h1>

                    <p className="mb-6 text-sm text-white">
                        Enter your email to receive a password reset link
                    </p>

                    {status && (
                        <div className="mb-4 text-center text-sm font-medium text-green-400">
                            {status}
                        </div>
                    )}

                    <Form {...email.form()} className="space-y-6">
                        {({ processing, errors }) => (
                            <>
                                <div>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="Email"
                                        autoFocus
                                        className="h-10 rounded-xl border border-white bg-transparent text-white placeholder-white/70"
                                        required
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <Button
                                    className="h-10 w-full rounded-xl bg-[#4e86ff] font-bold text-white hover:bg-[#0f3e74]"
                                    disabled={processing}
                                    data-test="email-password-reset-link-button"
                                >
                                    {processing && (
                                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                    )}
                                    Email password reset link
                                </Button>
                            </>
                        )}
                    </Form>

                    <p className="mt-6 text-center text-white">
                        Or, return to{' '}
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
