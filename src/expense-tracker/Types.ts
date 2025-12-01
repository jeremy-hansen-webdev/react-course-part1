export interface CategoryType {
    id: number
    name: string
}
export interface ProductType {
    id: number
    name: string
    description: string
    cost: number
    category: CategoryType
}
