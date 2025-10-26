import type {
    MarketPlaceUnit,
    ManagementOwnership,
    Subscriptions,
    AddressInfo,
    Contacts,
    Coordinates,
    Cuisine,
    PaymentInfo,
    Activity,
    CouponCustom,
    CurrencyInfo,
    Services,
} from './API'

export interface Restaurant {
    marketPlaceUnit?: MarketPlaceUnit
    managementOwnership?: ManagementOwnership
    subscriptions?: Subscriptions
    addressInfo?: AddressInfo
    contacts?: Contacts
    location?: Coordinates
    _id: string
    enabled: boolean
    name: string
    storeInternalId?: string
    company: string
    companyClient?: string
    type: string
    cuisines: Cuisine[]
    additionalInfo: unknown[]
    paymentsInfo?: PaymentInfo
    timezone: string
    languageCode: string
    currencyCode: string
    hideContact: boolean
    isTest: boolean
    activity?: Activity
    createdAt: string
    updatedAt: string
    services: Services
    __v: number
    couponCustom?: CouponCustom
    normalizedName: string
    languageInfo: string
    currencyInfo: CurrencyInfo
    countryCode: string
}

export type RestaurantState = {
    restaurants: Restaurant[]
    currentRestaurantId: string | undefined
    currentPage: number
    totalPages: number
}

export type RestaurantAction =
    | { type: 'SET_RESTAURANTS'; payload: Restaurant[] }
    | { type: 'SET_CURRENT_RESTAURANT_ID'; payload: string | undefined }
    | { type: 'SET_CURRENT_PAGE'; payload: number }
    | { type: 'SET_TOTAL_PAGES'; payload: number }

export type RestaurantActionCreators = {
    setRestaurants: (restaurants: Restaurant[]) => void
    setCurrentRestaurantId: (id: string | undefined) => void
    setCurrentPage: (page: number) => void
    setTotalPages: (total: number) => void
}

export type RestaurantContextType = RestaurantState & RestaurantActionCreators
