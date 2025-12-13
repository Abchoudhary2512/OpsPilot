export default function MetricsCard() {
return (
<div className="rounded-xl bg-slate-900 p-4">
<h2 className="font-semibold mb-2">📈 System Metrics</h2>
<ul className="text-sm space-y-1">
<li>Error Rate: <span className="text-red-400">4.1%</span></li>
<li>Latency: 820ms</li>
<li>Uptime: 99.2%</li>
</ul>
</div>
)
}