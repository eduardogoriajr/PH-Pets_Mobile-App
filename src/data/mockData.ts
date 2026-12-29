import {
  UserProfile,
  PetListing,
  ProductItem,
  ServiceItem,
  ChatThread,
  ChatMessage,
  NotificationItem,
  AdoptionSchedule,
  TransactionRecord,
  BlogPost
} from '../types'

export const initialUser: UserProfile = {
  id: 'usr_marco',
  name: 'Marco Santos',
  email: 'marco.santos@phpets.demo',
  phone: '+639175550142',
  address: '128 Katipunan Ave., Quezon City, Metro Manila',
  avatar: '/assets/avatar_user.svg',
  role: 'Adopter',
  isVerifiedSeller: true,
  verifiedIdType: 'Philippine National ID',
  darkMode: false
}

export const initialPets: PetListing[] = [
  {
    id: 'pet_kot',
    name: 'Kot',
    type: 'adoption',
    animal: 'Cat',
    breed: 'Tabby Cat',
    age: '1 Year old',
    ageYears: 1,
    sex: 'Male',
    weight: '10 Kg',
    weightKg: 10,
    price: 0,
    image: '/assets/pet_kot.jpg',
    description:
      'This chonker has devoured my life savings, and I can no longer keep up feeding this insatiable greedy fluffball. But despite his bottomless appetite, he’s incredibly calm and loves cuddles.',
    sellerName: 'Carlo Mendoza',
    sellerAvatar: '/assets/avatar_carlo.svg',
    sellerAddress: '24 Sampalok st. Manila',
    sellerLocationCity: 'Manila',
    sellerPhone: '0917-555-0188',
    sellerRating: 4.9,
    isVerifiedSeller: true,
    reviews: [
      {
        id: 'rev_kot_1',
        authorName: 'Mia Villanueva',
        authorAvatar: '/assets/avatar_happytails.svg',
        rating: 5,
        comment: 'Carlo was super transparent with Kot’s vaccine records and diet habits. Very trustworthy!',
        date: 'March 10, 2025'
      }
    ],
    distance: '0.5 km',
    travelTime: '8-15 min',
    mapX: 62,
    mapY: 56,
    isFavorite: true,
    createdDate: 'March 14, 2025'
  },
  {
    id: 'pet_stern',
    name: 'Stern',
    type: 'sale',
    animal: 'Cat',
    breed: 'Persian Cat',
    age: '1 Year',
    ageYears: 1,
    sex: 'Male',
    weight: '5.6 Kg',
    weightKg: 5.6,
    price: 4999.0,
    image: '/assets/pet_persian.jpg',
    description:
      'This is Stern, a charming gray Persian with the softest, fluffiest coat you’ll ever pet. With his big, soulful amber eyes, he’ll steal your heart in an instant. Stern loves lounging around, soaking up attention, and being pampered. He’s healthy, litter trained, and fully vaccinated ready to bring cozy vibes and lots of love to his new family.',
    sellerName: 'Marco Santos',
    sellerAvatar: '/assets/avatar_user.svg',
    sellerAddress: 'PhilBest Homes Cainta, Rizal',
    sellerLocationCity: 'Rizal',
    sellerPhone: '0912-345-6789',
    sellerRating: 4.8,
    isVerifiedSeller: true,
    reviews: [
      {
        id: 'rev_stern_1',
        authorName: 'Clarisse Santos',
        authorAvatar: '/assets/avatar_tinypaws.svg',
        rating: 5,
        comment: 'Well-groomed and calm temperament! Seller provided full deworming booklet.',
        date: 'March 8, 2025'
      }
    ],
    distance: '2.1 km',
    travelTime: '20 min',
    mapX: 78,
    mapY: 36,
    isFavorite: false,
    createdDate: 'March 10, 2025'
  },
  {
    id: 'pet_husky',
    name: 'Young Husky',
    type: 'sale',
    animal: 'Dog',
    breed: 'Siberian Husky',
    age: '6 months old',
    ageYears: 0.5,
    sex: 'Male',
    weight: '12 Kg',
    weightKg: 12,
    price: 12999.0,
    image: '/assets/pet_husky.jpg',
    description:
      'Energetic and playful young husky with stunning markings and gentle temperament. Dewormed and with complete 5-in-1 vaccination cards.',
    sellerName: 'Pawfect Breeds Manila',
    sellerAvatar: '/assets/avatar_pawfect.svg',
    sellerAddress: 'Quezon City, Metro Manila',
    sellerLocationCity: 'Quezon City',
    sellerPhone: '0915-555-0199',
    sellerRating: 4.9,
    isVerifiedSeller: true,
    reviews: [
      {
        id: 'rev_husky_1',
        authorName: 'Miguel Reyes',
        authorAvatar: '/assets/avatar_goldenvalley.svg',
        rating: 5,
        comment: 'Healthy puppies with complete vet card and PCCI papers.',
        date: 'March 5, 2025'
      }
    ],
    distance: '4.2 km',
    travelTime: '25 min',
    mapX: 44,
    mapY: 28,
    isFavorite: false,
    createdDate: 'March 12, 2025'
  },
  {
    id: 'pet_hamster',
    name: 'Brown Hamster',
    type: 'sale',
    animal: 'Hamster',
    breed: 'Syrian Hamster',
    age: '2 months old',
    ageYears: 0.2,
    sex: 'Female',
    weight: '0.2 Kg',
    weightKg: 0.2,
    price: 1500.0,
    image: '/assets/pet_hamster.jpg',
    description:
      'Cute, fluffy brown Syrian hamster. Tamed, gentle, and loves sunflower seeds. Comes with a starter bedding and seed pouch.',
    sellerName: 'Tiny Paws PH',
    sellerAvatar: '/assets/avatar_tinypaws.svg',
    sellerAddress: 'Dapitan St., Sampaloc, Manila',
    sellerLocationCity: 'Manila',
    sellerPhone: '0928-111-2233',
    sellerRating: 4.7,
    isVerifiedSeller: true,
    distance: '1.2 km',
    travelTime: '10 min',
    mapX: 38,
    mapY: 42,
    isFavorite: false,
    createdDate: 'March 11, 2025'
  },
  {
    id: 'pet_golden',
    name: 'Young Golden Retriever',
    type: 'sale',
    animal: 'Dog',
    breed: 'Golden Retriever',
    age: '4 Months old',
    ageYears: 0.3,
    sex: 'Male',
    weight: '9 Kg',
    weightKg: 9,
    price: 9999.99,
    image: '/assets/pet_golden.jpg',
    description:
      'Gentle, friendly, and affectionate Golden puppy ready for a warm and loving home. PCCI registered with complete medical record.',
    sellerName: 'Golden Valley Manila',
    sellerAvatar: '/assets/avatar_goldenvalley.svg',
    sellerAddress: 'San Juan, Metro Manila',
    sellerLocationCity: 'Makati',
    sellerPhone: '0919-444-5566',
    sellerRating: 4.9,
    isVerifiedSeller: true,
    distance: '3.0 km',
    travelTime: '18 min',
    mapX: 72,
    mapY: 70,
    isFavorite: true,
    createdDate: 'March 9, 2025'
  },
  {
    id: 'pet_kitten_blue',
    name: 'Stray Blue Eyed Kitten',
    type: 'adoption',
    animal: 'Cat',
    breed: 'Domestic Shorthair Mix',
    age: '2 Months Old',
    ageYears: 0.2,
    sex: 'Female',
    weight: '1.2 Kg',
    weightKg: 1.2,
    price: 0,
    image: '/assets/pet_kitten_blue.jpg',
    description:
      'Rescued fluffy cream-white kitten with striking bright blue eyes looking for a forever home. Litter trained, healthy, and extremely affectionate.',
    sellerName: 'Manila Animal Rescue',
    sellerAvatar: '/assets/avatar_manilarescue.svg',
    sellerAddress: 'Espana Blvd, Manila',
    sellerLocationCity: 'Manila',
    sellerPhone: '0933-777-8899',
    sellerRating: 5.0,
    isVerifiedSeller: true,
    distance: '0.8 km',
    travelTime: '12 min',
    mapX: 51,
    mapY: 41,
    isFavorite: false,
    createdDate: 'March 13, 2025'
  },
  {
    id: 'pet_askal',
    name: 'Cute Askal',
    type: 'adoption',
    animal: 'Dog',
    breed: 'Aspin / Philippine Native Dog',
    age: '2 Months Old',
    ageYears: 0.2,
    sex: 'Female',
    weight: '2.5 Kg',
    weightKg: 2.5,
    price: 0,
    image: '/assets/pet_askal.jpg',
    description:
      'Playful, smart Philippine native Aspin puppy looking for a loving home. Healthy, socialized with kids, vaccinated, and dewormed with care.',
    sellerName: 'Compassion Pet Rescue',
    sellerAvatar: '/assets/avatar_compassion.svg',
    sellerAddress: 'Lacson Ave, Sampaloc, Manila',
    sellerLocationCity: 'Manila',
    sellerPhone: '0945-222-3344',
    sellerRating: 4.9,
    isVerifiedSeller: true,
    distance: '1.5 km',
    travelTime: '15 min',
    mapX: 68,
    mapY: 46,
    isFavorite: false,
    createdDate: 'March 14, 2025'
  },
  {
    id: 'pet_orange_cat',
    name: 'Orange Philippine Cat',
    type: 'adoption',
    animal: 'Cat',
    breed: 'Philippine Puspin',
    age: '5 Months Old',
    ageYears: 0.4,
    sex: 'Male',
    weight: '3.1 Kg',
    weightKg: 3.1,
    price: 0,
    image: '/assets/pet_orange_cat.jpg',
    description:
      'Super sweet ginger-and-white Puspin boy who loves couch naps and chin scratches. Ready for immediate responsible adoption.',
    sellerName: 'Happy Tails Sanctuary',
    sellerAvatar: '/assets/avatar_happytails.svg',
    sellerAddress: 'Sta. Mesa, Manila',
    sellerLocationCity: 'Manila',
    sellerPhone: '0916-999-0011',
    sellerRating: 4.8,
    isVerifiedSeller: true,
    distance: '2.4 km',
    travelTime: '22 min',
    mapX: 82,
    mapY: 64,
    isFavorite: false,
    createdDate: 'March 7, 2025'
  },
  {
    id: 'pet_bird',
    name: 'Sun Conure Parrot',
    type: 'sale',
    animal: 'Bird',
    breed: 'Sun Conure',
    age: '1 Year old',
    ageYears: 1,
    sex: 'Male',
    weight: '0.12 Kg',
    weightKg: 0.12,
    price: 7500.0,
    image: '/assets/pet_bird.jpg',
    description:
      'Vibrant, hand-tamed Sun Conure parrot with brilliant yellow-orange plumage. Friendly, steps up onto fingers, and eats fresh pellets and fruit.',
    sellerName: 'Avian Haven PH',
    sellerAvatar: '/assets/avatar_avianhaven.svg',
    sellerAddress: 'Pasig City, Metro Manila',
    sellerLocationCity: 'Taguig',
    sellerPhone: '0922-333-4455',
    sellerRating: 4.8,
    isVerifiedSeller: true,
    distance: '5.0 km',
    travelTime: '30 min',
    mapX: 86,
    mapY: 48,
    isFavorite: false,
    createdDate: 'March 6, 2025'
  },
  {
    id: 'pet_rat',
    name: 'Pip (Fancy Rat)',
    type: 'adoption',
    animal: 'Other',
    breed: 'Hooded Fancy Rat',
    age: '1 Year',
    ageYears: 1,
    sex: 'Female',
    weight: '0.4 Kg',
    weightKg: 0.4,
    price: 0,
    image: '/assets/pet_rat.jpg',
    description:
      'Clean, gentle hooded domestic fancy rat looking for an attentive guardian. Curious, litter-box smart, and hand-raised.',
    sellerName: 'Tiny Paws PH',
    sellerAvatar: '/assets/avatar_tinypaws.svg',
    sellerAddress: 'Manila City',
    sellerLocationCity: 'Manila',
    sellerPhone: '0917-000-1122',
    sellerRating: 4.7,
    isVerifiedSeller: true,
    distance: '1.9 km',
    travelTime: '16 min',
    mapX: 33,
    mapY: 60,
    isFavorite: false,
    createdDate: 'March 4, 2025'
  }
]

