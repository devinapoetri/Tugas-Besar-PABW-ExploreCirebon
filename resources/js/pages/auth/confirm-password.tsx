import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { store } from '@/routes/password/confirm';
import { Form, Head } from '@inertiajs/react';

export default function ConfirmPassword() {
    return (
        <AuthLayout>
            <Head title="Confirm password" />

            <main className="flex min-h-screen items-center justify-center px-4">
                <div className="w-full max-w-md rounded-xl bg-white/10 backdrop-blur-md p-10 shadow-lg">
                    <h1 className="mb-2 text-3xl font-bold text-white">
                        Confirm Password
                    </h1>

                    <p className="mb-6 text-sm text-white/80">
                        This is a secure area of the application. Please confirm
                        your password before continuing.
                    </p>

                    <Form {...store.form()} resetOnSuccess={['password']}>
                        {({ processing, errors }) => (
                            <div className="space-y-6">
                                <div>
                                    <Label
                                        htmlFor="password"
                                        className="sr-only"
                                    >
                                        Password
                                    </Label>

                                    <Input
                                        id="password"
                                        type="password"
                                        name="password"
                                        placeholder="Password"
                                        autoComplete="current-password"
                                        autoFocus
                                        className="h-10 rounded-xl border border-white bg-transparent text-white placeholder-white/70"
                                    />

                                    <InputError message={errors.password} />
                                </div>

                                <Button
                                    className="h-10 w-full rounded-xl bg-[#4e86ff] font-bold text-white hover:bg-[#0f3e74]"
                                    disabled={processing}
                                    data-test="confirm-password-button"
                                >
                                    {processing && <Spinner />}
                                    Confirm password
                                </Button>
                            </div>
                        )}
                    </Form>
                </div>
            </main>
        </AuthLayout>
    );
}
