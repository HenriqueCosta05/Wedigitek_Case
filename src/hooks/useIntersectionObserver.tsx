import { useEffect, useRef, useCallback } from 'react'

interface UseIntersectionObserverOptions {
    threshold?: number
    rootMargin?: string
    onIntersect: () => void
}

export function useIntersectionObserver({
    threshold = 0.1,
    rootMargin = '200px',
    onIntersect,
}: UseIntersectionObserverOptions) {
    const targetRef = useRef<HTMLDivElement>(null)

    const handleIntersect = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            if (entries[0]?.isIntersecting) {
                onIntersect()
            }
        },
        [onIntersect]
    )

    useEffect(() => {
        const target = targetRef.current
        if (!target) return

        const observer = new IntersectionObserver(handleIntersect, {
            threshold,
            rootMargin,
        })

        observer.observe(target)

        return () => {
            observer.disconnect()
        }
    }, [handleIntersect, threshold, rootMargin])

    return targetRef
}

export default useIntersectionObserver
