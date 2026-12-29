export type TabType = 'home' | 'appointment' | 'message' | 'bag' | 'account'

export type MarketplaceTab = 'FOR SALE' | 'FOR ADOPTION' | 'PRODUCT'

export type AnimalFilter = 'All' | 'Cat' | 'Dog' | 'Hamster' | 'Bird' | 'Other'

export type ProductFilter = 'All' | 'Cat Food' | 'Dog Food' | 'Pet Toys' | 'Grooming' | 'Bedding'

export type ServiceFilter = 'All' | 'Grooming' | 'Veterinarian' | 'Trainers'

export type UserRole = 'Buyer' | 'Adopter' | 'Seller'

export interface ReviewItem {
  id: string
  authorName: string
  authorAvatar: string
  rating: number
  comment: string
  date: string
}

export interface UserProfile {
  id: string
  name: string
  email: string
  phone: string
  address: string
  avatar: string
  role: UserRole
  isVerifiedSeller: boolean
  verifiedIdType?: string
  darkMode: boolean
}

export interface PetListing {
  id: string
  name: string
  type: 'sale' | 'adoption'
  animal: 'Cat' | 'Dog' | 'Hamster' | 'Bird' | 'Other'
  breed: string
  age: string
  ageYears: number
  sex: 'Male' | 'Female'
  weight: string
  weightKg: number
  price: number
  image: string
  description: string
  sellerName: string
  sellerAvatar: string
  sellerAddress: string
  sellerLocationCity: string
  sellerPhone: string
  sellerRating: number
  isVerifiedSeller?: boolean
  reviews?: ReviewItem[]
  distance?: string
  travelTime?: string
  mapX?: number
  mapY?: number
  isFavorite?: boolean
  createdDate?: string
}

export interface ProductItem {
  id: string
  name: string
  category: 'Dog Food' | 'Cat Food' | 'Pet Toys' | 'Grooming' | 'Bedding'
  animal: string
  price: number
  originalPrice?: number
  size: string
  image: string
  description: string
  sellerName: string
  sellerAvatar: string
  sellerAddress: string
  sellerRating: number
  reviews?: ReviewItem[]
  isFavorite?: boolean
}

export interface ServiceItem {
  id: string
  name: string
  category: 'Grooming' | 'Veterinarian' | 'Trainers'
  serviceType: string
  price: number
  contactPhone: string
  contactEmail?: string
  image: string
  avatar: string
  description: string
  address: string
  rating: number
  reviews?: ReviewItem[]
  mapX?: number
  mapY?: number
}

export interface CartItem {
  product: ProductItem
  quantity: number
}

export interface ChatThread {
  id: string
  participantName: string
  participantAvatar: string
  subtitle: string
  petId?: string
  unreadCount: number
}

export interface ChatMessage {
  id: string
  threadId: string
  senderId: string
  senderName: string
  text: string
  imageAttachment?: string
  time: string
  date: string
  isMe: boolean
}

export interface NotificationItem {
  id: string
  type: 'transaction' | 'adoption' | 'service'
  title: string
  description: string
  amount?: string
  timeAgo: string
  read: boolean
}

export interface AdoptionSchedule {
  id: string
  kind: 'adoption' | 'service'
  petId?: string
  serviceId?: string
  title: string
  subtitle: string
  image: string
  providerName: string
  providerPhone: string
  address: string
  customerName: string
  customerPhone: string
  scheduledDate: string
  scheduledTime?: string
  message: string
  status: 'Pending' | 'Accepted' | 'Completed' | 'Cancelled'
}

export interface TransactionRecord {
  id: string
  type: 'Product Order' | 'Pet Purchase' | 'Adoption' | 'Service Booking'
  title: string
  itemsSummary: string
  totalAmount: number
  deliveryType?: 'Pick up' | 'Ship' | 'On-Site'
  paymentMethod?: string
  status: 'Completed' | 'Scheduled' | 'Processing'
  date: string
}

export interface BlogPost {
  id: string
  tag: string
  title: string
  summary: string
  readTime: string
  author: string
  date: string
  image: string
  content: string[]
}

export interface FilterState {
  sort: 'Recommendation' | 'Price: Low to High' | 'Price: High to Low' | 'Highest Rated' | 'Newest'
  petType: 'All' | 'Sale' | 'Adoption'
  animal: AnimalFilter
  priceMin: number
  priceMax: number
  ageRange: 'All' | '0-1' | '1-3' | '3+'
  sizeWeight: 'All' | 'Under 4 Kg' | '4-12 Kg' | '12+ Kg'
  location: string
}
