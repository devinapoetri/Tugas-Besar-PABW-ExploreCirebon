import { PropsWithChildren } from 'react';
import { Head } from '@inertiajs/react';

interface AuthSimpleLayoutProps {
    title?: string;
    description?: string;
}

export default function AuthLayoutTemplate({
    children,
    title,
}: PropsWithChildren<AuthSimpleLayoutProps>) {
    return (
        <>
            {title && <Head title={title} />}

            <div className="min-h-screen w-full bg-[linear-gradient(to_bottom,_#171D47,_#1B2052,_#1E245C,_#2E346B,_#3F457F)]">
                {children}
            </div>
        </>
    );
}
