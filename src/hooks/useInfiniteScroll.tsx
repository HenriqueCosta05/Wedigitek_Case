import { useState, useEffect, useCallback, useRef } from 'react'

interface UseInfiniteScrollOptions<T> {
    fetchData: (params: { page: number; pageSize: number }) => Promise<{
        items: T[]
        hasMore: boolean
        total: number
    }>
    pageSize?: number
    cacheKey?: string
}

interface LoadingState {
    initial: boolean
    loadingMore: boolean
    refreshing: boolean
    error: string | undefined
}

export function useInfiniteScroll<T>({
    fetchData,
    pageSize = 20,
}: UseInfiniteScrollOptions<T>) {
    const [items, setItems] = useState<T[]>([])
    const [loading, setLoading] = useState<LoadingState>({
        initial: true,
        loadingMore: false,
        refreshing: false,
        error: undefined,
    })
    const [hasMore, setHasMore] = useState(true)
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)

    const abortControllerRef = useRef<AbortController | undefined>(undefined)
    const isFetchingRef = useRef(false)
    const hasInitializedRef = useRef(false)

    const fetchPage = useCallback(
        async (pageNum: number, isRefresh: boolean = false) => {
            if (isFetchingRef.current && !isRefresh) {
                return
            }

            isFetchingRef.current = true

            if (abortControllerRef.current) {
                abortControllerRef.current.abort()
            }
            abortControllerRef.current = new AbortController()

            try {
                const response = await fetchData({
                    page: pageNum,
                    pageSize,
                })

                if (isRefresh || pageNum === 1) {
                    setItems(response.items)
                } else {
                    setItems((prev) => {
                        const existingIds = new Set(
                            prev.map((item: T) => item._id)
                        )
                        const newItems = response.items.filter(
                            (item: T) => !existingIds.has(item._id)
                        )
                        return [...prev, ...newItems]
                    })
                }

                setHasMore(response.hasMore)
                setTotal(response.total)
                setPage(pageNum)

                setLoading({
                    initial: false,
                    loadingMore: false,
                    refreshing: false,
                    error: undefined,
                })
            } catch (error) {
                if (!abortControllerRef.current?.signal.aborted) {
                    setLoading((prev) => ({
                        ...prev,
                        initial: false,
                        loadingMore: false,
                        refreshing: false,
                        error:
                            error instanceof Error
                                ? error.message
                                : 'An error occurred',
                    }))
                }
            } finally {
                isFetchingRef.current = false
            }
        },
        [fetchData, pageSize]
    )

    const loadMore = useCallback(() => {
        if (isFetchingRef.current || !hasMore || loading.error) {
            return
        }

        const nextPage = page + 1
        setLoading((prev) => ({ ...prev, loadingMore: true }))
        fetchPage(nextPage, false)
    }, [hasMore, loading.error, page, fetchPage])

    const refresh = useCallback(() => {
        setLoading((prev) => ({ ...prev, refreshing: true, error: undefined }))
        setPage(1)
        setHasMore(true)
        setItems([])
        hasInitializedRef.current = false
        fetchPage(1, true)
    }, [fetchPage])

    useEffect(() => {
        if (hasInitializedRef.current) {
            return
        }

        hasInitializedRef.current = true
        fetchPage(1, true)
    }, [fetchPage])

    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort()
            }
        }
    }, [])

    return {
        items,
        loading,
        hasMore,
        total,
        loadMore,
        refresh,
        page,
    }
}

export default useInfiniteScroll
