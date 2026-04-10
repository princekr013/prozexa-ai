import { Activity,BrainCircuit,BarChart3,Bell,Wifi,Shield } from "lucide-react"

const list = [
{icon:Activity,title:"Real-Time Monitoring",desc:"Live bed occupancy"},
{icon:BrainCircuit,title:"ML Predictions",desc:"7-day forecasting"},
{icon:BarChart3,title:"Smart Analytics",desc:"Dashboards"},
{icon:Bell,title:"Alerts",desc:"Critical alerts"},
{icon:Wifi,title:"IoT",desc:"Sensor data"},
{icon:Shield,title:"Gen AI",desc:"AI recommendations"}
]

export default function FeaturesComponent(){
return(
<section>
<div>
<h2>Key Features</h2>
<div>
{list.map((f,i)=>{
let I = f.icon
return(
<div key={i}>
<I />
<h3>{f.title}</h3>
<p>{f.desc}</p>
</div>
)
})}
</div>
</div>
</section>
)}