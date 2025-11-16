import { Card } from "@/components/ui/card"
import { Zap, Shield, TrendingUp, Users, Leaf, Lock } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Instant Payments",
    description: "Get paid instantly in stablecoins via Polkadot blockchain. No waiting for intermediaries.",
  },
  {
    icon: Shield,
    title: "Transparent Supply Chain",
    description: "Track your products from farm to market. Every transaction is recorded on the blockchain.",
  },
  {
    icon: TrendingUp,
    title: "Fair Market Prices",
    description: "Direct access to global markets. Eliminate middlemen and get better prices for your crops.",
  },
  {
    icon: Users,
    title: "Farmer Community",
    description: "Connect with other farmers, share knowledge, and collaborate on bulk sales.",
  },
  {
    icon: Leaf,
    title: "Sustainability Rewards",
    description: "Earn extra rewards for sustainable farming practices verified on-chain.",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    description: "Your data is encrypted and controlled by you. Full privacy and security guaranteed.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">Why Choose AgriChain?</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Built specifically for African farmers with features that matter
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-border/50">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-foreground/60">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
