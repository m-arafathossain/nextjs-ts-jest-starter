export interface User {
  id: string
  name: string
  email: string
  age: number
  createdAt: Date
}

export interface Product {
  id: string
  title: string
  price: number
  inStock: boolean
  category: Category
}

export enum Category {
  Electronics = 'ELECTRONICS',
  Clothing = 'CLOTHING',
  Books = 'BOOKS',
  Food = 'FOOD',
}

export type UserRole = 'admin' | 'user' | 'guest'

export interface ApiResponse<T> {
  data: T
  status: number
  message: string
}
