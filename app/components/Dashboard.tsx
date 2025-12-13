import MetricsCard from './MetricsCard'
import IssuesCard from './IssuesCard'
import AISummary from './AISummary'
import SystemDecision from './SystemDecision'
import OumiEvaluation from './OumiEvaluation'
import RefreshButton from './RefreshButton'


export default function Dashboard() {
return (
<div className="space-y-6">
<div className="flex items-center justify-between">
<h1 className="text-3xl font-bold">🚀 OpsPilot</h1>
<RefreshButton />
</div>


<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
<MetricsCard />
<IssuesCard />
<SystemDecision />
</div>


<AISummary />
<OumiEvaluation />
</div>
)
}