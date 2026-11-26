import type { ComponentChildren } from "preact";

type IconName = 'heart';

interface IconProps {
    name: IconName;
    size?: number;
    className?: string;
    filled?: boolean;
}

const icons: Record<IconName, (props: any) => ComponentChildren> = {
    heart: Heart
}

export function Icon({ name, size = 16, className, filled }: IconProps) {
    const IconComponent = icons[name];
    return <IconComponent size={size} class={className} filled={filled} />
}

export function Heart({ size = 16, filled = false }: { size?: number; class?: string; filled?: boolean }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            stroke-width="2"
        >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
               2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
               C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
               c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
    );
}