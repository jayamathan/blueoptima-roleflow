import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Workflow, 
  GitBranch, 
  Settings, 
  Shield, 
  ArrowUpRight, 
  CheckCircle, 
  AlertTriangle,
  Clock,
  Server,
  FileText
} from 'lucide-react';

export function DevSecOpsDashboard() {
  const integrations = [
    { name: 'GitHub Actions', status: 'active', scans: 156, lastRun: '2 min ago', icon: GitBranch },
    { name: 'Jenkins Pipeline', status: 'active', scans: 89, lastRun: '15 min ago', icon: Server },
    { name: 'BlueOptima CLI', status: 'warning', scans: 23, lastRun: '2 hours ago', icon: Workflow },
    { name: 'Docker Registry', status: 'active', scans: 67, lastRun: '5 min ago', icon: Server }
  ];

  const pipelineRuns = [
    { pipeline: 'user-service/main', status: 'passed', duration: '3m 42s', findings: 2, blocked: false },
    { pipeline: 'payment-gateway/develop', status: 'failed', duration: '1m 15s', findings: 8, blocked: true },
    { pipeline: 'frontend-app/feature/auth', status: 'passed', duration: '2m 31s', findings: 0, blocked: false },
    { pipeline: 'api-gateway/main', status: 'warning', duration: '4m 12s', findings: 5, blocked: false }
  ];

  const policyRules = [
    { name: 'Critical CVE Block', enabled: true, type: 'Build Blocker', triggers: 'CVSS > 9.0' },
    { name: 'Secret Detection', enabled: true, type: 'PR Check', triggers: 'Any hardcoded secrets' },
    { name: 'License Compliance', enabled: true, type: 'Build Warning', triggers: 'GPL/AGPL licenses' },
    { name: 'SBOM Generation', enabled: true, type: 'Post-Build', triggers: 'All builds' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'warning': return 'warning';
      case 'error': return 'destructive';
      default: return 'muted';
    }
  };

  const getPipelineStatusColor = (status: string) => {
    switch (status) {
      case 'passed': return 'success';
      case 'failed': return 'destructive';
      case 'warning': return 'warning';
      default: return 'muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Security Operations</h1>
        <p className="text-muted-foreground">CI/CD pipeline security and integration management</p>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pipeline Scans</CardTitle>
            <Workflow className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">335</div>
            <p className="text-xs text-muted-foreground">Today: 89 scans</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked Builds</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">1 critical CVE found</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Policy Compliance</CardTitle>
            <Shield className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">97%</div>
            <Progress value={97} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SBOMs Generated</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Integrations Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Integration Status
              <Button variant="outline" size="sm">
                Configure <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </CardTitle>
            <CardDescription>CI/CD and security tool integrations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {integrations.map((integration, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <integration.icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">{integration.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {integration.scans} scans • Last run {integration.lastRun}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className={`bg-${getStatusColor(integration.status)} text-${getStatusColor(integration.status)}-foreground`}>
                    {integration.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Pipeline Runs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Recent Pipeline Runs
              <Button variant="outline" size="sm">
                View Logs <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </CardTitle>
            <CardDescription>Latest CI/CD security scan results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pipelineRuns.map((run, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full bg-${getPipelineStatusColor(run.status)}`} />
                    <div>
                      <p className="font-medium text-sm">{run.pipeline}</p>
                      <p className="text-xs text-muted-foreground">
                        {run.duration} • {run.findings} findings
                        {run.blocked && <span className="text-destructive ml-1">• BLOCKED</span>}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className={`bg-${getPipelineStatusColor(run.status)} text-${getPipelineStatusColor(run.status)}-foreground`}>
                    {run.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Policy Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Security Policy Rules
            <Button variant="outline" size="sm">
              Manage Policies <ArrowUpRight className="ml-1 h-3 w-3" />
            </Button>
          </CardTitle>
          <CardDescription>Automated security policies and build rules</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {policyRules.map((rule, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${rule.enabled ? 'bg-success' : 'bg-muted-foreground'}`} />
                  <div>
                    <p className="font-medium text-sm">{rule.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {rule.type} • Triggers: {rule.triggers}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={rule.enabled ? 'default' : 'secondary'}>
                    {rule.enabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>DevSecOps Tools</CardTitle>
          <CardDescription>Security automation and pipeline management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Workflow className="h-6 w-6 mb-2" />
              Add Integration
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Shield className="h-6 w-6 mb-2" />
              Create Policy
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Generate SBOM
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Settings className="h-6 w-6 mb-2" />
              Pipeline Config
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}