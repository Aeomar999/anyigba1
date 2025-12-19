

/**
 * Skeleton component for loading states.
 * 
 * @param {string} className - Additional classes
 * @param {string} variant - 'default' (rectangle) or 'circle'
 * @param {string | number} width - Width of the skeleton
 * @param {string | number} height - Height of the skeleton
 */
export function Skeleton({
    className,
    variant = "default",
    width,
    height,
    ...props
}) {
    // Utility to handle conditional classes - assuming we might add 'utils/cn' later.
    // For now, simple class concatenation is sufficient if 'cn' isn't available, 
    // but best practice is to have a utility. I'll implement a fallback if needed.

    const baseClasses = "animate-pulse rounded-md bg-gray-200/50 dark:bg-gray-700/50"
    const variantClasses = variant === "circle" ? "rounded-full" : "rounded-md"

    const style = {
        width: width,
        height: height
    }

    return (
        <div
            className={`${baseClasses} ${variantClasses} ${className || ''}`}
            style={style}
            {...props}
        />
    )
}

// Simple export for list of skeletons
export function SkeletonList({ count = 3, className, ...props }) {
    return (
        <div className={`space-y-3 ${className || ''}`}>
            {Array.from({ length: count }).map((_, i) => (
                <Skeleton key={i} {...props} />
            ))}
        </div>
    )
}

export { Skeleton as default }