export const initialProducts: ProductItem[] = [
  {
    id: 'prod_dog_food',
    name: 'Bayanihan Paws Milk & Calcium Puppy Food',
    category: 'Dog Food',
    animal: 'Dog',
    price: 1850.0,
    originalPrice: 2150.0,
    size: '1.5Kg',
    image: '/assets/product_dog_food.svg',
    description:
      '1.5kg Bayanihan Paws Milk & Calcium Formula. Specially crafted for growing puppies and nursing dogs, rich in Calcium, Omega-3, and essential Vitamins A & D3.',
    sellerName: 'Pet Express',
    sellerAvatar: '/assets/avatar_petexpress.svg',
    sellerAddress: '32 Pampanga St. Manila',
    sellerRating: 4.8,
    reviews: [
      {
        id: 'rev_p1',
        authorName: 'Marco Santos',
        authorAvatar: '/assets/avatar_user.svg',
        rating: 5,
        comment: 'My golden puppy loves the milk flavor and digests it well!',
        date: 'March 15, 2025'
      }
    ],
    isFavorite: true
  },
  {
    id: 'prod_shampoo',
    name: 'AloePet PH Botanical Aloe & Madre de Cacao Wash',
    category: 'Grooming',
    animal: 'Dog',
    price: 1200.0,
    originalPrice: 1450.0,
    size: '1Liter',
    image: '/assets/product_shampoo.svg',
    description:
      'Organic Aloe Vera and Philippine Madre de Cacao formulation for soothing irritated skin, gently repelling ticks and fleas, and leaving coats soft and fresh.',
    sellerName: 'Pet Express',
    sellerAvatar: '/assets/avatar_petexpress.svg',
    sellerAddress: '32 Pampanga St. Manila',
    sellerRating: 4.9,
    reviews: [
      {
        id: 'rev_p2',
        authorName: 'Angela Bautista',
        authorAvatar: '/assets/avatar_compassion.svg',
        rating: 5,
        comment: 'Cleared up our Aspin’s itchiness within two baths. Smells super fresh!',
        date: 'March 12, 2025'
      }
    ],
    isFavorite: true
  },
  {
    id: 'prod_cat_food',
    name: 'PurrMNL Ocean Fish & Tuna Cat Kibble',
    category: 'Cat Food',
    animal: 'Cat',
    price: 1350.0,
    originalPrice: 1550.0,
    size: '1.5Kg',
    image: '/assets/product_cat_food.svg',
    description:
      'Savory Ocean Fish & Tuna recipe enriched with Taurine, Omega 3 & 6, and zinc for healthy vision, urinary tract care, and a glossy Puspin or Persian coat.',
    sellerName: 'Cozy Pets PH',
    sellerAvatar: '/assets/avatar_cozypets.svg',
    sellerAddress: 'Quezon City, Metro Manila',
    sellerRating: 4.9,
    isFavorite: false
  },
  {
    id: 'prod_bed',
    name: 'CloudPaws Orthopedic Plush Donut Pet Bed',
    category: 'Bedding',
    animal: 'Dog',
    price: 999.0,
    originalPrice: 1299.0,
    size: '40inch',
    image: '/assets/product_bed.svg',
    description:
      'Super soft orthopedic donut pet bed with supportive raised rim for neck comfort. Machine-washable cover with non-slip base, suitable for cats and dogs up to 15kg.',
    sellerName: 'Cozy Pets PH',
    sellerAvatar: '/assets/avatar_cozypets.svg',
    sellerAddress: 'Mandaluyong City',
    sellerRating: 4.7,
    isFavorite: false
  },
  {
    id: 'prod_toy_bone',
    name: 'SqueakPlay Tartan Plush Dog Bone Toy',
    category: 'Pet Toys',
    animal: 'Dog',
    price: 349.0,
    originalPrice: 450.0,
    size: 'Medium',
    image: '/assets/product_toy_bone.svg',
    description:
      'Durable double-stitched plush bone toy with built-in squeaker for fetch, gentle chewing, and indoor boredom relief.',
    sellerName: 'Pet Express',
    sellerAvatar: '/assets/avatar_petexpress.svg',
    sellerAddress: '32 Pampanga St. Manila',
    sellerRating: 4.8,
    isFavorite: false
  },
  {
    id: 'prod_toy_wand',
    name: 'FeatherFly Interactive Cat Teaser & Bell Set',
    category: 'Pet Toys',
    animal: 'Cat',
    price: 299.0,
    originalPrice: 399.0,
    size: '2-Piece Set',
    image: '/assets/product_toy_wand.svg',
    description:
      'Natural feather wand with flexible spring cord plus jingle play ball to encourage daily exercise and healthy hunting instincts for indoor cats.',
    sellerName: 'Cozy Pets PH',
    sellerAvatar: '/assets/avatar_cozypets.svg',
    sellerAddress: 'Mandaluyong City',
    sellerRating: 4.9,
    isFavorite: false
  }
]

