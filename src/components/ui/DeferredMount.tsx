'use client';

import React from 'react';
import { usePreloader } from '@/components/preloader';

interface DeferredMountProps {
    children: React.ReactNode;
    fallback?: React.ReactNode;
}

export function DeferredMount({ children, fallback = null }: DeferredMountProps) {
    const { isLoading } = usePreloader();

    if (isLoading) {
        return <>{fallback}</>;
    }

    return <>{children}</>;
}
