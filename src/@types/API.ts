import type { Restaurant } from '.'

export interface Coordinates {
    coordinates: [number, number]
    type: 'Point'
}

export interface AddressInfo {
    address: string
    city: string
    postalCode: string
    state?: string
    country: string
}

export interface Contacts {
    phoneNumber: string
    email: string
}

export interface User {
    _id: string
    email: string
    name: string
}

export interface ActivityRecord {
    user: User
    datetime?: string
}

export interface Activity {
    creation: ActivityRecord
    lastUpdate?: ActivityRecord
    _id: string
}

export interface CuisineImage {
    file: string
    url: string
}

export interface CuisineName {
    en: string
    'pt-PT': string
    'pt-BR': string
}

export interface Cuisine {
    image: CuisineImage
    _id: string
    name: CuisineName
    tag: string
    id: string
}

export interface PaymentCards {
    method: string[]
    authorizers: string[]
}

export interface PaymentInfo {
    inRestaurant: {
        cards: PaymentCards
        accepted: string[]
    }
}

export interface MarketPlaceUnit {
    _id: string
    name: string
}

export interface ManagementOwnership {
    industrySegment: string
    directoryDepartment: string
}

export interface Subscriptions {
    wefood: boolean
}

export interface WorkingHours {
    start: string
    end: string
}

export interface DeliveryZone {
    maxDistanceRadius: number
    deliveryCost: number
    avgDeliveryTimeMinutes: number
    _id: string
}

export interface Schedule {
    start: string
    end: string
    repeatsOn: number[]
    sizeMinutes: number
    _id: string
}

export interface SiteOption {
    localDesignation: string
    options: string[]
    freeInputOption: boolean
}

export interface ExternalProvider {
    allowConfig?: boolean
    enabled: boolean
    serviceUrl?: string
    serviceQueryUrl?: string
    menuIntegrationId?: string
    menuIntegrationTag?: string
    integrationConfigFields?: {
        idGrupoRestaurante?: string
    }
}

export interface DeliveryService {
    workingHours: WorkingHours
    enabled: boolean
    autoAcceptOrder: boolean
    zones: DeliveryZone[]
    provider: string
    schedules: Schedule[]
    showOnAppHome: boolean
    minimumCost: number
}

export interface TakeawayService {
    enabled: boolean
    schedules: Schedule[]
}

export interface InRestaurantMenus {
    externalProvider: ExternalProvider
    enabled: boolean
    legacyService: boolean
}

export interface ScanGoService {
    autoAcceptOrder: boolean
    enabled: boolean
    serviceName?: string
    siteOptions: SiteOption[]
}

export interface FoodReservationsService {
    externalProvider: ExternalProvider
    enabled: boolean
    autoAcceptOrder: boolean
    serviceName?: string
    siteOptions: SiteOption[]
    printOrder?: boolean
    enableReservationBySite?: boolean
}

export interface CoffeeBreakRequiredFields {
    scheduledUtensilsCollect: boolean
    peopleCount: boolean
    obs: boolean
}

export interface CoffeeBreakService {
    externalProvider: ExternalProvider
    requiredFormFields: CoffeeBreakRequiredFields
    enabled: boolean
    enableApprovalWorkflow: boolean
    enableBudget: boolean
    autoAcceptOrder: boolean
    siteOptions: SiteOption[]
    paymentOptions: string[]
}

export interface InOfficeDeliverySubService {
    autoAcceptOrder: boolean
    skipToDelivered?: boolean
    enabled: boolean
    serviceName?: string
    serviceDescription?: string
    siteOptions: SiteOption[]
}

export interface InOfficeDeliveryService {
    getNow: InOfficeDeliverySubService
    delivery: InOfficeDeliverySubService
    takeaway: InOfficeDeliverySubService
    enabled: boolean
}

export interface IngressService {
    enabled: boolean
    algorithm: string
}

export interface OrdersConfirmationOnRead {
    confirmDeliveryOnDaySchedulle: boolean
    confirmDeliveryOffDaySchedulle: boolean
    confirmDeliveryOnlyOnDaySchedulle: boolean
    printOrder: boolean
    cancelExpiredOrder: boolean
}

export interface OrdersConfirmation {
    onOrderRead: OrdersConfirmationOnRead
    enabled: boolean
}

export interface CustomServiceLogo {
    file: string
    url: string
}

export interface CustomService {
    logo: CustomServiceLogo
    name: string
    enabled: boolean
    serviceUrl: string
    showOnAppHome: boolean
    _id: string
}

export interface Services {
    couponCodeOffers: {
        enabled: boolean
        trigger: string[]
        orderTriggerValue: number
    }
    loyalty: {
        enabled: boolean
    }
    events: {
        enabled: boolean
        showOnAppHome: boolean
    }
    countingPeople: {
        enabled: boolean
    }
    surveys: {
        externalProvider: ExternalProvider
        enabled: boolean
    }
    surveysSpot: {
        enabled: boolean
    }
    delivery: DeliveryService
    takeaway: TakeawayService
    inRestaurantMenus: InRestaurantMenus
    tableReservations: {
        enabled: boolean
    }
    customersQueue: {
        enabled: boolean
    }
    scango: ScanGoService
    foodReservations: FoodReservationsService
    coffeeBreak: CoffeeBreakService
    inOfficeDelivery: InOfficeDeliveryService
    ingress: IngressService
    ordersConfirmation: OrdersConfirmation
    budget: {
        enabled: boolean
    }
    marketplace: {
        enabled: boolean
    }
    anamnesis: {
        enabled: boolean
        userFirstSignature: string[]
        userSecondSignature: string[]
    }
    customServices: CustomService[]
    integrations: unknown[]
    _id: string
}

export interface CouponCustomContent {
    contentType: string
    show: boolean
    value?: string
}

export interface CouponCustom {
    content: CouponCustomContent[]
}

export interface CurrencyInfo {
    symbol: string
    name: string
    symbol_native: string
    decimal_digits: number
    rounding: number
    code: string
    name_plural: string
}

export interface RestaurantsApiResponse {
    docs: Restaurant[]
    totalDocs: number
    offset: number
    limit: number
    totalPages: number
    page: number
    pagingCounter: number
    hasPrevPage: boolean
    hasNextPage: boolean
    prevPage: number | null
    nextPage: number | null
}
