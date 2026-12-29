import React, { useState, useEffect } from 'react'
import { StatusBar } from './components/StatusBar'
import { BottomNav } from './components/BottomNav'
import { FilterDrawer, defaultFilterState } from './components/FilterDrawer'
import { ServiceBookingModal } from './components/ServiceBookingModal'

// Views
import { SplashView } from './views/SplashView'
import { LoginView } from './views/LoginView'
import { RegisterView } from './views/RegisterView'
import { HomeDashboardView } from './views/HomeDashboardView'
import { MarketplaceView } from './views/MarketplaceView'
import { PetDetailView } from './views/PetDetailView'
import { ProductDetailView } from './views/ProductDetailView'
import { NearbyMapView } from './views/NearbyMapView'
import { ChatView } from './views/ChatView'
import { AdoptApplicationView } from './views/AdoptApplicationView'
import { AdoptSuccessView } from './views/AdoptSuccessView'
import { FavoritesView } from './views/FavoritesView'
import { CartBagView } from './views/CartBagView'
import { CheckoutView } from './views/CheckoutView'
import { OrderSuccessView } from './views/OrderSuccessView'
import { ProfileView } from './views/ProfileView'
import { EditProfileView } from './views/EditProfileView'
import { NotificationsView } from './views/NotificationsView'
import { MessagesListView } from './views/MessagesListView'
import { AppointmentsView } from './views/AppointmentsView'
import { SellerVerificationView } from './views/SellerVerificationView'
import { CreateListingView } from './views/CreateListingView'
import { TransactionsView } from './views/TransactionsView'
import { PetCareHubView } from './views/PetCareHubView'

// Types & Initial Data
import {
  TabType,
  MarketplaceTab,
  UserProfile,
  PetListing,
  ProductItem,
  ServiceItem,
  CartItem,
  ChatThread,
  ChatMessage,
  NotificationItem,
  AdoptionSchedule,
  TransactionRecord,
  BlogPost,
  FilterState,
  ReviewItem
} from './types'

import {
  initialUser,
  initialPets,
  initialProducts,
  initialServices,
  initialThreads,
  initialMessages,
  initialNotifications,
  initialAdoptions,
  initialTransactions,
  initialBlogs
} from './data/mockData'

import { Smartphone, Monitor, Layers, CheckCircle2 } from 'lucide-react'

const STORAGE_KEY = 'ph_pets_app_state_v3'

function loadPersisted<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed[key] !== undefined ? parsed[key] : fallback
  } catch {
    return fallback
  }
}