export const initialServices: ServiceItem[] = [
  {
    id: 'serv_vetsaver',
    name: 'PawMobile Grooming PH',
    category: 'Grooming',
    serviceType: 'Mobile Pet Grooming & Spa on Wheels',
    price: 650.0,
    contactPhone: '0916-249-0099',
    contactEmail: 'hello@pawmobile.ph',
    image: '/assets/service_grooming.jpg',
    avatar: '/assets/avatar_vetsaver.svg',
    description:
      'Stress-free mobile pet grooming right at your doorstep! Includes warm bath, hypoallergenic blow-dry, nail trim, ear cleaning, and coat styling inside our sanitized van.',
    address: 'Metro Manila & Rizal Home Service',
    rating: 4.9,
    reviews: [
      {
        id: 'rev_s1',
        authorName: 'Marco Santos',
        authorAvatar: '/assets/avatar_user.svg',
        rating: 5,
        comment: 'Punctual van and gentle groomers—our pets came out super clean without kennel stress.',
        date: 'March 11, 2025'
      }
    ],
    mapX: 55,
    mapY: 32
  },
  {
    id: 'serv_paws',
    name: 'Metro Manila Pet Clinic',
    category: 'Veterinarian',
    serviceType: 'Veterinarian, Vaccination & Kapon Care',
    price: 500.0,
    contactPhone: '02-8475-1688',
    contactEmail: 'care@metropetclinic.ph',
    image: '/assets/service_vet.jpg',
    avatar: '/assets/avatar_pawsclinic.svg',
    description:
      'Licensed Philippine veterinarians offering affordable spay/neuter (kapon), anti-rabies & 5-in-1 vaccinations, wellness checkups, and lab diagnostics.',
    address: 'Aurora Blvd., Katipunan Valley, Quezon City',
    rating: 4.9,
    reviews: [
      {
        id: 'rev_s2',
        authorName: 'Carlo Mendoza',
        authorAvatar: '/assets/avatar_carlo.svg',
        rating: 5,
        comment: 'Caring vets who explain everything clearly and keep vaccination fees accessible.',
        date: 'March 6, 2025'
      }
    ],
    mapX: 70,
    mapY: 22
  },
  {
    id: 'serv_trainer',
    name: 'Bark & Learn Academy',
    category: 'Trainers',
    serviceType: 'Certified Positive Pet Training',
    price: 850.0,
    contactPhone: '0917-123-9876',
    contactEmail: 'training@barkandlearn.ph',
    image: '/assets/service_trainer.jpg',
    avatar: '/assets/avatar_barklearn.svg',
    description:
      'Force-free positive reinforcement training for puppies and adult dogs—basic obedience, leash manners, socialization, and agility confidence.',
    address: 'BGC, Taguig & Metro Manila Home Visits',
    rating: 4.8,
    mapX: 80,
    mapY: 75
  }
]

