import { ptcsProject } from "./ptcs";

export const projects = [
  {
    id: 4,

    slug: "esplit",

    featured: true,

    title: "ESplit",

    category: "React Native Expense Sharing Mobile Application",

    role: "React Native Full Stack Developer",

    status: "Working app",

    year: "2026",

    shortDescription:
      "ESplit is an offline-first expense-sharing app for friends, trips and households. It tracks who paid what, works out who owes whom, and suggests who should pay whom to settle up. It supports 30 languages and many currencies.",

    coverImage: "/projects/esplit/cover.jpg",

    images: [
      {
        name: "Welcome Screen",
        src: "/projects/esplit/welcome.png",
        alt: "ESplit welcome screen",
      },
      {
        name: "Sign In",
        src: "/projects/esplit/sign-in.png",
        alt: "ESplit sign in screen",
      },
      {
        name: "Create Account",
        src: "/projects/esplit/create-account.png",
        alt: "ESplit create account screen with live password checks",
      },
      {
        name: "Reset Password",
        src: "/projects/esplit/reset-password.png",
        alt: "ESplit password reset screen using a 6-digit code",
      },
      {
        name: "Sign In (Dark Mode)",
        src: "/projects/esplit/sign-in-dark.png",
        alt: "ESplit sign in screen in dark mode",
      },
      {
        name: "Home",
        src: "/projects/esplit/home.png",
        alt: "ESplit home screen with overall balance, quick actions and groups",
      },
      {
        name: "Groups",
        src: "/projects/esplit/groups.png",
        alt: "ESplit groups list showing your position in each group",
      },
      {
        name: "Group Detail",
        src: "/projects/esplit/group-detail.png",
        alt: "ESplit group page with your position and member balance rails",
      },
      {
        name: "Settle Up",
        src: "/projects/esplit/settle-up.png",
        alt: "ESplit settle up screen with a suggested payment and the balances after it",
      },
      {
        name: "Add Expense",
        src: "/projects/esplit/add-expense.png",
        alt: "ESplit add expense screen",
      },
      {
        name: "Insights",
        src: "/projects/esplit/insights.png",
        alt: "ESplit insights showing who owes you and monthly spending",
      },
      {
        name: "Insights Breakdown",
        src: "/projects/esplit/insights-breakdown.png",
        alt: "ESplit insights with biggest expenses and breakdowns by category and by group",
      },
      {
        name: "Notifications",
        src: "/projects/esplit/notifications.png",
        alt: "ESplit notification center",
      },
      {
        name: "Home (Dark Mode)",
        src: "/projects/esplit/home-dark.png",
        alt: "ESplit home screen in dark mode",
      },
      {
        name: "Group (Dark Mode)",
        src: "/projects/esplit/group-dark.png",
        alt: "ESplit group page in dark mode",
      },
      {
        name: "Insights (Dark Mode)",
        src: "/projects/esplit/insights-dark.png",
        alt: "ESplit insights in dark mode",
      },
      {
        name: "30 Languages",
        src: "/projects/esplit/languages.png",
        alt: "ESplit language picker with 30 languages",
      },
      {
        name: "Urdu (Right-to-Left)",
        src: "/projects/esplit/home-urdu-rtl.png",
        alt: "ESplit home screen with a full right-to-left interface in Urdu",
      },
    ],

    overview:
      "ESplit solves the \"who owes whom\" problem for shared spending. People create a group (a trip, a flat, a dinner club), invite friends with a link or code, and log expenses as they happen. ESplit keeps a running balance for every member and, at settle-up time, suggests a short list of payments that clears all debts.",

    problem:
      "Shared costs on trips, in flats and among friends are easy to lose track of: who paid what, who owes whom, and how to settle up without a long chain of payments. An app that handles money also has to be exact to the last unit and has to keep working when the connection drops.",

    solution:
      "I built ESplit end to end as a solo developer. Every amount is stored as an integer in the currency's smallest unit, so balances never drift through floating-point rounding and splits always add up exactly to the total. Changes are saved to a local SQLite database and an outbox first, then sync when the connection returns, with idempotency keys to stop duplicates and versioned edits to stop two people silently overwriting each other. On the backend, every change goes through a Postgres function that checks membership and role, with Row Level Security as a second layer and an audit log of every action. A database trigger calls a Supabase Edge Function that sends push notifications through Firebase Cloud Messaging.",

    features: [
      "Groups with Photo and Description",
      "Invite by Link, Code or WhatsApp",
      "Archive and Unarchive Groups",
      "Expenses with Category, Payer and Receipt Photos",
      "Equal and Exact-Amount Splits",
      "Live Balance Rails for Every Member",
      "Overall Balance on Home",
      "Settle-Up Payment Suggestions",
      "Cash and Bank Payment Recording",
      "Balance Preview After a Payment",
      "Multi-Currency Groups",
      "Estimated Value in Your Own Currency",
      "Safe Currency Change with Amount Rescaling",
      "Insights with 3, 6 and 12 Month Charts",
      "One-Tap Payment Reminders",
      "Biggest Expenses, Category and Group Breakdowns",
      "Push Notifications for Expenses and Payments",
      "In-App Notification Center",
      "30 Languages",
      "Right-to-Left Layouts for Urdu, Arabic and Persian",
      "Light and Dark Themes",
      "Email Sign-Up with Verification Codes",
      "Password Reset",
      "Google Sign-In",
      "Profile, Default Currency and Notification Preferences",
      "Sync Status and Activity History",
      "In-App Privacy Policy and Terms",
    ],

    techStack: [
      "React Native",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "React 19",
      "React Navigation",
      "Reanimated",
      "react-native-svg",
      "SQLite (op-sqlite)",
      "Firebase Cloud Messaging",
      "Edge Functions (Deno)",
      "Kotlin Native Module",
      "Jest",
    ],

    details: [
      {
        label: "My Role",
        value: "Solo full stack developer: product design, app, backend, database and release",
      },
      {
        label: "Platform",
        value: "Android & iOS",
      },
      {
        label: "Frontend",
        value: "React Native 0.88 (New Architecture, Hermes)",
      },
      {
        label: "Language",
        value: "TypeScript",
      },
      {
        label: "Navigation",
        value: "React Navigation 7",
      },
      {
        label: "Animation",
        value: "Reanimated 4",
      },
      {
        label: "Local Storage",
        value: "SQLite (op-sqlite) with outbox sync",
      },
      {
        label: "Backend Service",
        value: "Supabase",
      },
      {
        label: "Database",
        value: "PostgreSQL with Row Level Security",
      },
      {
        label: "Push Notifications",
        value: "Firebase Cloud Messaging",
      },
      {
        label: "Testing",
        value: "Jest and SQL database tests",
      },
      {
        label: "Languages",
        value: "30, including right-to-left",
      },
      {
        label: "Project Type",
        value: "Expense Sharing Mobile Application",
      },
      {
        label: "Year",
        value: "2026",
      },
    ],

    learnings: [
      "Handling money exactly with integer minor units and per-currency decimal places",
      "Spreading leftover units in a fixed order so shares always add up to the total",
      "Designing an offline-first app with local SQLite, an outbox and idempotency keys",
      "Rejecting stale edits with versioned updates",
      "Putting security in the database with Postgres functions, Row Level Security and an audit log",
      "Building a deterministic settle-up that needs at most one payment fewer than the number of people",
      "Switching a whole app between left-to-right and right-to-left with a Kotlin native module",
      "Sending push notifications from a database trigger through an Edge Function and FCM",
      "Supporting 30 languages and many currencies",
      "Building a light and dark design system with Reanimated motion, haptics and skeleton loading",
      "Testing app logic with Jest and the database with SQL tests",
    ],

    links: {
      github: "https://github.com/DevSaifullah0/ESplit",
      apk: "https://github.com/DevSaifullah0/ESplit/releases/download/ESplit_v1.0.0/app-release.apk",
    },
  },
  ptcsProject,
  {
    id: 1,

    slug: "excloth",

    featured: true,

    title: "ExCloth",

    category: "React Native E-Commerce Mobile Application",

    role: "React Native Full Stack Developer",

    status: "Completed",

    year: "2026",

    shortDescription:
      "A modern fashion e-commerce mobile application that I built end to end: the React Native app with responsive UI, navigation and complete customer shopping flows, backed by Supabase and PostgreSQL for authentication, products, inventory and orders.",

    coverImage: "/projects/excloth/cover.png",

    images: [
  {
    name: "Home Screen",
    src: "/projects/excloth/home.png",
    alt: "ExCloth Home Screen",
  },
  {
    name: "Product Details",
    src: "/projects/excloth/product-details.png",
    alt: "ExCloth Product Details Screen",
  },
  {
    name: "Wishlist",
    src: "/projects/excloth/wishlist.png",
    alt: "ExCloth Wishlist Screen",
  },
  {
    name: "Shopping Cart",
    src: "/projects/excloth/cart.png",
    alt: "ExCloth Shopping Cart Screen",
  },
  {
    name: "Checkout",
    src: "/projects/excloth/checkout.png",
    alt: "ExCloth Checkout Screen",
  },
  {
    name: "Payment",
    src: "/projects/excloth/payment.png",
    alt: "ExCloth Payment Screen",
  },
  {
    name: "Orders",
    src: "/projects/excloth/orders.png",
    alt: "ExCloth Orders Screen",
  },
  {
    name: "Profile",
    src: "/projects/excloth/profile.png",
    alt: "ExCloth Profile Screen",
  },
  {
    name: "Splash Screen",
    src: "/projects/excloth/splash.png",
    alt: "ExCloth Splash Screen",
  },
  {
    name: "Admin Panel",
    src: "/projects/excloth/admin.png",
    alt: "ExCloth Admin Panel",
  },
  {
    name: "Users Management",
    src: "/projects/excloth/usersmanagement.png",
    alt: "ExCloth Users Management",
  },
  {
    name: "Products Management",
    src: "/projects/excloth/products.png",
    alt: "ExCloth Products Management",
  },
  {
    name: "Admin Managements",
    src: "/projects/excloth/management.png",
    alt: "ExCloth Admin Management",
  },
  {
    name: "Admin Broadcasting",
    src: "/projects/excloth/broadcasting.png",
    alt: "ExCloth Admin Broadcasting",
  },
  {
    name: "Orders Management",
    src: "/projects/excloth/ordermanagement.png",
    alt: "ExCloth Orders Management",
  },
  {
    name: "Coupon Management",
    src: "/projects/excloth/coupon.png",
    alt: "ExCloth Coupon Management",
  },
  
],
    overview:
      "ExCloth is a modern fashion e-commerce mobile application built end to end with React Native CLI, Supabase and PostgreSQL. I worked on both sides: the mobile app, with responsive interfaces, navigation flows, reusable components, product interactions, authentication screens and checkout experiences, and the backend services and database behind it.",

    problem:
      "A complete e-commerce experience requires the app and the backend to work together smoothly. Authentication, product browsing, variants, wishlist, cart state, shipping addresses, checkout, payments and order management all need clear navigation, consistent UI, and reliable, well-structured data on the server.",

    solution:
      "I built ExCloth using React Native CLI and JavaScript on the mobile side, creating reusable interfaces and connected user flows across the application. React Navigation handles screen navigation and NativeWind is used for styling. On the backend, Supabase and PostgreSQL provide authentication and the database layer for products, inventory and orders, and the app connects to them through Axios and Supabase integrations.",

    features: [
      "User Authentication",
      "Password Recovery & OTP Flow",
      "Product Categories",
      "Product Search",
      "Size & Color Variants",
      "SKU Management",
      "Stock Validation",
      "Wishlist",
      "Shopping Cart",
      "Quantity Management",
      "Shipping Address Management",
      "Checkout Flow",
      "Cash on Delivery",
      "Card Payment Demo Flow",
      "Easypaisa Demo Flow",
      "JazzCash Demo Flow",
      "Bank Transfer Demo Flow",
      "Order Creation",
      "Order History",
      "Order Details",
      "Notifications",
      "Profile Management",
    ],

    techStack: [
      "React Native CLI",
      "JavaScript",
      "NativeWind",
      "React Navigation",
      "AsyncStorage",
      "Axios",
      "REST APIs",
      "Supabase",
      "PostgreSQL",
    ],

    details: [
      {
        label: "My Role",
        value: "React Native Full Stack Developer",
      },

      {
        label: "Platform",
        value: "Android & iOS",
      },

      {
        label: "Frontend",
        value: "React Native CLI",
      },

      {
        label: "Language",
        value: "JavaScript",
      },

      {
        label: "Styling",
        value: "NativeWind",
      },

      {
        label: "Navigation",
        value: "React Navigation",
      },

      {
        label: "API Integration",
        value: "Axios & REST APIs",
      },

      {
        label: "Backend Service",
        value: "Supabase",
      },

      {
        label: "Database",
        value: "PostgreSQL",
      },

      {
        label: "Project Type",
        value: "E-Commerce Mobile Application",
      },

      {
        label: "Year",
        value: "2026",
      },
    ],

    learnings: [
      "Building reusable React Native components",
      "Structuring scalable full stack mobile projects",
      "Creating responsive mobile interfaces",
      "Designing complex navigation flows",
      "Managing application state and local storage",
      "Integrating REST APIs with mobile interfaces",
      "Building authentication and password recovery flows",
      "Handling product size, color and stock variants",
      "Designing cart and checkout experiences",
      "Integrating Supabase services with React Native",
      "Building order and payment user flows",
      "Debugging Android and iOS issues",
      "Structuring Supabase and PostgreSQL data for products, inventory and orders",
    ],

    links: {
      github: "https://github.com/DevSaifullah0/ExCloth.git",
      demo: "https://youtu.be/-5z-Xm2sKC4?si=joqo-7bpIOOGHJUJ",
      apk: "https://github.com/DevSaifullah0/ExCloth/releases/download/v1.0.0/ExCloth.apk",
    },
  },

  {
  id: 2,

  slug: "villa",

  featured: true,

  title: "Villa",

  category: "React Native Real Estate Mobile Application",

  role: "React Native Full Stack Developer",

  status: "Completed",

  year: "2026",

  shortDescription:
    "A modern real estate mobile application built with React Native, Expo and Supabase where buyers can discover, search, filter and save properties, while brokers can publish and manage their property listings.",

  coverImage: "/projects/villa/cover.png",

  images: [
    {
      name: "Splash Screen",
      src: "/projects/villa/splash.png",
      alt: "Villa Splash Screen",
    },
    {
      name: "Login Screen",
      src: "/projects/villa/login.png",
      alt: "Villa Login Screen",
    },
    {
      name: "Register Screen",
      src: "/projects/villa/register.png",
      alt: "Villa Register Screen",
    },
    {
      name: "Forgot Password",
      src: "/projects/villa/forgot.png",
      alt: "Villa Forgot Password Screen",
    },
    {
      name: "Home Screen",
      src: "/projects/villa/home.png",
      alt: "Villa Home Screen",
    },
    {
      name: "Search Screen",
      src: "/projects/villa/search.png",
      alt: "Villa Screen Screen",
    },
    {
      name: "Add Filters",
      src: "/projects/villa/filters.png",
      alt: "Villa Filters Screen",
    },
    {
      name: "Add Property",
      src: "/projects/villa/property.png",
      alt: "Villa Add Property Screen",
    },
    {
      name: "Saved Property",
      src: "/projects/villa/save.png",
      alt: "Villa Saved Property Screen",
    },
    {
      name: "My Properties",
      src: "/projects/villa/post.png",
      alt: "Villa Broker Property Management Screen",
    },
    {
      name: "Profile",
      src: "/projects/villa/profile.png",
      alt: "Villa Profile Screen",
    },
    {
      name: "Help and Support",
      src: "/projects/villa/helpandsupport.png",
      alt: "Villa Help and Support",
    },
    {
      name: "Settings Screen",
      src: "/projects/villa/settings.png",
      alt: "Villa Settings Screen",
    },
  ],

  overview:
    "Villa is a role-based real estate mobile application developed with React Native, Expo and TypeScript. The application provides separate experiences for property buyers and brokers. Buyers can discover properties, search and filter listings, view detailed property information and save favorites, while brokers can publish, edit and manage their own property listings. The app was built end to end, with the mobile app on React Native and Expo and the data layer on Supabase and PostgreSQL.",

  problem:
    "Property discovery applications require multiple user experiences to work together smoothly. Buyers need a simple way to browse, search, filter and save properties, while property brokers need tools to publish and manage listings. Authentication, role-based navigation, property images, listing management and backend data must remain organized and easy to use across the application.",

  solution:
    "I developed Villa using React Native with Expo and TypeScript, creating reusable mobile interfaces and role-based navigation flows for buyers and brokers. Expo Router handles application navigation, Clerk provides authentication, Supabase manages property and application data, Zustand handles client-side state such as filters, and NativeWind provides responsive and reusable styling throughout the application. On the backend side, I used Supabase and PostgreSQL to store and serve property and application data for both buyers and brokers.",

  features: [
    "User Authentication",
    "Buyer & Broker Roles",
    "Role-Based Navigation",
    "Email & Password Authentication",
    "Google Sign-In",
    "Forgot Password",
    "Password Reset",
    "Email Verification",
    "Property Listings",
    "Featured Properties",
    "Property Search",
    "Property Filters",
    "Property Details",
    "Property Image Gallery",
    "Favorite Properties",
    "Location-Based Property Information",
    "Broker Contact Information",
    "WhatsApp Contact Flow",
    "Add Property",
    "Multiple Property Image Upload",
    "Edit Property",
    "Delete Property",
    "Mark Property as Sold",
    "Broker Property Management",
    "My Properties",
    "Profile Management",
  ],

  techStack: [
    "React Native",
    "Expo",
    "TypeScript",
    "Expo Router",
    "NativeWind",
    "Zustand",
    "Clerk",
    "Supabase",
    "PostgreSQL",
  ],

  details: [
    {
      label: "My Role",
      value: "React Native Full Stack Developer",
    },

    {
      label: "Platform",
      value: "Android & iOS",
    },

    {
      label: "Frontend",
      value: "React Native & Expo",
    },

    {
      label: "Language",
      value: "TypeScript",
    },

    {
      label: "Styling",
      value: "NativeWind",
    },

    {
      label: "Navigation",
      value: "Expo Router",
    },

    {
      label: "State Management",
      value: "Zustand",
    },

    {
      label: "Authentication",
      value: "Clerk",
    },

    {
      label: "Backend Service",
      value: "Supabase",
    },

    {
      label: "Database",
      value: "PostgreSQL",
    },

    {
      label: "Project Type",
      value: "Real Estate Mobile Application",
    },

    {
      label: "Year",
      value: "2026",
    },
  ],

  learnings: [
    "Building reusable React Native components with TypeScript",
    "Developing mobile applications using Expo",
    "Creating scalable file-based navigation with Expo Router",
    "Implementing role-based application experiences",
    "Integrating Clerk authentication with React Native",
    "Implementing Google authentication flows",
    "Connecting React Native applications with Supabase",
    "Managing PostgreSQL-backed application data",
    "Managing application state with Zustand",
    "Building property search and filtering experiences",
    "Creating dynamic property detail screens",
    "Implementing favorites and saved property flows",
    "Building multiple image upload experiences",
    "Designing broker property management interfaces",
    "Creating edit, delete and sold property workflows",
    "Developing responsive interfaces with NativeWind",
    "Debugging Expo and React Native application issues",
  ],

  links: {
    github: "https://github.com/DevSaifullah0/Villa-Property-App-.git",
    demo: "https://youtu.be/DoGrTBddA5A?si=Gsn2X-sDlbnICqWo",
    apk: "https://expo.dev/accounts/saifishaikhs-team/projects/villa/builds/6f7e06ee-1d0e-4e7f-9a9b-814f7b3cd673",
  },
},
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}
