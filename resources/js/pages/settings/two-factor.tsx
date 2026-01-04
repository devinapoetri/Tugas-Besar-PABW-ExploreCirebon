import HeadingSmall from '@/components/heading-small';
import TwoFactorRecoveryCodes from '@/components/two-factor-recovery-codes';
import TwoFactorSetupModal from '@/components/two-factor-setup-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useTwoFactorAuth } from '@/hooks/use-two-factor-auth';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { disable, enable, show } from '@/routes/two-factor';
import { type BreadcrumbItem } from '@/types';
import { Form, Head } from '@inertiajs/react';
import { ShieldBan, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

interface TwoFactorProps {
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Two-Factor Authentication',
        href: show.url(),
    },
];

export default function TwoFactor({
    requiresConfirmation = false,
    twoFactorEnabled = false,
}: TwoFactorProps) {
    const {
        qrCodeSvg,
        hasSetupData,
        manualSetupKey,
        clearSetupData,
        fetchSetupData,
        recoveryCodesList,
        fetchRecoveryCodes,
        errors,
    } = useTwoFactorAuth();

    const [showSetupModal, setShowSetupModal] = useState(false);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Two-Factor Authentication" />

            <SettingsLayout>
                <div className="space-y-6 text-white">
                    <HeadingSmall
                        title="Two-Factor Authentication"
                        description="Manage your two-factor authentication settings"
                    />

                    <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-6 space-y-4">
                        {twoFactorEnabled ? (
                            <>
                                <Badge className="bg-green-500/80 text-white">
                                    Enabled
                                </Badge>

                                <p className="text-white/80 text-sm">
                                    With two-factor authentication enabled, you
                                    will be prompted for a secure, random pin
                                    during login using a TOTP-supported
                                    application.
                                </p>

                                <TwoFactorRecoveryCodes
                                    recoveryCodesList={recoveryCodesList}
                                    fetchRecoveryCodes={fetchRecoveryCodes}
                                    errors={errors}
                                />

                                <Form {...disable.form()}>
                                    {({ processing }) => (
                                        <Button
                                            variant="destructive"
                                            disabled={processing}
                                            className="rounded-xl"
                                        >
                                            <ShieldBan className="mr-2 h-4 w-4" />
                                            Disable 2FA
                                        </Button>
                                    )}
                                </Form>
                            </>
                        ) : (
                            <>
                                <Badge className="bg-red-500/80 text-white">
                                    Disabled
                                </Badge>

                                <p className="text-white/80 text-sm">
                                    When enabled, you will be required to enter
                                    a secure pin from a TOTP-supported app when
                                    logging in.
                                </p>

                                {hasSetupData ? (
                                    <Button
                                        onClick={() =>
                                            setShowSetupModal(true)
                                        }
                                        className="rounded-xl bg-[#4e86ff] hover:bg-[#0f3e74]"
                                    >
                                        <ShieldCheck className="mr-2 h-4 w-4" />
                                        Continue Setup
                                    </Button>
                                ) : (
                                    <Form
                                        {...enable.form()}
                                        onSuccess={() =>
                                            setShowSetupModal(true)
                                        }
                                    >
                                        {({ processing }) => (
                                            <Button
                                                disabled={processing}
                                                className="rounded-xl bg-[#4e86ff] hover:bg-[#0f3e74]"
                                            >
                                                <ShieldCheck className="mr-2 h-4 w-4" />
                                                Enable 2FA
                                            </Button>
                                        )}
                                    </Form>
                                )}
                            </>
                        )}
                    </div>

                    <TwoFactorSetupModal
                        isOpen={showSetupModal}
                        onClose={() => setShowSetupModal(false)}
                        requiresConfirmation={requiresConfirmation}
                        twoFactorEnabled={twoFactorEnabled}
                        qrCodeSvg={qrCodeSvg}
                        manualSetupKey={manualSetupKey}
                        clearSetupData={clearSetupData}
                        fetchSetupData={fetchSetupData}
                        errors={errors}
                    />
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
