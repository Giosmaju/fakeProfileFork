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
        default: true,
        onChange: sync
    },
    customProfileEffectId: {
        type: OptionType.STRING,
        displayName: "Profile Effect SKU ID",
        description: "Discord profile effect SKU ID",
        default: "",
        onChange: sync
    },
    enableNameplate: {
        type: OptionType.BOOLEAN,
        displayName: "Enable Nameplate",
        description: "Allows you to use nameplates",
        default: true,
        onChange: sync
    },
    customNameplate: {
        type: OptionType.STRING,
        displayName: "Custom Nameplate URL",
        description: "Direct image or Discord collectibles video URL for your nameplate",
        default: "",
        onChange: sync
    }
});
