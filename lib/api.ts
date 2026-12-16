/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface Badge {
    badge: string;
    tooltip: string;
    badge_id?: string;
}

export interface Decoration {
    asset: string;
    skuId: string;
    animated: boolean;
}

export interface UserProfile {
    userId: string;
    profileEffectId: string;
    banner: string;
    avatar: string;
    badges: Badge[];
    decoration: Decoration;
    nameplate: string;
}

export interface Users {
    version: string;
    users: Record<string, string>;
}

export interface ProfileEffects {
    id: string;
    skuId: string;
    config: {
        type: number;
        id: string;
        sku_id: string;
        title: string;
        description: string;
        accessibilityLabel: string;
        animationType: number;
        thumbnailPreviewSrc: string;
        reducedMotionSrc: string;
        effects: Array<{
            src: string;
            loop: boolean;
            alt: string | null;
            height: number;
            width: number;
            duration: number;
            start: number;
            loopDelay: number;
            position: {
                x: number;
                y: number;
            };
            zIndex: number;
            randomizedSources: boolean;
        }>;
    };
}
export interface Decors {
    name: string;
    asset: string;
    skuId: string;
    animated: boolean;
}
