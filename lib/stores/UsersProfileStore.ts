/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { proxyLazy } from "@utils/lazy";
import { UserStore, zustandCreate } from "@webpack/common";

import { ProfileEffects } from "../../lib/api";
import { settings } from "../../settings";

interface LocalUserProfile {
    profileEffectId?: string;
    nameplate?: string;
}

interface UsersProfileState {
    users: Map<string, LocalUserProfile>;
    profileEffects: Map<string, ProfileEffects>;
    get: (userId: string) => LocalUserProfile | undefined;
    set: (userId: string, data: Partial<LocalUserProfile>) => void;
    syncLocalProfile: () => void;
}

export const useUsersProfileStore = proxyLazy(() => zustandCreate<UsersProfileState>((set, get) => ({
    users: new Map<string, LocalUserProfile>(),
    profileEffects: new Map<string, ProfileEffects>(),

    get(userId: string) {
        return get().users.get(userId);
    },

    set(userId: string, data: Partial<LocalUserProfile>) {
        const nextUsers = new Map(get().users);
        const existing = nextUsers.get(userId) ?? {};
        nextUsers.set(userId, { ...existing, ...data });
        set({ users: nextUsers });
    },

    syncLocalProfile() {
        const currentUser = UserStore.getCurrentUser();
        if (!currentUser?.id) return;

        const effectId = settings.store.enableProfileEffects
            ? settings.store.customProfileEffectId.trim() || undefined
            : undefined;

        const nameplate = settings.store.enableNameplate
            ? settings.store.customNameplate.trim() || undefined
            : undefined;

        get().set(currentUser.id, {
            profileEffectId: effectId,
            nameplate
        });
    }
})));
