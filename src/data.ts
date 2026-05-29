import { Service, Testimonial, PricingPlan } from "./types";

export const SERVICES: Service[] = [
  {
    id: "eng",
    title: "Digital Platform Engineering",
    category: "engineering",
    description: "Premium single-page web engines, React 19 apps, and custom full-stack solutions built to scale immediately.",
    fullDetails: "Our digital engineering department builds high-fidelity, high-speed software. We specialize in robust, accessible interfaces paired with real-time Express or serverless backends.",
    iconName: "Code2",
    priceEstimate: "Starting from $15,000",
    features: [
      "Custom React 19 / TypeScript",
      "Tailwind responsive layout design",
      "Express REST API integration",
      "SEO speed & accessibility compliance"
    ]
  },
  {
    id: "cloud",
    title: "Enterprise Cloud & Infosec",
    category: "cloud",
    description: "Automated multi-region AWS/GCP architecture designs, Terraform workflows, and security orchestration.",
    fullDetails: "Ensure absolute resilience and scale. We construct secure pipeline deployments with CI/CD tools, automate container infrastructure clusters like Kubernetes, and run full defense audits.",
    iconName: "CloudLightning",
    priceEstimate: "Starting from $25,000",
    features: [
      "Terraform Infrastructure as Code",
      "Docker & Kubernetes configurations",
      "SOC-2 technical audit readiness",
      "High-availability database setups"
    ]
  },
  {
    id: "autom",
    title: "AI Workflows & Automations",
    category: "automation",
    description: "Integrate LLM reasoning engines, automated workflows, and semantic databases into current models.",
    fullDetails: "Streamline your client processes. We optimize routine engineering operations, inject secure Gemini AI micro-agents into customer support flows, and automate structured data logs.",
    iconName: "Cpu",
    priceEstimate: "Starting from $20,000",
    features: [
      "Gemini API customized workflows",
      "Autonomous automated support tools",
      "Vector setups & semantic search",
      "Dynamic background automation logs"
    ]
  },
  {
    id: "strategy",
    title: "Strategic Consulting & Advisory",
    category: "consulting",
    description: "Technology roadmap planning, expert system architecture reviews, design audits, and technical scaling.",
    fullDetails: "Accelerate digital growth. Partner with seasoned system advisors to scale internal code quality, identify infrastructure bottlenecks, draft technical proposals, and vet technical plans.",
    iconName: "Compass",
    priceEstimate: "Starting from $8,000",
    features: [
      "Deep architecture health audits",
      "Scale & caching recommendations",
      "Detailed technology roadmap files",
      "Weekly CTO-level reviews"
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "plan-starter",
    name: "Starter Growth",
    price: "$8,500",
    period: "One-off",
    description: "Perfect for single projects or emerging startups looking to set up initial technology structures with extreme speed.",
    features: [
      "1 Core Custom React web system",
      "Responsive layout for responsive device screen ranges",
      "Configured in-memory database logs",
      "Aura standard 30-day bug warranty support",
      "Comprehensive system setup notes"
    ],
    ctaText: "Aquire Starter Plan"
  },
  {
    id: "plan-pro",
    name: "Enterprise Pro",
    price: "$18,000",
    period: "One-off",
    description: "Our flagship package featuring complete full-stack system implementation, custom cloud setups, and automated logic.",
    features: [
      "High-fidelity full React + Node.js platforms",
      "GCP / AWS deployment + Terraform scripts",
      "Custom integrated Gemini AI assistant flow",
      "Automated system state reporting",
      "Aura standard 90-day bug warranty support",
      "CTO roadmap review consultation"
    ],
    ctaText: "Inquire Pro Plan",
    isPopular: true
  },
  {
    id: "plan-scale",
    name: "Dedicated Scale",
    price: "$12,500",
    period: "per month",
    description: "Retainer-based ongoing fractional technical strategy, regular system feature modifications, development support, and audits.",
    features: [
      "Ongoing modular software implementation Sprints",
      "Unlimited infrastructure health architecture reports",
      "24/7 Priority support hotline guarantees",
      "Monthly SOC-2 compliance preparation reviews",
      "Direct Slack/Discord access to senior engineers",
      "Weekly video progress reports"
    ],
    ctaText: "Secure Retainer Pact"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    quote: "Aura's structural and strategic insight changed our scaling dynamic completely. Their React architectures are modular masterworks, and our GCP server bills slashed by 42% after the cloud audit.",
    author: "Dominic Vance",
    role: "CEO & Co-Founder",
    company: "Vortex Scale Inc.",
    rating: 5
  },
  {
    id: "test-2",
    quote: "The value estimation was surprisingly accurate. They built a custom automated micro-concierge in our CRM in under 3 weeks. Client onboarding satisfaction scores climbed instantly from 3.8 to 4.9.",
    author: "Elena Rostov",
    role: "VP of Product",
    company: "Aether Global",
    rating: 5
  },
  {
    id: "test-3",
    quote: "Working with Aura felt like expanding our internal squad with seasoned tech specialists. Safe, prompt, secure timelines, stellar communication, and pristine TypeScript delivery.",
    author: "Marc Kingsley",
    role: "Director of Engineering",
    company: "Solaria Core",
    rating: 5
  }
];