export const initialThreads: ChatThread[] = [
  {
    id: 'thread_carlo',
    participantName: 'Carlo Mendoza',
    participantAvatar: '/assets/avatar_carlo.svg',
    subtitle: 'Kot • Tabby Cat',
    petId: 'pet_kot',
    unreadCount: 1
  },
  {
    id: 'thread_vetsaver',
    participantName: 'PawMobile Grooming PH',
    participantAvatar: '/assets/avatar_vetsaver.svg',
    subtitle: 'Mobile Pet Grooming',
    unreadCount: 0
  },
  {
    id: 'thread_paws',
    participantName: 'Metro Manila Pet Clinic',
    participantAvatar: '/assets/avatar_pawsclinic.svg',
    subtitle: 'Veterinarian & Kapon',
    unreadCount: 0
  }
]

export const initialMessages: ChatMessage[] = [
  {
    id: 'msg_1',
    threadId: 'thread_carlo',
    senderId: 'usr_marco',
    senderName: 'Marco Santos',
    text: 'Hi Carlo! Is Kot still available for adoption?',
    time: '2:07 PM',
    date: 'March 14, 2025',
    isMe: true
  },
  {
    id: 'msg_2',
    threadId: 'thread_carlo',
    senderId: 'usr_carlo',
    senderName: 'Carlo Mendoza',
    text: 'Yes! Kot is still available for adoption, if you’re interested, send me an application.',
    time: '2:07 PM',
    date: 'March 14, 2025',
    isMe: false
  },
  {
    id: 'msg_3',
    threadId: 'thread_carlo',
    senderId: 'usr_carlo',
    senderName: 'Carlo Mendoza',
    text: 'Im available for you to pickup Kot today!',
    time: '11:00 AM',
    date: 'March 14, 2025',
    isMe: false
  },
  {
    id: 'msg_4',
    threadId: 'thread_vetsaver',
    senderId: 'serv_vetsaver',
    senderName: 'PawMobile Grooming PH',
    text: 'Hello Marco! Our mobile grooming van has openings in Quezon City and Sampaloc this week.',
    time: 'Yesterday',
    date: 'March 15, 2025',
    isMe: false
  },
  {
    id: 'msg_5',
    threadId: 'thread_paws',
    senderId: 'serv_paws',
    senderName: 'Metro Manila Pet Clinic',
    text: 'Thank you for reaching out! Walk-in vaccinations and scheduled kapon slots are open.',
    time: 'Mar 12',
    date: 'March 12, 2025',
    isMe: false
  }
]

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif_1',
    type: 'transaction',
    title: 'Purchase Order Successful',
    description:
      'Purchase Order : Bayanihan Paws Milk & Calcium Puppy Food, AloePet PH Wash Payment successful.',
    amount: '₱ 3,100.00',
    timeAgo: '8 minutes ago',
    read: false
  },
  {
    id: 'notif_2',
    type: 'adoption',
    title: 'Adoption Appointment Accepted',
    description:
      'Scheduled appointment for [March 19, 2025] with pet owner accepted by Carlo Mendoza.',
    timeAgo: '16 March 2025',
    read: false
  },
  {
    id: 'notif_3',
    type: 'transaction',
    title: 'Package Out For Delivery',
    description: 'Your order with Pet Express is out for delivery with our courier.',
    timeAgo: 'Yesterday',
    read: true
  }
]

