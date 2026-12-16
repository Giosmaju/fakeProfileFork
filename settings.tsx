/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";

import { useUsersProfileStore } from "./lib/stores/UsersProfileStore";

const sync = () => useUsersProfileStore.getState().syncLocalProfile();

export const settings = definePluginSettings({
    enableProfileEffects: {
        type: OptionType.BOOLEAN,
        displayName: "Enable Profile Effects",
        description: "Allows you to use profile effects",
        default: true
    },
    enableNameplate: {
        type: OptionType.BOOLEAN,
        displayName: "Enable Nameplate",
        description: "Allows you to use nameplates",
        default: true
    },
    enableProfileThemes: {
        type: OptionType.BOOLEAN,
        displayName: "Enable Profile Themes",
        description: "Allows you to use profile themes",
        default: true
    },
    enableCustomBadges: {
        type: OptionType.BOOLEAN,
        displayName: "Enable Custom Badges",
        description: "Allows you to use custom badges",
        default: false
    },
    enableAvatarDecorations: {
        type: OptionType.BOOLEAN,
        displayName: "Enable Avatar Decorations",
        description: "Allows you to use discord avatar decorations",
        default: true
    },
    nitroFirst: {
        type: OptionType.SELECT,
        displayName: "Nitro First",
        description: "Banner/Avatar to use if both Nitro and local Banner/Avatar are present",
        options: [
            { label: "Nitro", value: true, default: true },
            { label: "Local", value: false },
        ]
    },
    voiceBackground: {
        type: OptionType.BOOLEAN,
        displayName: "Voice Background",
        description: "Use custom banner as voice chat background",
        default: true,
        restartNeeded: true
    },
    // --- New local customization fields ---
    customAvatar: {
        type: OptionType.STRING,
        displayName: "Custom Avatar URL",
        description: "Direct URL or data URI for your avatar",
        default: "",
        onChange: sync
    },
    customBanner: {
        type: OptionType.STRING,
        displayName: "Custom Banner URL",
        description: "Direct URL or data URI for your profile banner",
        default: "",
        onChange: sync
    },
    customNameplate: {
        type: OptionType.STRING,
        displayName: "Custom Nameplate URL",
        description: "Direct image or Discord collectibles video URL for your nameplate",
        default: "",
        onChange: sync
    },
    customDecorationAsset: {
        type: OptionType.STRING,
        displayName: "Avatar Decoration Asset ID",
        description: "Discord decoration asset hash (e.g. a_1234abcd...)",
        default: "",
        onChange: sync
    },
    customDecorationAnimated: {
        type: OptionType.BOOLEAN,
        displayName: "Animated Avatar Decoration",
        description: "Whether the avatar decoration asset should animate",
        default: true,
        onChange: sync
    },
    customProfileEffectId: {
        type: OptionType.STRING,
        displayName: "Profile Effect SKU ID",
        description: "Discord profile effect SKU ID",
        default: "",
        onChange: sync
    }
});
