import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Shield, 
  AlertTriangle,
  Clock,
  Target,
  DollarSign
} from 'lucide-react';

const riskTrendData = [
  { date: '2024-01-01', discovered: 15, resolved: 8, open: 47 },
  { date: '2024-01-02', discovered: 12, resolved: 14, open: 45 },
  { date: '2024-01-03', discovered: 8, resolved: 11, open: 42 },
  { date: '2024-01-04', discovered: 18, resolved: 9, open: 51 },
  { date: '2024-01-05', discovered: 6, resolved: 16, open: 41 },
  { date: '2024-01-06', discovered: 9, resolved: 13, open: 37 },
  { date: '2024-01-07', discovered: 14, resolved: 18, open: 33 },
];

const severityDistribution = [
  { name: 'Critical', value: 2, color: 'hsl(var(--destructive))' },
  { name: 'High', value: 8, color: 'hsl(var(--warning))' },
  { name: 'Medium', value: 15, color: 'hsl(var(--secondary))' },
  { name: 'Low', value: 8, color: 'hsl(var(--muted))' },
];

const teamPerformanceData = [
  { name: 'Alex Chen', resolved: 24, assigned: 12, avgTime: 1.2 },
  { name: 'Jordan Kim', resolved: 31, assigned: 8, avgTime: 0.9 },
  { name: 'Sam Davis', resolved: 18, assigned: 15, avgTime: 2.1 },
  { name: 'Riley Park', resolved: 27, assigned: 6, avgTime: 1.5 },
];

const effortDistribution = [
  { effort: '< 1 hour', count: 12, percentage: 36 },
  { effort: '1-4 hours', count: 15, percentage: 45 },
  { effort: '4-8 hours', count: 4, percentage: 12 },
  { effort: '> 8 hours', count: 2, percentage: 6 },
];

export function SecurityMetricsCharts() {
  const totalIssues = severityDistribution.reduce((sum, item) => sum + item.value, 0);
  const slaCompliance = 87; // Mock SLA compliance percentage
  const avgFixTime = 1.4; // Mock average fix time in hours
  const monthlyRoi = 125000; // Mock ROI in dollars

  return (
    <div className="space-y-6">
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SLA Compliance</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{slaCompliance}%</div>
            <Progress value={slaCompliance} className="mt-2" />
            <div className="flex items-center text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Fix Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgFixTime}h</div>
            <p className="text-xs text-muted-foreground">Per security issue</p>
            <div className="flex items-center text-xs text-success mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              -0.3h from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security ROI</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(monthlyRoi / 1000).toFixed(0)}K</div>
            <p className="text-xs text-muted-foreground">Monthly savings</p>
            <div className="flex items-center text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +15% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7.2</div>
            <p className="text-xs text-muted-foreground">Team average CVSS</p>
            <div className="flex items-center text-xs text-success mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              -0.8 from last month
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Security Risk Trend</CardTitle>
            <CardDescription>Discovery vs. resolution rate over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={riskTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <Area 
                  type="monotone" 
                  dataKey="discovered" 
                  stackId="1"
                  stroke="hsl(var(--destructive))" 
                  fill="hsl(var(--destructive))" 
                  fillOpacity={0.6}
                  name="Discovered"
                />
                <Area 
                  type="monotone" 
                  dataKey="resolved" 
                  stackId="2"
                  stroke="hsl(var(--success))" 
                  fill="hsl(var(--success))" 
                  fillOpacity={0.6}
                  name="Resolved"
                />
                <Line 
                  type="monotone" 
                  dataKey="open" 
                  stroke="hsl(var(--warning))" 
                  strokeWidth={2}
                  name="Open Issues"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Severity Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Severity Distribution</CardTitle>
            <CardDescription>Current open issues by severity level</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={severityDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {severityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              {severityDistribution.map((item) => (
                <div key={item.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Team Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Team Performance</CardTitle>
            <CardDescription>Issues resolved vs. currently assigned</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={teamPerformanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="resolved" fill="hsl(var(--success))" name="Resolved" />
                <Bar dataKey="assigned" fill="hsl(var(--warning))" name="Assigned" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fix Effort Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Fix Effort Analysis</CardTitle>
            <CardDescription>Distribution of issues by estimated fix time</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {effortDistribution.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.effort}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{item.count} issues</span>
                    <Badge variant="outline" className="text-xs">
                      {item.percentage}%
                    </Badge>
                  </div>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}