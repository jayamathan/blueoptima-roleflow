import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  ArrowUpRight, 
  Clock,
  GitBranch,
  Shield,
  Key,
  Bug,
  Target,
  TrendingDown,
  FileText,
  Calendar,
  DollarSign
} from 'lucide-react';
import { SecurityIssuesTable } from '@/components/manager/SecurityIssuesTable';
import { AssignmentModal } from '@/components/manager/AssignmentModal';
import { JiraExportModal } from '@/components/manager/JiraExportModal';
import { SecurityMetricsCharts } from '@/components/manager/SecurityMetricsCharts';
import { mockSecurityIssues } from '@/lib/mockData';

export function ManagerDashboard() {
  const [assignmentModalOpen, setAssignmentModalOpen] = useState(false);
  const [jiraExportModalOpen, setJiraExportModalOpen] = useState(false);
  const [selectedIssueId, setSelectedIssueId] = useState<string>('');
  const [selectedIssueIds, setSelectedIssueIds] = useState<string[]>([]);
  const [isBulkAssignment, setIsBulkAssignment] = useState(false);

  // Calculate metrics from mock data
  const totalIssues = mockSecurityIssues.length;
  const openIssues = mockSecurityIssues.filter(issue => issue.status === 'open').length;
  const criticalIssues = mockSecurityIssues.filter(issue => issue.severity === 'critical').length;
  const highIssues = mockSecurityIssues.filter(issue => issue.severity === 'high').length;
  const secretsDetected = mockSecurityIssues.filter(issue => issue.type === 'Secret').length;
  const overdueIssues = mockSecurityIssues.filter(issue => issue.slaStatus === 'overdue').length;
  const resolvedThisWeek = mockSecurityIssues.filter(issue => issue.status === 'resolved').length;

  const teamMembers = [
    { name: 'Alex Chen', avatar: 'AC', openIssues: 12, fixedWeek: 8, avgTime: '1.2h', score: 87, workload: 75 },
    { name: 'Jordan Kim', avatar: 'JK', openIssues: 8, fixedWeek: 12, avgTime: '0.9h', score: 92, workload: 60 },
    { name: 'Sam Davis', avatar: 'SD', openIssues: 15, fixedWeek: 5, avgTime: '2.1h', score: 78, workload: 90 },
    { name: 'Riley Park', avatar: 'RP', openIssues: 6, fixedWeek: 9, avgTime: '1.5h', score: 85, workload: 45 }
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

  const handleAssignIssue = (issueId: string) => {
    setSelectedIssueId(issueId);
    setIsBulkAssignment(false);
    setAssignmentModalOpen(true);
  };

  const handleBulkAssign = (issueIds: string[]) => {
    setSelectedIssueIds(issueIds);
    setIsBulkAssignment(true);
    setAssignmentModalOpen(true);
  };

  const handleExportToJira = (issueIds: string[]) => {
    setSelectedIssueIds(issueIds);
    setJiraExportModalOpen(true);
  };

  const getWorkloadColor = (workload: number) => {
    if (workload >= 80) return 'text-destructive';
    if (workload >= 60) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Security Management Dashboard</h1>
        <p className="text-muted-foreground">Monitor, triage, and assign security issues across your team</p>
      </div>

      {/* Enhanced Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open CVEs</CardTitle>
            <Bug className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openIssues}</div>
            <p className="text-xs text-muted-foreground">{criticalIssues} critical, {highIssues} high</p>
            {overdueIssues > 0 && (
              <div className="flex items-center text-xs text-destructive mt-1">
                <AlertTriangle className="h-3 w-3 mr-1" />
                {overdueIssues} overdue
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Secrets Detected</CardTitle>
            <Key className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{secretsDetected}</div>
            <p className="text-xs text-muted-foreground">Exposed credentials</p>
            <div className="flex items-center text-xs text-destructive mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              2 new this week
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fixed This Week</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resolvedThisWeek}</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
            <div className="flex items-center text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              Above target
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SLA Compliance</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <Progress value={87} className="mt-2" />
            <div className="flex items-center text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5% from last month
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="issues">Security Issues</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="team">Team Management</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Enhanced Team Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Team Performance & Workload
                  <Button variant="outline" size="sm" onClick={() => handleBulkAssign([])}>
                    Rebalance <ArrowUpRight className="ml-1 h-3 w-3" />
                  </Button>
                </CardTitle>
                <CardDescription>Individual developer metrics and capacity</CardDescription>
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
                      <div className="text-right space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">{member.score}%</span>
                          <span className={`text-xs font-medium ${getWorkloadColor(member.workload)}`}>
                            {member.workload}%
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">{member.avgTime} avg</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Repository Risk with Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Repository Risk Overview
                  <Button variant="outline" size="sm">
                    Deep Dive <ArrowUpRight className="ml-1 h-3 w-3" />
                  </Button>
                </CardTitle>
                <CardDescription>Security issues and trends by repository</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {repositories.map((repo, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <GitBranch className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-sm">{repo.name}</p>
                          <div className="flex space-x-1 mt-1">
                            {repo.critical > 0 && <Badge variant="destructive" className="text-xs">{repo.critical}C</Badge>}
                            {repo.high > 0 && <Badge variant="destructive" className="text-xs">{repo.high}H</Badge>}
                            {repo.medium > 0 && <Badge variant="secondary" className="text-xs">{repo.medium}M</Badge>}
                            {repo.low > 0 && <Badge variant="outline" className="text-xs">{repo.low}L</Badge>}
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

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common management tasks and workflows</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button 
                  variant="outline" 
                  className="h-20 flex-col"
                  onClick={() => handleBulkAssign([])}
                >
                  <Users className="h-6 w-6 mb-2" />
                  Bulk Assign
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col"
                  onClick={() => handleExportToJira([])}
                >
                  <ArrowUpRight className="h-6 w-6 mb-2" />
                  Export to JIRA
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <FileText className="h-6 w-6 mb-2" />
                  Weekly Report
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Calendar className="h-6 w-6 mb-2" />
                  Set SLA Goals
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="issues">
          <SecurityIssuesTable
            onAssignIssue={handleAssignIssue}
            onBulkAssign={handleBulkAssign}
            onExportToJira={handleExportToJira}
          />
        </TabsContent>

        <TabsContent value="analytics">
          <SecurityMetricsCharts />
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Capacity Planning</CardTitle>
                <CardDescription>Workload distribution and resource allocation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {teamMembers.map((member, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{member.name}</span>
                      <span className={`text-sm font-medium ${getWorkloadColor(member.workload)}`}>
                        {member.workload}% capacity
                      </span>
                    </div>
                    <Progress value={member.workload} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      {member.openIssues} open issues • {member.avgTime} avg fix time
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Team ROI Metrics</CardTitle>
                <CardDescription>Security value and cost savings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-success" />
                    <span className="text-sm font-medium">Monthly Savings</span>
                  </div>
                  <span className="text-lg font-bold text-success">$125K</span>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Time to Resolution</span>
                  </div>
                  <span className="text-lg font-bold">1.4h avg</span>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-warning" />
                    <span className="text-sm font-medium">Risk Reduction</span>
                  </div>
                  <span className="text-lg font-bold">-23% this month</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <AssignmentModal
        isOpen={assignmentModalOpen}
        onClose={() => setAssignmentModalOpen(false)}
        issueId={selectedIssueId}
        issueTitle={mockSecurityIssues.find(issue => issue.id === selectedIssueId)?.title}
        isBulkAssignment={isBulkAssignment}
        selectedIssueIds={selectedIssueIds}
      />

      <JiraExportModal
        isOpen={jiraExportModalOpen}
        onClose={() => setJiraExportModalOpen(false)}
        selectedIssueIds={selectedIssueIds}
      />
    </div>
  );
}