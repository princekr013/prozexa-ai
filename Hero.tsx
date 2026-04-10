import { Link } from "react-router-dom"
import { Activity } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero(){
return(
<section className="relative overflow-hidden py-24 md:py-32">
<div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>

<div className="relative mx-auto max-w-4xl px-4 text-center">

<div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
<Activity className="h-4 w-4" /> IoT + ML + Gen AI Powered
</div>

<h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl">
Real-Time Hospital Bed &<br />
<span className="text-primary">Oxygen Supply Management</span>
</h1>

<p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
A smart hospital management system that monitors bed occupancy and oxygen supply in real-time, predicts future demand using ML, and provides AI-driven recommendations.
</p>

<div className="flex justify-center gap-4">
<Button asChild size="lg" className="gap-2">
<Link to="/dashboard">
<Activity className="h-5 w-5" /> Live Dashboard
</Link>
</Button>

<Button asChild variant="outline" size="lg">
<Link to="/predictions">View Predictions</Link>
</Button>
</div>

</div>
</section>
)}