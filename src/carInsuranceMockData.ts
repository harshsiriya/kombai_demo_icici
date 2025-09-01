// Mock data for the car insurance landing page

export const mockRootProps = {
  // Header navigation data
  contactNumber: "1800 2666" as const,
  navigationItems: [
    { label: "Car Insurance", active: true },
    { label: "Two Wheeler Insurance", active: false },
    { label: "Health Insurance", active: false },
    { label: "Travel Insurance", active: false },
    { label: "Other Insurance", active: false },
    { label: "Claims", active: false }
  ],
  
  // Hero section data
  heroData: {
    title: "Car insurance",
    pricing: "₹2,094/yr",
    disclaimer: "This amount refers to the TP rates only",
    benefits: [
      { text: "Doorstep Cashless Repairs", isNew: true },
      { text: "₹15 lakh Personal Accident Cover", isNew: false },
      { text: "Drive less? Pay less with PAYD add-on", isNew: false }
    ]
  },
  
  // Customer benefits data
  customerBenefits: [
    {
      title: "6100+ cashless garages",
      subtitle: "for a hassle-free service",
      iconType: "location" as const
    },
    {
      title: "Instant motor claims",
      subtitle: "through our IL Take Care app",
      iconType: "instant" as const
    },
    {
      title: "Reliable customer support",
      subtitle: "Call centre • Mail • 265 branches",
      iconType: "support" as const
    }
  ],
  
  // Insurance comparison data
  comparisonData: {
    comprehensive: [
      "Covers damages to your own car and third-party liabilities",
      "Provides complete protection for your car",
      "May include add-ons like zero depreciation, roadside assistance, etc.",
      "Higher premium as compared to third-party insurance",
      "Can be purchased online or offline"
    ],
    thirdParty: [
      "Covers third-party liabilities only",
      "Only covers legal liabilities",
      "Only includes mandatory third-party coverage as per law",
      "Lower premium as compared to comprehensive insurance",
      "Mandatorily needs to be purchased before registering a car"
    ]
  },
  
  // How to choose policy steps
  howToChooseSteps: [
    {
      number: "1",
      title: "What kind of coverage you need:",
      description: "Choose from options like liability, collision, comprehensive, or personal injury protection."
    },
    {
      number: "2", 
      title: "How much your car is worth:",
      description: "Make sure the cost of your insurance policy matches your vehicle's value."
    },
    {
      number: "3",
      title: "How you drive:",
      description: "Your driving habits, such as how often you drive and what type of driving you do, can affect the cost of the insurance if you opt for pay-as-you-drive or pay-how-you-drive policies."
    },
    {
      number: "4",
      title: "How much you're willing to pay out of pocket:",
      description: "Think about your budget and how much risk you're comfortable with. In case of an accident, if you're not comfortable spending money from your own pocket for your car repairs, opt for the Own Damage cover instead of a Third-party policy."
    },
    {
      number: "5",
      title: "Where you live:",
      description: "Car insurance online costs can differ based on traffic and crime in your area."
    },
    {
      number: "6",
      title: "Discounts:",
      description: "Look for discounts you might be eligible for, such as discounts for having multiple policies, being a safe driver, or driving less."
    }
  ],
  
  // Inclusions data
  inclusionsData: [
    "Coverage for natural disasters like earthquakes, floods, fires and storms",
    "Cashless repairs in 5100+ network garages", 
    "Coverage for theft, accidents and terrorist activities",
    "No claim bonus up to 50%",
    "₹15 lakh Personal Accident Cover",
    "9 add ons to choose from",
    "Third-party legal liabilities cover",
    "Instant claim settlement via InstaSpect"
  ],
  
  // Buying tips data
  buyingTips: [
    {
      title: "Policy coverage",
      description: "Check the policy inclusions and exclusions thoroughly to know what's covered and what's not. Choose the right type of policy & coverage to ensure that you are well protected at the time of claim.",
      icon: "📋"
    },
    {
      title: "Add-ons", 
      description: "Add-ons come with great benefits at a nominal extra charge and each one of them serves a specific purpose. Evaluate them closely and pick the ones you need to cover your car against accidental damages reasonably.",
      icon: "➕"
    },
    {
      title: "Service benefits",
      description: "Availability of cashless garages, easy claims process and reliable customer support are a must.",
      icon: "🎧"
    },
    {
      title: "Right Insured Declared Value (IDV)",
      description: "While you can save on premium by choosing a lower IDV, it will serve you good at the time of claim if you get an IDV close to your car's market value while buying the policy.",
      icon: "₹"
    }
  ],
  
  // Premium calculation factors
  premiumFactors: [
    "IDV – IDV is the maximum amount you can claim under your policy. The higher your car's market value, the higher your IDV and premium will be.",
    "Make and model - Higher-end models are insured at a higher price, simply because the cost of repairs/replacement for such vehicle is higher.",
    "Fuel type - Repairing petrol-fuelled cars is cheaper than those that run on diesel and CNG. As a result, they are also less expensive to insure.",
    "Year of manufacture – Certain new cars may be costly to cover since their spare parts may not be available yet.",
    "Location - Since urban areas have denser traffic, there's a greater probability of accidental damages. Thus, your premium may vary depending on your location.",
    "Claim history – If you have made no car insurance claims in the past year, you stand to gain a No Claim Bonus on your premium.",
    "Add-ons – A small additional cost will be included in your premium for the add-ons you pick."
  ],
  
  // Premium calculation table data
  premiumTable: [
    { capacity: "Not exceeding 1000 cc", premium: "₹2,094" },
    { capacity: "Exceeding 1000 cc but not exceeding 1500 cc", premium: "₹3,416" },
    { capacity: "Exceeding 1500 cc", premium: "₹7,897" }
  ],
  
  // FAQ data
  faqCategories: ["General", "Cover", "Premium", "Claims", "Policy"],
  faqData: [
    {
      question: "Why do I need to insure my car?",
      answer: "In India, third-party car insurance is compulsory for all car owners. Moreover, own-damage car insurance covers you in case of accidents, theft and fire. In case of any untoward incident, you don't have to pay out of pocket for repairs or replacement if you have a valid insurance policy.",
      category: "General" as const
    },
    {
      question: "What are the benefits of buying car insurance online?",
      answer: "When you buy car insurance online, you get an instant policy, as there is no documentation or paperwork involved. You also have the advantage of choosing from multiple payment options, e.g., credit card (Visa, Master, AMEX card), net banking, debit card etc.",
      category: "General" as const
    },
    {
      question: "What are the various types of vehicles that I can insure online?",
      answer: "You can insure a private car and two-wheeler online.",
      category: "General" as const
    },
    {
      question: "How quickly can I buy/ renew car insurance online?",
      answer: "It takes just a few minutes to buy or renew car insurance online. You just have to enter the vehicle details, contact info and insured details, and pick the covers you need. Once you make the payment, you receive an instant car insurance policy.",
      category: "General" as const
    },
    {
      question: "Are offline and online car insurance policies the same?",
      answer: "Yes, they are. In case of online car insurance, once you make payment, we send the policy documents to your email and your registered address.",
      category: "General" as const
    },
    {
      question: "Where can I check my car insurance policy details?",
      answer: "You can check all your car insurance details in your policy documents. You can also login to our website or IL Take Care app to check the below details: Policy number, Policy start and end date, Policy type (Comprehensive/OD only/TP only), Engine & chassis number.",
      category: "General" as const
    },
    {
      question: "What is an endorsement in car insurance?",
      answer: "An endorsement is written evidence of an agreed change in the policy. It is a document that incorporates changes in the policy terms.",
      category: "Policy" as const
    },
    {
      question: "Do I need a valid PUC to drive in India?",
      answer: "Yes, you need to hold a valid and effective PUC, and/or fitness certificate, to drive your vehicle and stay compliant with the law.",
      category: "Policy" as const
    },
    {
      question: "Do I need to have a valid insurance policy to get my new vehicle registered?",
      answer: "Yes, you need to have an active and valid insurance policy while registering your new vehicle. Even a valid third party (TP) policy will work for registering your vehicle at the RTO.",
      category: "Policy" as const
    }
  ],
  
  // Reviews data
  reviewsData: {
    rating: 4.6,
    totalReviews: 456,
    reviews: [
      {
        name: "Kumar Ambuj",
        rating: 4,
        review: "The interaction was good. The customer service associate gave me answers to all my queries. Her presence while making the decision to buy was helpful. I will definitely recommend ICICI Lombard to my friends and family for the way they treat customers."
      },
      {
        name: "Sanjay Achliya",
        rating: 3,
        review: "Very good experience. The agent gave me all the information clearly and didn't mind repeating certain points until I understood. I don't fully get technology, but she offered to take care of the whole process of buying the car insurance policy without any hassle. I am truly thankful."
      }
    ]
  },
  
  // Popular searches data
  popularSearches: [
    "Health Insurance", "Bike Insurance", "Travel Insurance", "Vehicle Insurance", 
    "Car Insurance Blogs", "Zero Depreciation Car Insurance",
    "Car Insurance Calculator", "Comprehensive Car Insurance", "Roadside Assistance", 
    "Engine Protect Car Insurance", "Third-Party Car Insurance",
    "Cashless Car Insurance", "Model based Car Insurance", "Car Insurance In Ahmedabad", 
    "Car Insurance In Jaipur", "Car Insurance Coverage",
    "Second Hand Car Insurance", "Car Insurance In Nashik", "Consumable Car Insurance", 
    "IDV In Car Insurance",
    "Car Insurance In Gurgaon", "No Claim Bonus In Car Insurance"
  ],
  
  // Car models data
  carModels: [
    { name: "Maruti Baleno Car Insurance", image: "/images/maruti-baleno.png" },
    { name: "Maruti Ertiga Car Insurance", image: "/images/maruti-ertiga.png" },
    { name: "Maruti Alto Car Insurance", image: "/images/maruti-alto.png" },
    { name: "Hyundai Creta Car Insurance", image: "/images/hyundai-creta.png" },
    { name: "Hyundai Eon Car Insurance", image: "/images/hyundai-eon.png" }
  ],
  
  // Product table data
  productData: [
    {
      product: "Private car package policy",
      code: "3001",
      uin: "IRDAN115RP0017V01200102"
    },
    {
      product: "Stand-alone own damage private car package policy",
      code: "3001/O",
      uin: "IRDAN115RP0001V01201920"
    },
    {
      product: "Private car liability policy",
      code: "3001/A",
      uin: "IRDAN115RP0012V01200102"
    }
  ],
  
  // Information sections data
  carInsuranceInfo: {
    title: "What is car insurance?",
    description: "A comprehensive car insurance policy, also known as motor package insurance, saves you money when your car is damaged in an accident or natural calamity. It also covers your vehicle against theft and burglary. At times, you may end up hurting others or damaging property in an accident. A car insurance policy covers such third-party liabilities as well. If you own a car in India, having third party car insurance is a must for you. That's why it's crucial to buy and renew your policy on time to stay on the right side of the law and be covered against car damages. At an affordable premium, our reliable car insurance policy protects you against all these risks so that you can drive worry-free. Apart from comprehensive car insurance, third-party only and own-damage only car insurance policies are also available. You can choose the policy type as per your needs."
  },
  
  // Comprehensive insurance info
  comprehensiveInsuranceInfo: {
    title: "Comprehensive car insurance policy",
    description1: "Comprehensive car insurance, also known as a private car package policy, is a type of auto insurance that provides complete coverage for your vehicle. It is an optional car insurance policy but is highly recommended for car owners who want the best protection for their four-wheelers.",
    description2: "Comprehensive car insurance covers damage caused by natural disasters, accidents, theft, fire, and other such incidents. It covers damages to both your vehicle and third-party vehicles and property. This car insurance policy also covers third-party liabilities, which will cover any legal costs or compensation you may be liable for in case of an accident caused due to your fault. In addition, some comprehensive policies also offer additional benefits such as roadside assistance, towing service and more. Even though comprehensive insurance policies tend to be more expensive than Third-Party Liability or Standalone Own Damage policies, but they offer broader coverage."
  },
  
  // Footer company info
  companyInfo: {
    name: "ICICI Lombard General Insurance Company Limited,",
    address: "ICICI Lombard House, 414, Veer Savarkar Marg, Near Siddhi Vinayak Temple, Prabhadevi, Mumbai - 400025.",
    contact: "Email: customersupport@icicilombard.com Fax no - 022 61961323",
    description: "ICICI Lombard General Insurance Ltd. is one of the largest private sector general insurance company in India offering insurance coverage for motor, health, travel, home, student travel and more. Policies can be purchased and renewed online as well. Immediate issuance of policy copy online.",
    disclaimer: "ICICI trade logo displayed above belongs to ICICI Bank and is used by ICICI Lombard GIC Ltd. under license and Lombard logo belongs to ICICI Lombard GIC Ltd assigned by Northbridge Financial Corporation solely for the territory of India. Insurance is the subject matter of the solicitation. The advertisement contains only an indication of cover offered. For more details on risk factors, terms, conditions and exclusions, please read the sales brochure carefully before concluding a sale. CIN: L67200MH2000PLC129408"
  }
};