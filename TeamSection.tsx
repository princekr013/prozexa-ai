const data=[
{name:"Yash Raj",role:"Data"},
{name:"Manthan Dubey",role:"ML"},
{name:"Prince Kumar",role:"Backend"},
{name:"Namit Mishra",role:"Frontend"},
{name:"Pankaj Kumar",role:"AI"}
]

export default function TeamSection(){
return(
<div>
<h2>Team</h2>
{data.map((d,i)=>{
return(
<div key={i}>
<p>{d.name}</p>
<p>{d.role}</p>
</div>
)
})}
</div>
)}