export const initialAdoptions: AdoptionSchedule[] = [
  {
    id: 'sched_1',
    kind: 'adoption',
    petId: 'pet_kot',
    title: 'Kot',
    subtitle: 'Tabby Cat • Adoption Pickup',
    image: '/assets/pet_kot.jpg',
    providerName: 'Carlo Mendoza',
    providerPhone: '0917-555-0188',
    address: '24 Sampalok st. Manila (0.5 km)',
    customerName: 'Marco Santos',
    customerPhone: '+639175550142',
    scheduledDate: 'March 19, 2025',
    scheduledTime: '5:00 PM',
    message: 'I would like to pick up Kot at 5:00PM',
    status: 'Accepted'
  }
]

export const initialTransactions: TransactionRecord[] = [
  {
    id: 'txn_1001',
    type: 'Product Order',
    title: 'Pet Express Order #PH-4821',
    itemsSummary: 'Bayanihan Paws Puppy Food (1x), AloePet PH Wash (1x)',
    totalAmount: 3100.0,
    deliveryType: 'Ship',
    paymentMethod: 'Cash On Delivery',
    status: 'Completed',
    date: 'March 16, 2025'
  },
  {
    id: 'txn_1002',
    type: 'Adoption',
    title: 'Adoption Application: Kot',
    itemsSummary: 'Tabby Cat • Pickup scheduled with Carlo Mendoza',
    totalAmount: 0,
    deliveryType: 'Pick up',
    paymentMethod: 'Free Adoption',
    status: 'Scheduled',
    date: 'March 19, 2025'
  }
]

