import { RestaurantProvider } from '.'

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
    return <RestaurantProvider>{children}</RestaurantProvider>
}
