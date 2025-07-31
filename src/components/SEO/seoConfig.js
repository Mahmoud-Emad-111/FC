// SEO Configuration for all pages
export const seoConfig = {
  home: {
    title: "DumBucks - Earn Money Online Fast & Easy",
    description: "Join DumBucks and start earning money online today! Complete surveys, play games, test apps and get paid instantly. Over $2M paid to users worldwide. Sign up free!",
    keywords: "earn money online, make money fast, paid surveys, cash rewards, online income, free money, get paid online, DumBucks",
    canonical: "/",
    ogImage: "/og-home.jpg"
  },
  
  login: {
    title: "Sign In to Your DumBucks Account",
    description: "Sign in to your DumBucks account to access exclusive earning opportunities. Complete offers, track your earnings, and cash out instantly.",
    keywords: "DumBucks login, sign in, account access, member login",
    canonical: "/signin",
    ogImage: "/og-login.jpg"
  },
  
  register: {
    title: "Join DumBucks - Start Earning Money Today",
    description: "Create your free DumBucks account and start earning money in minutes! Join thousands of users who have already earned over $2M. No fees, instant payouts.",
    keywords: "DumBucks signup, register account, join DumBucks, create account, start earning",
    canonical: "/signup",
    ogImage: "/og-register.jpg"
  },
  
  earn: {
    title: "Earn Money - Complete Offers & Get Paid",
    description: "Browse hundreds of earning opportunities on DumBucks. Play games, complete surveys, test apps, and earn cash rewards. New offers added daily!",
    keywords: "earn money, paid offers, surveys, games, app testing, cash rewards, online tasks",
    canonical: "/earn",
    ogImage: "/og-earn.jpg"
  },
  
  faq: {
    title: "Frequently Asked Questions - DumBucks Help",
    description: "Find answers to common questions about DumBucks. Learn how to earn money, cash out, troubleshoot issues, and maximize your earnings.",
    keywords: "DumBucks FAQ, help, support, questions, how to earn, cash out help",
    canonical: "/faq",
    ogImage: "/og-faq.jpg"
  },
  
  contest: {
    title: "DumBucks Contests - Win Extra Cash Prizes",
    description: "Participate in DumBucks contests and competitions to win extra cash prizes. Weekly challenges, leaderboards, and special events with big rewards!",
    keywords: "DumBucks contest, competitions, cash prizes, leaderboard, challenges, win money",
    canonical: "/contest",
    ogImage: "/og-contest.jpg"
  },
  
  profile: {
    title: "My Profile - DumBucks Dashboard",
    description: "Manage your DumBucks account, track earnings, view completed offers, and access your personal dashboard. Monitor your progress and cash out.",
    keywords: "DumBucks profile, dashboard, account management, earnings tracker",
    canonical: "/profile",
    ogImage: "/og-profile.jpg",
    noindex: true // Private page
  },
  
  cashout: {
    title: "Cash Out Your Earnings - DumBucks Withdrawals",
    description: "Cash out your DumBucks earnings instantly. Multiple payment methods available including PayPal, gift cards, and cryptocurrency. Minimum $1 withdrawal.",
    keywords: "cash out, withdraw money, PayPal, gift cards, instant payout, DumBucks withdrawal",
    canonical: "/cashout",
    ogImage: "/og-cashout.jpg"
  }
};

// Structured Data Templates
export const structuredDataTemplates = {
  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "DumBucks",
    "alternateName": "DumBucks - Earn Money Online",
    "url": "https://dumbucks.com",
    "description": "The #1 platform to earn money online. Complete offers, surveys, and tasks to get paid instantly.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://dumbucks.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "sameAs": [
      "https://facebook.com/dumbucks",
      "https://twitter.com/dumbucks",
      "https://instagram.com/dumbucks"
    ]
  },
  
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "DumBucks",
    "url": "https://dumbucks.com",
    "logo": "https://dumbucks.com/image.png",
    "description": "Leading platform for earning money online through surveys, offers, and tasks.",
    "foundingDate": "2023",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-555-DUMBUCKS",
      "contactType": "customer service",
      "availableLanguage": ["English"]
    },
    "sameAs": [
      "https://facebook.com/dumbucks",
      "https://twitter.com/dumbucks",
      "https://instagram.com/dumbucks"
    ]
  },
  
  breadcrumbList: (items) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `https://dumbucks.com${item.url}`
    }))
  }),
  
  faqPage: (faqs) => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  })
};
