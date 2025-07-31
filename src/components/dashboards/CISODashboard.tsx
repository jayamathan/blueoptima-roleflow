import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  TrendingDown, 
  TrendingUp, 
  FileText, 
  ArrowUpRight, 
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Award
} from 'lucide-react';

export function CISODashboard() {
  const executiveMetrics = [
    { title: 'Overall Risk Score', value: '8.2', trend: 'down', change: '-0.8', color: 'success' },
    { title: 'Critical Vulnerabilities', value: '12', trend: 'up', change: '+3', color: 'destructive' },
    { title: 'Compliance Score', value: '94%', trend: 'up', change: '+2%', color: 'success' },
    { title: 'Time to Remediation', value: '2.1d', trend: 'down', change: '-0.3d', color: 'success' }
  ];

  const complianceStatus = [
    { framework: 'SOC 2 Type II', status: 'compliant', nextAudit: 'Q2 2024', findings: 0 },
    { framework: 'ISO 27001', status: 'compliant', nextAudit: 'Q3 2024', findings: 2 },
    { framework: 'PCI DSS', status: 'action_required', nextAudit: 'Q1 2024', findings: 5 },
    { framework: 'GDPR', status: 'compliant', nextAudit: 'Ongoing', findings: 1 }
  ];

  const riskBurndown = [
    { period: 'Q4 2023', target: 100, actual: 95, resolved: 89 },
    { period: 'Q1 2024', target: 80, actual: 78, resolved: 72 },
    { period: 'Q2 2024', target: 60, actual: 65, resolved: 58 },
    { period: 'Q3 2024', target: 40, actual: 42, resolved: 35 }
  ];

  const getComplianceColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'success';
      case 'action_required': return 'warning';
      case 'non_compliant': return 'destructive';
      default: return 'muted';
    }
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Executive Security Dashboard</h1>
        <p className="text-muted-foreground">Enterprise security posture and compliance overview</p>
      </div>

      {/* Executive KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {executiveMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <div className={`text-${metric.color}`}>
                {getTrendIcon(metric.trend)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className={`text-xs text-${metric.color}`}>
                {metric.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Security ROI */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Security Investment ROI
              <Button variant="outline" size="sm">
                Detailed Report <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </CardTitle>
            <CardDescription>Financial impact of security initiatives</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-primary-muted rounded-lg">
                <div>
                  <p className="text-sm font-medium">Prevented Breach Cost</p>
                  <p className="text-2xl font-bold text-primary">$2.4M</p>
                  <p className="text-xs text-muted-foreground">Est. based on industry averages</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Security Investment</p>
                  <p className="text-lg font-bold">$480K</p>
                  <p className="text-xs text-success">5:1 ROI</p>
                </div>
                <div className="text-center p-3 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Time Saved</p>
                  <p className="text-lg font-bold">1,200h</p>
                  <p className="text-xs text-success">vs manual processes</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compliance Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Compliance Framework Status
              <Button variant="outline" size="sm">
                Full Audit <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </CardTitle>
            <CardDescription>Regulatory compliance tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceStatus.map((framework, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Award className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">{framework.framework}</p>
                      <p className="text-xs text-muted-foreground">
                        Next audit: {framework.nextAudit} • {framework.findings} findings
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className={`bg-${getComplianceColor(framework.status)} text-${getComplianceColor(framework.status)}-foreground`}>
                    {framework.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Risk Burn-down Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Risk Burn-down Tracking
            <Button variant="outline" size="sm">
              Detailed Analytics <ArrowUpRight className="ml-1 h-3 w-3" />
            </Button>
          </CardTitle>
          <CardDescription>Progress against security risk reduction targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {riskBurndown.map((period, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{period.period}</span>
                  <span className="text-muted-foreground">
                    {period.resolved}/{period.actual} resolved ({Math.round((period.resolved/period.actual)*100)}%)
                  </span>
                </div>
                <div className="space-y-1">
                  <Progress value={(period.resolved/period.target)*100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Target: {period.target}</span>
                    <span>Actual: {period.actual}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Executive Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Executive Actions</CardTitle>
          <CardDescription>Strategic security management and reporting</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Generate Report
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Award className="h-6 w-6 mb-2" />
              Compliance Audit
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Shield className="h-6 w-6 mb-2" />
              Risk Assessment
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <DollarSign className="h-6 w-6 mb-2" />
              ROI Analysis
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}