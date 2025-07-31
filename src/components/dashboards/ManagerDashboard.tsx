import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  ArrowUpRight, 
  Clock,
  GitBranch,
  Shield
} from 'lucide-react';

export function ManagerDashboard() {
  const teamMembers = [
    { name: 'Alex Chen', avatar: 'AC', openIssues: 12, fixedWeek: 8, avgTime: '1.2h', score: 87 },
    { name: 'Jordan Kim', avatar: 'JK', openIssues: 8, fixedWeek: 12, avgTime: '0.9h', score: 92 },
    { name: 'Sam Davis', avatar: 'SD', openIssues: 15, fixedWeek: 5, avgTime: '2.1h', score: 78 },
    { name: 'Riley Park', avatar: 'RP', openIssues: 6, fixedWeek: 9, avgTime: '1.5h', score: 85 }
  ];

  const repositories = [
    { name: 'user-service', critical: 3, high: 8, medium: 12, low: 5, trend: 'up' },
    { name: 'payment-gateway', critical: 1, high: 4, medium: 7, low: 3, trend: 'down' },
    { name: 'frontend-app', critical: 0, high: 2, medium: 15, low: 8, trend: 'stable' },
    { name: 'api-gateway', critical: 2, high: 6, medium: 9, low: 4, trend: 'down' }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-destructive" />;
      case 'down': return <TrendingUp className="h-4 w-4 text-success rotate-180" />;
      default: return <div className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Team Overview</h1>
        <p className="text-muted-foreground">Platform Engineering team security metrics</p>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">All active this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Open Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">41</div>
            <p className="text-xs text-muted-foreground">6 critical, 20 high priority</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fixed This Week</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Security Score</CardTitle>
            <Shield className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">86%</div>
            <Progress value={86} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Team Performance
              <Button variant="outline" size="sm">
                View Details <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </CardTitle>
            <CardDescription>Individual developer metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamMembers.map((member, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                        {member.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{member.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {member.openIssues} open • {member.fixedWeek} fixed this week
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{member.score}%</p>
                    <p className="text-xs text-muted-foreground">{member.avgTime} avg</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Repository Risk */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Repository Risk Overview
              <Button variant="outline" size="sm">
                Manage <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </CardTitle>
            <CardDescription>Security issues by repository</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {repositories.map((repo, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <GitBranch className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">{repo.name}</p>
                      <div className="flex space-x-1 mt-1">
                        {repo.critical > 0 && <Badge variant="outline" className="text-xs bg-critical text-critical-foreground">{repo.critical}C</Badge>}
                        {repo.high > 0 && <Badge variant="outline" className="text-xs bg-high text-high-foreground">{repo.high}H</Badge>}
                        {repo.medium > 0 && <Badge variant="outline" className="text-xs bg-medium text-medium-foreground">{repo.medium}M</Badge>}
                        {repo.low > 0 && <Badge variant="outline" className="text-xs bg-low text-low-foreground">{repo.low}L</Badge>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getTrendIcon(repo.trend)}
                    <span className="text-xs text-muted-foreground">
                      {repo.critical + repo.high + repo.medium + repo.low} total
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Management Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Management Actions</CardTitle>
          <CardDescription>Bulk actions and team management tools</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Users className="h-6 w-6 mb-2" />
              Bulk Assign
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <AlertTriangle className="h-6 w-6 mb-2" />
              Export to JIRA
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <TrendingUp className="h-6 w-6 mb-2" />
              Weekly Report
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Clock className="h-6 w-6 mb-2" />
              Set SLA Goals
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}