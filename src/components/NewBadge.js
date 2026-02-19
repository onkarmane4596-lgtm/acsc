export default function NewBadge() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 16"
            className="h-4 w-auto flex-shrink-0 animate-pulse"
            role="img"
            aria-label="New"
        >
            <defs>
                <linearGradient id="newBadgeGradient" x1="0" y1="0" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF512F" />
                    <stop offset="100%" stopColor="#DD2476" />
                </linearGradient>
            </defs>
            <rect width="32" height="16" rx="4" fill="url(#newBadgeGradient)" />
            <text
                x="50%"
                y="52%"
                dominantBaseline="middle"
                textAnchor="middle"
                fill="white"
                fontSize="10"
                fontWeight="bold"
                fontFamily="sans-serif"
            >
                NEW
            </text>
        </svg>
    );
}