export const initialBlogs: BlogPost[] = [
  {
    id: 'blog_1',
    tag: 'ADOPTION GUIDE',
    title: 'First 7 Days With Your Aspin or Puspin',
    summary: 'How to help rescued Philippine native dogs and cats settle comfortably at home.',
    readTime: '4 min read',
    author: 'Dr. Bea Villanueva, DVM',
    date: 'March 15, 2025',
    image: '/assets/blog_aspin.svg',
    content: [
      'Bringing home a newly adopted Aspin or Puspin is exciting, but the first week is all about patience and predictability. Set up a quiet corner with fresh water, a cozy mat, and a litter box or pee pad away from heavy foot traffic.',
      'Follow the 3-3-3 rule: 3 days to decompress from travel, 3 weeks to learn your household feeding and walk routines, and 3 months to feel completely secure.',
      'Before introducing resident pets, schedule a wellness checkup through Metro Manila Pet Clinic or any licensed vet in the PH PETS directory to verify deworming and vaccines.'
    ]
  },
  {
    id: 'blog_2',
    tag: 'NUTRITION & VET',
    title: 'PH Vaccine & Meal Checklist for Puppies',
    summary: 'Essential 5-in-1 shots, anti-rabies timeline, and balanced daily portions.',
    readTime: '5 min read',
    author: 'PH PETS Care Team',
    date: 'March 11, 2025',
    image: '/assets/blog_nutrition.svg',
    content: [
      'Puppies in the Philippines typically start deworming at 2–4 weeks old, followed by their 5-in-1 (DHPPi+L) vaccine series at 6, 9, and 12 weeks, and anti-rabies vaccination around 12–16 weeks.',
      'Keep meals consistent: 3 smaller portions daily for puppies under 6 months, transitioning to 2 balanced meals per day with clean drinking water always available.',
      'Avoid toxic human table scraps such as onions, garlic, chocolate, grapes, and cooked chicken bones.'
    ]
  },
  {
    id: 'blog_3',
    tag: 'TROPICAL SAFETY',
    title: 'Beating the Philippine Summer Heat Safely',
    summary: 'Spot early signs of heat exhaustion and protect paws on hot Metro Manila pavements.',
    readTime: '3 min read',
    author: 'Bark & Learn Academy',
    date: 'March 5, 2025',
    image: '/assets/blog_heat.svg',
    content: [
      'Between March and May, midday asphalt in Metro Manila can easily exceed 50°C. Always test the pavement with the back of your hand for 5 seconds before walking your dog.',
      'Schedule walks early before 8:00 AM or after 5:30 PM, carry cool water on every trip, and provide shaded ventilation for double-coated breeds like Huskies and Persians.',
      'If you notice heavy panting, bright red gums, or sudden lethargy, move your pet into shade immediately, offer small sips of cool water, and contact a veterinarian.'
    ]
  }
]