export function App() {
  const [currentView, setCurrentView] = useState<
    | 'splash'
    | 'login'
    | 'register'
    | 'main'
    | 'marketplace'
    | 'pet_detail'
    | 'product_detail'
    | 'nearby_map'
    | 'chat'
    | 'adopt_application'
    | 'adopt_success'
    | 'favorites'
    | 'checkout'
    | 'order_success'
    | 'edit_profile'
    | 'notifications'
    | 'seller_verification'
    | 'create_listing'
    | 'transactions'
    | 'pet_care_hub'
  >('main')

  const [currentTab, setCurrentTab] = useState<TabType>('home')
  const [marketplaceTab, setMarketplaceTab] = useState<MarketplaceTab | 'SERVICES'>('FOR SALE')

  // App Data State (persisted to localStorage)
  const [user, setUser] = useState<UserProfile>(() => loadPersisted('user', initialUser))
  const [pets, setPets] = useState<PetListing[]>(() => loadPersisted('pets', initialPets))
  const [products, setProducts] = useState<ProductItem[]>(() => loadPersisted('products', initialProducts))
  const [services] = useState<ServiceItem[]>(initialServices)
  const [blogs] = useState<BlogPost[]>(initialBlogs)
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadPersisted('cartItems', [
      { product: initialProducts[0], quantity: 1 },
      { product: initialProducts[1], quantity: 1 }
    ])
  )
  const [threads, setThreads] = useState<ChatThread[]>(() => loadPersisted('threads', initialThreads))
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadPersisted('messages', initialMessages))
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    loadPersisted('notifications', initialNotifications)
  )
  const [adoptions, setAdoptions] = useState<AdoptionSchedule[]>(() =>
    loadPersisted('adoptions', initialAdoptions)
  )
  const [transactions, setTransactions] = useState<TransactionRecord[]>(() =>
    loadPersisted('transactions', initialTransactions)
  )

  // Selected Entities & Modals
  const [selectedPet, setSelectedPet] = useState<PetListing>(pets[0] || initialPets[0])
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(products[0] || initialProducts[0])
  const [checkoutPet, setCheckoutPet] = useState<PetListing | null>(null)
  const [activeThreadId, setActiveThreadId] = useState<string>(threads[0]?.id || 'thread_carlo')
  const [bookingService, setBookingService] = useState<ServiceItem | null>(null)
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | undefined>(undefined)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>(defaultFilterState)
  const [listingInitialType, setListingInitialType] = useState<'adoption' | 'sale'>('adoption')

  // UI Helpers
  const [isDeviceFrame, setIsDeviceFrame] = useState(true)
  const [showScreenPicker, setShowScreenPicker] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
  }

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          pets,
          products,
          cartItems,
          threads,
          messages,
          notifications,
          adoptions,
          transactions
        })
      )
    } catch {
      // Ignore storage quota errors for large image uploads
    }
  }, [user, pets, products, cartItems, threads, messages, notifications, adoptions, transactions])

  // Keep selectedPet/Product synced when updated (favorites, reviews)
  const currentSelectedPet = pets.find((p) => p.id === selectedPet.id) || selectedPet
  const currentSelectedProduct = products.find((p) => p.id === selectedProduct.id) || selectedProduct
  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0]

  // Handlers
  const handleToggleFavoritePet = (petId: string) => {
    setPets((prev) =>
      prev.map((p) => (p.id === petId ? { ...p, isFavorite: !p.isFavorite } : p))
    )
  }

  const handleToggleFavoriteProduct = (prodId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === prodId ? { ...p, isFavorite: !p.isFavorite } : p))
    )
  }

  const handleAddPetReview = (petId: string, rating: number, comment: string) => {
    const rev: ReviewItem = {
      id: `rev_${Date.now()}`,
      authorName: user.name,
      authorAvatar: user.avatar,
      rating,
      comment,
      date: 'Today'
    }
    setPets((prev) =>
      prev.map((p) => {
        if (p.id !== petId) return p
        const nextReviews = [rev, ...(p.reviews || [])]
        const avg = nextReviews.reduce((s, r) => s + r.rating, 0) / nextReviews.length
        return { ...p, reviews: nextReviews, sellerRating: Number(avg.toFixed(1)) }
      })
    )
    showToast('Seller review posted!')
  }

  const handleAddProductReview = (productId: string, rating: number, comment: string) => {
    const rev: ReviewItem = {
      id: `rev_${Date.now()}`,
      authorName: user.name,
      authorAvatar: user.avatar,
      rating,
      comment,
      date: 'Today'
    }
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p
        const nextReviews = [rev, ...(p.reviews || [])]
        const avg = nextReviews.reduce((s, r) => s + r.rating, 0) / nextReviews.length
        return { ...p, reviews: nextReviews, sellerRating: Number(avg.toFixed(1)) }
      })
    )
    showToast('Product review posted!')
  }

  const handleAddToCart = (product: ProductItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
    showToast(`Added "${product.name}" to Bag`)
  }

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta
            return newQty > 0 ? { ...item, quantity: newQty } : null
          }
          return item
        })
        .filter(Boolean) as CartItem[]
    )
  }

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId))
  }

  const openChatWithParticipant = (
    name: string,
    avatar: string,
    subtitle: string,
    pet?: PetListing
  ) => {
    const existing = threads.find(
      (t) => t.participantName.toLowerCase() === name.toLowerCase()
    )
    let threadId = existing?.id
    if (!existing) {
      threadId = `thread_${Date.now()}`
      const newThread: ChatThread = {
        id: threadId,
        participantName: name,
        participantAvatar: avatar,
        subtitle,
        petId: pet?.id,
        unreadCount: 0
      }
      setThreads((prev) => [newThread, ...prev])
    } else {
      setThreads((prev) =>
        prev.map((t) => (t.id === existing.id ? { ...t, unreadCount: 0 } : t))
      )
    }
    if (pet) setSelectedPet(pet)
    setActiveThreadId(threadId!)
    setCurrentView('chat')
  }

  const handleSendMessage = (text: string, imageAttachment?: string) => {
    const threadId = activeThread.id
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      threadId,
      senderId: user.id,
      senderName: user.name,
      text,
      imageAttachment,
      time: 'Just now',
      date: 'Today',
      isMe: true
    }
    setMessages((prev) => [...prev, newMsg])

    const participantName = activeThread.participantName
    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: `reply_${Date.now()}`,
        threadId,
        senderId: 'seller_reply',
        senderName: participantName,
        text: `Thanks for messaging ${participantName}! We received your note and will confirm your schedule shortly.`,
        time: 'Just now',
        date: 'Today',
        isMe: false
      }
      setMessages((prev) => [...prev, replyMsg])
    }, 900)
  }

  const handleAdoptionSubmit = (data: {
    petId: string
    petName: string
    adopterName: string
    adopterPhone: string
    scheduledDate: string
    message: string
  }) => {
    const newSched: AdoptionSchedule = {
      id: `sched_${Date.now()}`,
      kind: 'adoption',
      petId: data.petId,
      title: data.petName,
      subtitle: `${currentSelectedPet.breed} • Adoption Pickup`,
      image: currentSelectedPet.image,
      providerName: currentSelectedPet.sellerName,
      providerPhone: currentSelectedPet.sellerPhone,
      address: currentSelectedPet.sellerAddress,
      customerName: data.adopterName,
      customerPhone: data.adopterPhone,
      scheduledDate: data.scheduledDate,
      message: data.message,
      status: 'Pending'
    }
    setAdoptions((prev) => [newSched, ...prev])

    const newTxn: TransactionRecord = {
      id: `txn_${Date.now()}`,
      type: 'Adoption',
      title: `Adoption Application: ${data.petName}`,
      itemsSummary: `${currentSelectedPet.breed} • Scheduled with ${currentSelectedPet.sellerName}`,
      totalAmount: 0,
      deliveryType: 'Pick up',
      paymentMethod: 'Free Adoption',
      status: 'Scheduled',
      date: data.scheduledDate
    }
    setTransactions((prev) => [newTxn, ...prev])

    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      type: 'adoption',
      title: 'Adoption Application Sent',
      description: `Scheduled pickup application for [${data.scheduledDate}] with ${currentSelectedPet.sellerName} submitted!`,
      timeAgo: 'Just now',
      read: false
    }
    setNotifications((prev) => [newNotif, ...prev])

    setCurrentView('adopt_success')
  }

  const handleConfirmServiceBooking = (payload: {
    service: ServiceItem
    scheduledDate: string
    scheduledTime: string
    petName: string
    address: string
    notes: string
  }) => {
    const newAppt: AdoptionSchedule = {
      id: `sched_${Date.now()}`,
      kind: 'service',
      serviceId: payload.service.id,
      title: payload.service.name,
      subtitle: `${payload.service.category} • For ${payload.petName}`,
      image: payload.service.image,
      providerName: payload.service.name,
      providerPhone: payload.service.contactPhone,
      address: payload.address,
      customerName: user.name,
      customerPhone: user.phone,
      scheduledDate: payload.scheduledDate,
      scheduledTime: payload.scheduledTime,
      message: payload.notes || `Booking for ${payload.petName}`,
      status: 'Accepted'
    }
    setAdoptions((prev) => [newAppt, ...prev])

    const newTxn: TransactionRecord = {
      id: `txn_${Date.now()}`,
      type: 'Service Booking',
      title: payload.service.name,
      itemsSummary: `${payload.service.serviceType} (${payload.petName})`,
      totalAmount: payload.service.price,
      deliveryType: 'On-Site',
      paymentMethod: 'Pay at Appointment',
      status: 'Scheduled',
      date: `${payload.scheduledDate} ${payload.scheduledTime}`
    }
    setTransactions((prev) => [newTxn, ...prev])

    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      type: 'service',
      title: 'Service Booking Confirmed',
      description: `${payload.service.name} scheduled on ${payload.scheduledDate} at ${payload.scheduledTime}.`,
      amount: `₱ ${payload.service.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      timeAgo: 'Just now',
      read: false
    }
    setNotifications((prev) => [newNotif, ...prev])

    setBookingService(null)
    showToast(`Booked ${payload.service.name}!`)
  }

  const handleOrderSuccess = (summary: {
    title: string
    itemsSummary: string
    totalAmount: number
    deliveryType: 'Pick up' | 'Ship'
    paymentMethod: string
    isPetPurchase: boolean
  }) => {
    const newTxn: TransactionRecord = {
      id: `txn_${Date.now()}`,
      type: summary.isPetPurchase ? 'Pet Purchase' : 'Product Order',
      title: summary.title,
      itemsSummary: summary.itemsSummary,
      totalAmount: summary.totalAmount,
      deliveryType: summary.deliveryType,
      paymentMethod: summary.paymentMethod,
      status: 'Completed',
      date: 'Today'
    }
    setTransactions((prev) => [newTxn, ...prev])

    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      type: 'transaction',
      title: 'Order Confirmed',
      description: `${summary.title} (${summary.paymentMethod}) placed successfully.`,
      amount: `₱ ${summary.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      timeAgo: 'Just now',
      read: false
    }
    setNotifications((prev) => [newNotif, ...prev])

    if (summary.isPetPurchase) {
      setCheckoutPet(null)
    } else {
      setCartItems([])
    }
    setCurrentView('order_success')
  }

  const handleCreateNewPetListing = (newPet: PetListing) => {
    setPets((prev) => [newPet, ...prev])
    setSelectedPet(newPet)
    setMarketplaceTab(newPet.type === 'adoption' ? 'FOR ADOPTION' : 'FOR SALE')
    setCurrentView('marketplace')
    showToast(`Published "${newPet.name}"!`)
  }

  const handleCreateNewProductListing = (newProd: ProductItem) => {
    setProducts((prev) => [newProd, ...prev])
    setSelectedProduct(newProd)
    setMarketplaceTab('PRODUCT')
    setCurrentView('marketplace')
    showToast(`Published "${newProd.name}"!`)
  }

  const handleResetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(initialUser)
    setPets(initialPets)
    setProducts(initialProducts)
    setCartItems([
      { product: initialProducts[0], quantity: 1 },
      { product: initialProducts[1], quantity: 1 }
    ])
    setThreads(initialThreads)
    setMessages(initialMessages)
    setNotifications(initialNotifications)
    setAdoptions(initialAdoptions)
    setTransactions(initialTransactions)
    setFilters(defaultFilterState)
    showToast('App data reset to defaults')
  }

  const unreadNotifsCount = notifications.filter((n) => !n.read).length
  const unreadMessagesCount = threads.reduce((sum, t) => sum + t.unreadCount, 0)
  const favoritePets = pets.filter((p) => p.isFavorite)
  const favoriteProducts = products.filter((p) => p.isFavorite)

  const renderCurrentView = () => {
    switch (currentView) {
      case 'splash':
        return (
          <SplashView
            onGoToLogin={() => setCurrentView('login')}
            onGoToRegister={() => setCurrentView('register')}
          />
        )

      case 'login':
        return (
          <LoginView
            onBack={() => setCurrentView('splash')}
            onLoginSuccess={(payload) => {
              if (payload) {
                setUser((prev) => ({
                  ...prev,
                  role: payload.role,
                  email: payload.identifier.includes('@') ? payload.identifier : prev.email
                }))
              }
              setCurrentTab('home')
              setCurrentView('main')
              showToast('Signed in successfully')
            }}
            onGoToRegister={() => setCurrentView('register')}
            darkMode={user.darkMode}
          />
        )

      case 'register':
        return (
          <RegisterView
            onBack={() => setCurrentView('splash')}
            onRegisterSuccess={(payload) => {
              if (payload) {
                setUser((prev) => ({
                  ...prev,
                  name: payload.name,
                  role: payload.role,
                  email: payload.identifier.includes('@') ? payload.identifier : prev.email,
                  phone: !payload.identifier.includes('@') ? payload.identifier : prev.phone
                }))
              }
              setCurrentTab('home')
              setCurrentView('main')
              showToast('Account created!')
            }}
            onGoToLogin={() => setCurrentView('login')}
            darkMode={user.darkMode}
          />
        )

      case 'marketplace':
        return (
          <MarketplaceView
            initialTab={marketplaceTab}
            pets={pets}
            products={products}
            services={services}
            filters={filters}
            onResetFilters={() => setFilters(defaultFilterState)}
            onBack={() => setCurrentView('main')}
            onOpenPetDetail={(pet) => {
              setSelectedPet(pet)
              setCurrentView('pet_detail')
            }}
            onOpenProductDetail={(prod) => {
              setSelectedProduct(prod)
              setCurrentView('product_detail')
            }}
            onAddToCart={handleAddToCart}
            onOpenFilterDrawer={() => setIsFilterOpen(true)}
            onToggleFavoritePet={handleToggleFavoritePet}
            onToggleFavoriteProduct={handleToggleFavoriteProduct}
            onBookService={(serv) => setBookingService(serv)}
            darkMode={user.darkMode}
          />
        )

      case 'pet_detail':
        return (
          <PetDetailView
            pet={currentSelectedPet}
            onBack={() => setCurrentView('marketplace')}
            onToggleFavorite={handleToggleFavoritePet}
            onChatSeller={(pet) =>
              openChatWithParticipant(
                pet.sellerName,
                pet.sellerAvatar,
                `${pet.name} • ${pet.breed}`,
                pet
              )
            }
            onContinue={(pet) => {
              if (pet.type === 'adoption') {
                setCurrentView('adopt_application')
              } else {
                setCheckoutPet(pet)
                setCurrentView('checkout')
              }
            }}
            onViewLocation={(pet) => {
              setSelectedPet(pet)
              setCurrentView('nearby_map')
            }}
            onAddReview={handleAddPetReview}
            darkMode={user.darkMode}
          />
        )

      case 'product_detail':
        return (
          <ProductDetailView
            product={currentSelectedProduct}
            onBack={() => setCurrentView('marketplace')}
            onToggleFavorite={handleToggleFavoriteProduct}
            onAddToCart={handleAddToCart}
            onBuyNow={(prod) => {
              handleAddToCart(prod)
              setCheckoutPet(null)
              setCurrentView('checkout')
            }}
            onAddReview={handleAddProductReview}
            darkMode={user.darkMode}
          />
        )

      case 'nearby_map':
        return (
          <NearbyMapView
            pet={currentSelectedPet}
            allPets={pets}
            onBack={() => setCurrentView('pet_detail')}
            onSelectPet={(p) => setSelectedPet(p)}
            onChatSeller={(pet) =>
              openChatWithParticipant(
                pet.sellerName,
                pet.sellerAvatar,
                `${pet.name} • ${pet.breed}`,
                pet
              )
            }
            onContinuePet={(pet) => {
              setSelectedPet(pet)
              if (pet.type === 'adoption') {
                setCurrentView('adopt_application')
              } else {
                setCheckoutPet(pet)
                setCurrentView('checkout')
              }
            }}
            darkMode={user.darkMode}
          />
        )

      case 'chat': {
        const threadPet = activeThread.petId
          ? pets.find((p) => p.id === activeThread.petId)
          : undefined
        return (
          <ChatView
            thread={activeThread}
            pet={threadPet}
            onBack={() => {
              if (currentTab === 'message') {
                setCurrentView('main')
              } else {
                setCurrentView('pet_detail')
              }
            }}
            onSendApplication={(pet) => {
              setSelectedPet(pet)
              setCurrentView('adopt_application')
            }}
            messages={messages.filter((m) => m.threadId === activeThread.id)}
            onSendMessage={handleSendMessage}
            darkMode={user.darkMode}
          />
        )
      }

      case 'adopt_application':
        return (
          <AdoptApplicationView
            pet={currentSelectedPet}
            user={user}
            onBack={() => setCurrentView('pet_detail')}
            onSubmitApplication={handleAdoptionSubmit}
            darkMode={user.darkMode}
          />
        )

      case 'adopt_success':
        return (
          <AdoptSuccessView
            onBackToHome={() => {
              setCurrentTab('home')
              setCurrentView('main')
            }}
            onViewAppointments={() => {
              setCurrentTab('appointment')
              setCurrentView('main')
            }}
            darkMode={user.darkMode}
          />
        )

      case 'favorites':
        return (
          <FavoritesView
            favoritePets={favoritePets}
            favoriteProducts={favoriteProducts}
            services={services}
            onBack={() => setCurrentView('main')}
            onOpenPetDetail={(pet) => {
              setSelectedPet(pet)
              setCurrentView('pet_detail')
            }}
            onOpenProductDetail={(prod) => {
              setSelectedProduct(prod)
              setCurrentView('product_detail')
            }}
            onAddToCart={handleAddToCart}
            onRemoveFavoriteProduct={handleToggleFavoriteProduct}
            onRemoveFavoritePet={handleToggleFavoritePet}
            onBookService={(serv) => setBookingService(serv)}
            onCheckout={() => {
              if (cartItems.length === 0 && favoriteProducts.length > 0) {
                favoriteProducts.forEach((p) => handleAddToCart(p))
              }
              setCheckoutPet(null)
              setCurrentView('checkout')
            }}
            darkMode={user.darkMode}
          />
        )

      case 'checkout':
        return (
          <CheckoutView
            cartItems={cartItems}
            checkoutPet={checkoutPet}
            user={user}
            onBack={() => {
              if (checkoutPet) {
                setCheckoutPet(null)
                setCurrentView('pet_detail')
              } else {
                setCurrentView('main')
              }
            }}
            onOrderSuccess={handleOrderSuccess}
            darkMode={user.darkMode}
          />
        )

      case 'order_success':
        return (
          <OrderSuccessView
            onBackToHome={() => {
              setCurrentTab('home')
              setCurrentView('main')
            }}
            onViewTransactions={() => setCurrentView('transactions')}
            darkMode={user.darkMode}
          />
        )

      case 'edit_profile':
        return (
          <EditProfileView
            user={user}
            onBack={() => setCurrentView('main')}
            onSave={(updated) => {
              setUser((prev) => ({ ...prev, ...updated }))
              showToast('Profile saved!')
            }}
            darkMode={user.darkMode}
          />
        )

      case 'notifications':
        return (
          <NotificationsView
            notifications={notifications}
            onBack={() => setCurrentView('main')}
            onMarkAllRead={() => {
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
              showToast('All notifications marked read')
            }}
            onSelectNotification={(item) => {
              setNotifications((prev) =>
                prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
              )
              if (item.type === 'transaction') {
                setCurrentView('transactions')
              } else {
                setCurrentTab('appointment')
                setCurrentView('main')
              }
            }}
            darkMode={user.darkMode}
          />
        )

      case 'seller_verification':
        return (
          <SellerVerificationView
            onBack={() => setCurrentView('main')}
            onVerifiedSuccess={(idType) => {
              setUser((prev) => ({
                ...prev,
                isVerifiedSeller: true,
                verifiedIdType: idType,
                role: 'Seller'
              }))
              showToast('Seller verification approved!')
              setTimeout(() => {
                setListingInitialType('sale')
                setCurrentView('create_listing')
              }, 800)
            }}
            darkMode={user.darkMode}
          />
        )

      case 'create_listing':
        return (
          <CreateListingView
            initialType={listingInitialType}
            user={user}
            onBack={() => setCurrentView('main')}
            onCreatePetListing={handleCreateNewPetListing}
            onCreateProductListing={handleCreateNewProductListing}
            darkMode={user.darkMode}
          />
        )

      case 'transactions':
        return (
          <TransactionsView
            transactions={transactions}
            onBack={() => {
              setCurrentTab('account')
              setCurrentView('main')
            }}
            darkMode={user.darkMode}
          />
        )

      case 'pet_care_hub':
        return (
          <PetCareHubView
            blogs={blogs}
            initialBlog={selectedBlog}
            onBack={() => setCurrentView('main')}
            darkMode={user.darkMode}
          />
        )

      case 'main':
      default:
        return (
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="flex-1 flex flex-col overflow-hidden">
              {currentTab === 'home' && (
                <HomeDashboardView
                  user={user}
                  pets={pets}
                  blogs={blogs}
                  onOpenMarketplace={(tab) => {
                    if (tab) setMarketplaceTab(tab)
                    setCurrentView('marketplace')
                  }}
                  onOpenPetDetail={(pet) => {
                    setSelectedPet(pet)
                    setCurrentView('pet_detail')
                  }}
                  onOpenFavorites={() => setCurrentView('favorites')}
                  onOpenNotifications={() => setCurrentView('notifications')}
                  onOpenServices={() => {
                    setMarketplaceTab('SERVICES')
                    setCurrentView('marketplace')
                  }}
                  onOpenSell={() => {
                    if (!user.isVerifiedSeller) {
                      setCurrentView('seller_verification')
                    } else {
                      setListingInitialType('sale')
                      setCurrentView('create_listing')
                    }
                  }}
                  onOpenBlog={(blog) => {
                    setSelectedBlog(blog)
                    setCurrentView('pet_care_hub')
                  }}
                  onToggleFavorite={handleToggleFavoritePet}
                  unreadNotifsCount={unreadNotifsCount}
                  darkMode={user.darkMode}
                />
              )}

              {currentTab === 'appointment' && (
                <AppointmentsView
                  adoptions={adoptions}
                  onOpenMap={(petId) => {
                    const match = pets.find((p) => p.id === petId) || pets[0]
                    setSelectedPet(match)
                    setCurrentView('nearby_map')
                  }}
                  onOpenChat={(providerName) => {
                    const petMatch = pets.find((p) => p.sellerName === providerName)
                    const servMatch = services.find((s) => s.name === providerName)
                    openChatWithParticipant(
                      providerName,
                      petMatch?.sellerAvatar || servMatch?.avatar || '/assets/avatar_vetsaver.svg',
                      petMatch ? `${petMatch.name} • ${petMatch.breed}` : servMatch?.serviceType || 'Pet Care',
                      petMatch
                    )
                  }}
                  onUpdateStatus={(id, status) => {
                    setAdoptions((prev) =>
                      prev.map((a) => (a.id === id ? { ...a, status } : a))
                    )
                    showToast(`Appointment marked ${status}`)
                  }}
                  darkMode={user.darkMode}
                />
              )}

              {currentTab === 'message' && (
                <MessagesListView
                  threads={threads}
                  messages={messages}
                  onSelectThread={(thread) => {
                    setThreads((prev) =>
                      prev.map((t) => (t.id === thread.id ? { ...t, unreadCount: 0 } : t))
                    )
                    setActiveThreadId(thread.id)
                    setCurrentView('chat')
                  }}
                  darkMode={user.darkMode}
                />
              )}

              {currentTab === 'bag' && (
                <CartBagView
                  cartItems={cartItems}
                  onBack={() => setCurrentTab('home')}
                  onUpdateQuantity={handleUpdateCartQuantity}
                  onRemoveItem={handleRemoveCartItem}
                  onProceedCheckout={() => {
                    setCheckoutPet(null)
                    setCurrentView('checkout')
                  }}
                  darkMode={user.darkMode}
                />
              )}

              {currentTab === 'account' && (
                <ProfileView
                  user={user}
                  onBack={() => setCurrentTab('home')}
                  onEditProfile={() => setCurrentView('edit_profile')}
                  onSwitchRole={(role) => {
                    setUser((prev) => ({ ...prev, role }))
                    showToast(`Switched to ${role} Mode`)
                  }}
                  onOpenTransactions={() => setCurrentView('transactions')}
                  onOpenSellerVerification={() => setCurrentView('seller_verification')}
                  onOpenCreateListing={(type) => {
                    setListingInitialType(type)
                    setCurrentView('create_listing')
                  }}
                  onOpenPetCareHub={() => {
                    setSelectedBlog(undefined)
                    setCurrentView('pet_care_hub')
                  }}
                  onReportIssue={(subject, details) => {
                    const newNotif: NotificationItem = {
                      id: `notif_${Date.now()}`,
                      type: 'service',
                      title: 'Support Ticket Logged',
                      description: `${subject}: "${details}" — PH PETS team will respond within 24h.`,
                      timeAgo: 'Just now',
                      read: false
                    }
                    setNotifications((prev) => [newNotif, ...prev])
                    showToast('Support ticket submitted!')
                  }}
                  onToggleDarkMode={() =>
                    setUser((prev) => ({ ...prev, darkMode: !prev.darkMode }))
                  }
                  onResetDemoData={handleResetDemoData}
                  onLogout={() => setCurrentView('splash')}
                  darkMode={user.darkMode}
                />
              )}
            </div>

            <BottomNav
              currentTab={currentTab}
              onSelectTab={(tab) => setCurrentTab(tab)}
              cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
              unreadMessagesCount={unreadMessagesCount}
              darkMode={user.darkMode}
            />
          </div>
        )
    }
  }

  // PDF Page Direct Navigator Map
  const pdfScreens = [
    { page: 1, name: 'Splash Screen', action: () => setCurrentView('splash') },
    { page: 2, name: 'Login Screen', action: () => setCurrentView('login') },
    { page: 3, name: 'Register Screen', action: () => setCurrentView('register') },
    { page: 4, name: 'Home Dashboard', action: () => { setCurrentView('main'); setCurrentTab('home') } },
    { page: 5, name: 'Marketplace (For Sale)', action: () => { setMarketplaceTab('FOR SALE'); setCurrentView('marketplace') } },
    { page: 6, name: 'Marketplace (Adoption)', action: () => { setMarketplaceTab('FOR ADOPTION'); setCurrentView('marketplace') } },
    { page: 7, name: 'Product Market', action: () => { setMarketplaceTab('PRODUCT'); setCurrentView('marketplace') } },
    { page: 8, name: 'Pet Services Directory', action: () => { setMarketplaceTab('SERVICES'); setCurrentView('marketplace') } },
    { page: 9, name: 'Search & Filters Sheet', action: () => { setCurrentView('marketplace'); setIsFilterOpen(true) } },
    { page: 10, name: 'Purchase Pet Detail (Stern)', action: () => { setSelectedPet(pets[1] || initialPets[1]); setCurrentView('pet_detail') } },
    { page: 11, name: 'Adopt Pet Detail (Kot)', action: () => { setSelectedPet(pets[0] || initialPets[0]); setCurrentView('pet_detail') } },
    { page: 12, name: 'Nearby Location Map', action: () => { setSelectedPet(pets[0] || initialPets[0]); setCurrentView('nearby_map') } },
    { page: 13, name: 'In-App Chat (Carlo)', action: () => { setActiveThreadId('thread_carlo'); setCurrentView('chat') } },
    { page: 14, name: 'Send Adoption Application', action: () => { setSelectedPet(pets[0] || initialPets[0]); setCurrentView('adopt_application') } },
    { page: 15, name: 'Adoption Success', action: () => setCurrentView('adopt_success') },
    { page: 16, name: 'Favorites & Wishlist', action: () => setCurrentView('favorites') },
    { page: 17, name: 'Product Detail', action: () => { setSelectedProduct(products[0] || initialProducts[0]); setCurrentView('product_detail') } },
    { page: 18, name: 'My Bag (Shopping Cart)', action: () => { setCurrentView('main'); setCurrentTab('bag') } },
    { page: 19, name: 'Checkout Screen', action: () => { setCheckoutPet(null); setCurrentView('checkout') } },
    { page: 20, name: 'Purchase Success', action: () => setCurrentView('order_success') },
    { page: 21, name: 'Profile Dashboard', action: () => { setCurrentView('main'); setCurrentTab('account') } },
    { page: 22, name: 'Edit Profile Screen', action: () => setCurrentView('edit_profile') },
    { page: 23, name: 'Notifications Center', action: () => setCurrentView('notifications') },
    { page: 24, name: 'Messages List', action: () => { setCurrentView('main'); setCurrentTab('message') } },
    { page: 25, name: 'Seller Verification', action: () => setCurrentView('seller_verification') },
    { page: 26, name: 'Create New Listing', action: () => setCurrentView('create_listing') }
  ]

  return (
    <div className="min-h-screen bg-[#1F1713] text-[#222222] flex flex-col items-center justify-center p-0 md:p-6 select-none font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Floating Control Toolbar */}
      <div className="w-full max-w-md hidden md:flex items-center justify-between mb-3 px-3 py-2 bg-neutral-900/90 backdrop-blur-md rounded-2xl text-white text-xs border border-neutral-700/60 shadow-xl">
        <div className="flex items-center space-x-2">
          <img src="/assets/logo.jpg" alt="Logo" className="w-6 h-6 rounded-full object-cover" />
          <span className="font-extrabold text-[#FA8A34] tracking-wide">PH PETS</span>
          <span className="text-[10px] bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-full border border-neutral-700">
            Mockup App
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowScreenPicker(!showScreenPicker)}
            className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-95 text-white font-bold rounded-xl transition-all"
          >
            <Layers size={13} />
            <span>All 26 Screens</span>
          </button>

          <button
            onClick={() => setIsDeviceFrame(!isDeviceFrame)}
            className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-xl text-neutral-300 transition-colors"
            title="Toggle Smartphone Frame"
          >
            {isDeviceFrame ? <Monitor size={15} /> : <Smartphone size={15} />}
          </button>
        </div>
      </div>

      {/* Screen Navigator Modal Picker */}
      {showScreenPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-[#25201E] text-white rounded-3xl p-5 border border-neutral-700 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <div>
                <h3 className="font-extrabold text-base text-[#FA8A34]">
                  PDF Design Screens Index
                </h3>
                <p className="text-xs text-neutral-400">
                  Select any of the 26 screens from GROUP9_Design Interface.pdf
                </p>
              </div>
              <button
                onClick={() => setShowScreenPicker(false)}
                className="text-xs font-bold px-3 py-1 bg-neutral-800 rounded-full hover:bg-neutral-700"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pt-3 space-y-1.5 pr-1">
              {pdfScreens.map((s) => (
                <button
                  key={s.page}
                  onClick={() => {
                    s.action()
                    setShowScreenPicker(false)
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-800/80 hover:bg-[#FA8A34] hover:text-white flex items-center justify-between text-xs font-semibold text-left transition-all active:scale-[0.99] group"
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 rounded-md bg-neutral-900 group-hover:bg-white/20 text-neutral-300 group-hover:text-white flex items-center justify-center font-bold text-[11px]">
                      {s.page}
                    </span>
                    <span>{s.name}</span>
                  </div>
                  <span className="text-[10px] text-neutral-400 group-hover:text-white/80">
                    Page {s.page}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Device Frame Container */}
      <div
        className={`w-full transition-all duration-300 flex flex-col overflow-hidden ${
          isDeviceFrame
            ? 'max-w-[390px] h-[844px] rounded-[48px] border-[10px] border-[#2C2623] shadow-2xl ring-1 ring-white/10 relative'
            : 'max-w-md h-screen md:h-[844px] md:rounded-3xl shadow-xl relative'
        } ${user.darkMode ? 'bg-[#181514]' : 'bg-white'}`}
      >
        {isDeviceFrame && (
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#2C2623] rounded-full z-50 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-[#181514] border border-neutral-700 ml-12" />
          </div>
        )}

        <StatusBar
          darkMode={user.darkMode}
          bgTransparent={currentView === 'splash' || currentView === 'nearby_map'}
        />

        {/* In-App Toast Notification */}
        {toast && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 z-50 bg-[#3D1E0B] text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center space-x-1.5 whitespace-nowrap">
            <CheckCircle2 size={14} className="text-green-400" />
            <span>{toast}</span>
          </div>
        )}

        <div className="flex-1 flex flex-col overflow-hidden relative">
          {renderCurrentView()}
        </div>

        {isDeviceFrame && (
          <div className="w-full flex justify-center py-2 bg-inherit z-50">
            <div className={`w-32 h-1 rounded-full ${user.darkMode ? 'bg-white/30' : 'bg-black/25'}`} />
          </div>
        )}
      </div>

      {/* Filter Bottom Sheet */}
      <FilterDrawer
        isOpen={isFilterOpen}
        currentFilters={filters}
        onClose={() => setIsFilterOpen(false)}
        onApply={(nextFilters) => {
          setFilters(nextFilters)
          showToast('Filters applied')
        }}
        onReset={() => {
          setFilters(defaultFilterState)
          showToast('Filters cleared')
        }}
        darkMode={user.darkMode}
      />

      {/* Service Booking Modal */}
      <ServiceBookingModal
        service={bookingService}
        user={user}
        onClose={() => setBookingService(null)}
        onConfirmBooking={handleConfirmServiceBooking}
        darkMode={user.darkMode}
      />
    </div>
  )
}
export default App
