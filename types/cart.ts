export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  category: "women" | "men"
  image: string
}
