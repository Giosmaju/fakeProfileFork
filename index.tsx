/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import definePlugin from "@utils/types";
import { User } from "@vencord/discord-types";
import { ReactDOM, showToast, useLayoutEffect, useMemo, useRef, useState } from "@webpack/common";
import virtualMerge from "virtual-merge";

import style from "./index.css?managed";
import { useUsersProfileStore } from "./lib/stores/UsersProfileStore";
import { Nameplate, UserProfile } from "./lib/types";
import { settings } from "./settings";
import { CachedImage } from "./ui/CachedImage";

function CustomNameplatePortal({ userId, url }: { userId: string; url: string; }) {
    const ref = useRef<HTMLSpanElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [portalTarget, setPortalTarget] = useState<Element | null>(null);
    const [hovered, setHovered] = useState(false);

    useLayoutEffect(() => {
        if (ref.current) {
            const childContainer = ref.current.closest('[class*="childContainer"]') ||
                ref.current.parentElement?.querySelector('[class*="childContainer"]') ||
                ref.current.parentElement?.closest('[class*="childContainer"]');
            if (childContainer) {
                const layout = childContainer.querySelector('[class*="layout"]');
                if (layout) {
                    layout.classList.add("vc-nameplated");
                }
                childContainer.classList.add("vc-nameplated-container");

                const hoverTarget = childContainer.closest('[class*="member"]') ||
                    childContainer.closest('[class*="clickable"]') ||
                    childContainer;

                const handleMouseEnter = () => setHovered(true);
                const handleMouseLeave = () => setHovered(false);

                hoverTarget.addEventListener("mouseenter", handleMouseEnter);
                hoverTarget.addEventListener("mouseleave", handleMouseLeave);

                setPortalTarget(childContainer);

                return () => {
                    hoverTarget.removeEventListener("mouseenter", handleMouseEnter);
                    hoverTarget.removeEventListener("mouseleave", handleMouseLeave);
                };
            }
        }
    }, [userId]);

    const { hasVideo, videoUrl } = useMemo(() => {
        const isDiscordCDN = url.includes("discordapp.com") || url.includes("discord.com");
        const isStaticImage = /\.(png|jpe?g|webp|gif)(?:\?.*)?$/i.test(url);
        const match = (isDiscordCDN && !isStaticImage) ? url.match(/\/(\d+)\/[^/]+(?:\?.*)?$/) : null;
        return {
            hasVideo: !!match,
            videoUrl: match ? `https://cdn.discordapp.com/media/v1/collectibles-shop/${match[1]}/video` : ""
        };
    }, [url]);

    useLayoutEffect(() => {
        if (!hasVideo) return;
        const video = videoRef.current;
        if (!video) return;

        if (hovered) {
            video.load();
            video.play();
        } else {
            video.pause();
            video.currentTime = 0;
        }
    }, [hovered, hasVideo]);

    const nameplateEl = (
        <div className="vc-custom-nameplate-container" aria-hidden="true">
            <div className="vc-custom-nameplate-video-container">
                {hasVideo ? (
                    <video
                        ref={videoRef}
                        tabIndex={-1}
                        poster={url}
                        loop
                        muted
                        playsInline
                        className="vc-custom-nameplate-img"
                    >
                        <source src={videoUrl} type="video/webm" />
                        <source src={videoUrl} type="video/mp4" />
                    </video>
                ) : (
                    <CachedImage src={url} className="vc-custom-nameplate-img" />
                )}
            </div>
        </div>
    );

    return (
        <span ref={ref} style={{ display: "none" }}>
            {portalTarget && ReactDOM.createPortal(nameplateEl, portalTarget)}
        </span>
    );
}

export default definePlugin({
    name: "LocalProfileEffects", // Rename to whatever you want
    description: "Locally apply Discord profile effects and custom nameplates.",
    authors: [{
        name: "Giosmaju",
        id: 0n,
    }],
    tags: ["Appearance", "Customisation"],
    managedStyle: style,
    dependencies: ["MemberListDecoratorsAPI"],
    start() {
        useUsersProfileStore.getState().syncLocalProfile();
    },
    flux: {
        CONNECTION_OPEN() {
            useUsersProfileStore.getState().syncLocalProfile();
        }
    },
    settings,
    patches: [
        {
            find: "UserProfileStore",
            replacement: {
                match: /(?<=getUserProfile\(\i\){return )(.+?)(?=})/,
                replace: "$self.profileEffectHook($1)"
            }
        },
        {
            find: "#{intl::GUILD_OWNER}),",
            replacement: [
                {
                    match: /user:(\i).{0,150}nameplate:(\i).*?name:null.*?(?=avatar:)/,
                    replace: "$&banner:$self.customnameplate($1, $2),",
                },
                {
                    match: /(?<=\),nameplate:)(\i)/,
                    replace: "$self.nameplate($1,arguments[0]?.user)"
                },
            ]
        },
        {
            find: "role:\"listitem\",innerRef",
            replacement: {
                match: /children:\[(?=.{0,100}\.MEMBER_LIST)/,
                replace: "$&arguments[0].banner,"
            }
        }
    ],
    profileEffectHook(user: UserProfile) {
        if (!user || !settings.store.enableProfileEffects) return user;

        const userData = useUsersProfileStore.getState().get(user.userId);
        if (!userData?.profileEffectId) return user;

        return virtualMerge(user, {
            profileEffect: {
                expireAt: null,
                skuId: userData.profileEffectId,
            }
        } as Partial<UserProfile> as UserProfile);
    },
    nameplate(nameplate: Nameplate | undefined, user: User | undefined) {
        return nameplate;
    },
    customnameplate(user: User | undefined, nameplate: Nameplate | undefined) {
        if (!user || !settings.store.enableNameplate) return null;

        const userData = useUsersProfileStore.getState().get(user.id);
        if (!userData?.nameplate) return null;

        const raw = userData.nameplate;
        const urlStr = typeof raw === "object" && raw !== null
            ? (raw as Nameplate).src
            : raw as string;
        if (!urlStr) return null;

        return <CustomNameplatePortal userId={user.id} url={urlStr} />;
    },
    toolboxActions: {
        "Reload Local Profile"() {
            useUsersProfileStore.getState().syncLocalProfile();
            showToast({
                text: "Reloaded local profile effects and nameplate!",
                variant: "success"
            });
        }
    }
});
