// app/components/SocailIcons.tsx

import { ReactNode } from "react";


interface SocialIconsProps {
    href : string;
    label : string;
    children : ReactNode;
}

export default function SocialIcons({ href, label, children } : SocialIconsProps) {
    return (
        <a
        href={href}
        aria-label={label}
        target = "_blank"
        className = "flex items-center justify-center h-9 w-9 transition-all duration-200 hover: translate-y-1"
        >
            {children}
        </a>
    )

}