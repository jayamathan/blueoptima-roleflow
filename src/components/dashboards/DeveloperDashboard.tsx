import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, Bug, Shield, CheckCircle, Clock, ArrowUpRight, GitPullRequest, Bell } from 'lucide-react';
import { GitHubPRDashboard } from '@/components/github/GitHubPRDashboard';
import { NotificationCenter } from '@/components/github/NotificationCenter';

export function DeveloperDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const myIssues = [
    {
      id: 'CVE-2024-1234',
      title: 'Critical SQL Injection vulnerability in user-auth module',
      severity: 'critical',
      type: 'CVE',
      repository: 'user-service',
      effort: '2 hours',
      status: 'open',
      assignedDate: '2024-01-15'
    },
    {
      id: 'SEC-5678',
      title: 'Hardcoded API key detected in config file',
      severity: 'high',
      type: 'Secret',
      repository: 'payment-gateway',
      effort: '30 minutes',
      status: 'in_progress',
      assignedDate: '2024-01-14'
    },
    {
      id: 'CVE-2024-5678',
      title: 'Outdated dependencies with known vulnerabilities',
      severity: 'medium',
      type: 'CVE',
      repository: 'frontend-app',
      effort: '1 hour',
      status: 'open',
      assignedDate: '2024-01-13'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'critical';
      case 'high': return 'high';
      case 'medium': return 'medium';
      case 'low': return 'low';
      default: return 'muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <AlertTriangle className="h-4 w-4" />;
      case 'in_progress': return <Clock className="h-4 w-4" />;
      case 'resolved': return <CheckCircle className="h-4 w-4" />;
      default: return <Bug className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Welcome back, Alex</h1>
        <p className="text-muted-foreground">Here's what needs your attention today</p>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security Overview
          </TabsTrigger>
          <TabsTrigger value="github" className="flex items-center gap-2">
            <GitPullRequest className="h-4 w-4" />
            GitHub PRs
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">3 critical, 5 high priority</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fixed This Week</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">+2 from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Fix Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2h</div>
            <p className="text-xs text-muted-foreground">Below team average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Score</CardTitle>
            <Shield className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <Progress value={87} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* My Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            My Assigned Issues
            <Button variant="outline" size="sm">
              View All <ArrowUpRight className="ml-1 h-3 w-3" />
            </Button>
          </CardTitle>
          <CardDescription>Security issues assigned to you</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {myIssues.map((issue) => (
              <div key={issue.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(issue.status)}
                    <Badge variant="outline" className={`bg-${getSeverityColor(issue.severity)} text-${getSeverityColor(issue.severity)}-foreground border-${getSeverityColor(issue.severity)}`}>
                      {issue.severity.toUpperCase()}
                    </Badge>
                    <Badge variant="secondary">{issue.type}</Badge>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{issue.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {issue.repository} • Est. {issue.effort} • Assigned {issue.assignedDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">Fix Now</Button>
                  <Button variant="ghost" size="sm">Suppress</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and remediation helpers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Bug className="h-6 w-6 mb-2" />
              Scan My PRs
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Shield className="h-6 w-6 mb-2" />
              Run Security Check
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <AlertTriangle className="h-6 w-6 mb-2" />
              Configure Alerts
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <CheckCircle className="h-6 w-6 mb-2" />
              Request Review
            </Button>
          </div>
        </CardContent>
      </Card>
        </TabsContent>

        <TabsContent value="github" className="mt-6">
          <GitHubPRDashboard />
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <NotificationCenter />
        </TabsContent>
      </Tabs>
    </div>
  );
}