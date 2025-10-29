import skeletonStyles from './Skeleton.module.css'

interface SkeletonLoaderProps {
    count?: number
    height?: string
    className?: string
}

export function SkeletonLoader({
    count = 5,
    height = '80px',
}: SkeletonLoaderProps) {
    return (
        <div className={skeletonStyles.skeletonContainer}>
            {Array.from({ length: count }).map((_, index) => (
                <div
                    key={index}
                    className={skeletonStyles.skeletonItem}
                    style={{ height }}
                >
                    <div className={skeletonStyles.skeletonShimmer} />
                </div>
            ))}
        </div>
    )
}
