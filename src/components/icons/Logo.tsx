import React, { FC } from "react"

// Private build: radar logo (the sweep turns slowly; it stops if the system asks for reduced motion).
export const Logo: FC = () => {
    return (
        <svg width="50" height="50" viewBox="0 0 354 354" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <radialGradient id="iu-radar-bg" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#13203f" />
                    <stop offset="100%" stopColor="#070b17" />
                </radialGradient>
                <linearGradient id="iu-radar-sweep" x1="177" y1="177" x2="330" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5ee7ff" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#8b7bff" stopOpacity="0" />
                </linearGradient>
            </defs>
            <circle cx="177" cy="177" r="170" fill="url(#iu-radar-bg)" stroke="#5ee7ff" strokeOpacity="0.5" strokeWidth="6" />
            <circle cx="177" cy="177" r="115" stroke="#5ee7ff" strokeOpacity="0.22" strokeWidth="4" />
            <circle cx="177" cy="177" r="60" stroke="#5ee7ff" strokeOpacity="0.22" strokeWidth="4" />
            <path className="radar-sweep" d="M177 177 L177 7 A170 170 0 0 1 324 92 Z" fill="url(#iu-radar-sweep)" />
            <circle cx="243" cy="118" r="13" fill="#ff5c7a" />
            <circle cx="120" cy="238" r="9" fill="#5ee7ff" />
            <circle cx="177" cy="177" r="10" fill="#e8ecf8" />
        </svg>
    )
}
