import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { 
  GitPullRequest, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  ExternalLink, 
  Eye,
  MessageSquare,
  GitBranch,
  Calendar,
  User,
  FileText
} from 'lucide-react';
import { mockGitHubPRs, type GitHubPR } from '@/lib/mockData';
import { SecurityFindingModal } from './SecurityFindingModal';

export function GitHubPRDashboard() {
  const [selectedPR, setSelectedPR] = useState<GitHubPR | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getSecurityStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'failed': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'scanning': return <Clock className="h-4 w-4 text-warning" />;
      case 'blocked': return <Shield className="h-4 w-4 text-destructive" />;
      default: return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getSecurityStatusBadge = (status: string, findingsCount: number) => {
    switch (status) {
      case 'passed': 
        return <Badge variant="default" className="bg-green-500 text-white">Security Passed</Badge>;
      case 'failed': 
        return <Badge variant="destructive">{findingsCount} Issue{findingsCount !== 1 ? 's' : ''} Found</Badge>;
      case 'scanning': 
        return <Badge variant="secondary">Scanning...</Badge>;
      case 'blocked': 
        return <Badge variant="destructive">Blocked</Badge>;
      default: 
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  const handleViewFindings = (pr: GitHubPR) => {
    setSelectedPR(pr);
    setIsModalOpen(true);
  };

  const criticalFindings = mockGitHubPRs.reduce((count, pr) => 
    count + pr.securityFindings.filter(f => f.severity === 'critical').length, 0
  );

  const blockedPRs = mockGitHubPRs.filter(pr => pr.securityStatus === 'blocked' || pr.securityStatus === 'failed').length;
  const passedPRs = mockGitHubPRs.filter(pr => pr.securityStatus === 'passed').length;
  const scanningPRs = mockGitHubPRs.filter(pr => pr.securityStatus === 'scanning').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <GitPullRequest className="h-8 w-8 text-primary" />
          GitHub Security Integration
        </h1>
        <p className="text-muted-foreground">Security findings and bot interactions for your pull requests</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open PRs</CardTitle>
            <GitPullRequest className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockGitHubPRs.length}</div>
            <p className="text-xs text-muted-foreground">{blockedPRs} blocked by security</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Findings</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{criticalFindings}</div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Passed Security</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{passedPRs}</div>
            <p className="text-xs text-muted-foreground">Ready for review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scanning</CardTitle>
            <Clock className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{scanningPRs}</div>
            <p className="text-xs text-muted-foreground">Analysis in progress</p>
          </CardContent>
        </Card>
      </div>

      {/* PR List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Active Pull Requests
            <Button variant="outline" size="sm">
              <ExternalLink className="h-3 w-3 mr-1" />
              View on GitHub
            </Button>
          </CardTitle>
          <CardDescription>Pull requests with security scan results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockGitHubPRs.map((pr) => (
              <div key={pr.id} className="border rounded-lg p-4 hover:bg-accent transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    {/* PR Header */}
                    <div className="flex items-center gap-3">
                      <GitPullRequest className="h-5 w-5 text-success" />
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-sm">
                          {pr.title} #{pr.number}
                        </h3>
                        <Badge variant="outline">{pr.status}</Badge>
                        {getSecurityStatusBadge(pr.securityStatus, pr.securityFindings.length)}
                      </div>
                    </div>

                    {/* PR Metadata */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{pr.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitBranch className="h-3 w-3" />
                        <span>{pr.branch}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        <span>{pr.repository}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(pr.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Security Findings Summary */}
                    {pr.securityFindings.length > 0 && (
                      <div className="bg-muted/50 rounded-md p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="h-4 w-4 text-destructive" />
                          <span className="font-medium text-sm">Security Findings</span>
                        </div>
                        <div className="flex gap-2">
                          {pr.securityFindings.map((finding) => (
                            <Badge 
                              key={finding.id} 
                              variant={finding.severity === 'critical' ? 'destructive' : 'secondary'}
                              className="text-xs"
                            >
                              {finding.title}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* GitHub Bot Simulation */}
                    {pr.securityFindings.length > 0 && (
                      <div className="bg-card border border-border rounded-md p-3">
                        <div className="flex items-start gap-3">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                              🤖
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">blueoptima-security[bot]</span>
                              <Badge variant="outline" className="text-xs">BOT</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              🛡️ Security scan completed. Found {pr.securityFindings.length} issue{pr.securityFindings.length !== 1 ? 's' : ''} that need{pr.securityFindings.length === 1 ? 's' : ''} attention.
                            </p>
                            {pr.securityFindings.some(f => f.autoFixAvailable) && (
                              <p className="text-sm text-primary mt-1">
                                💡 Auto-fix suggestions available for some issues.
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 ml-4">
                    {pr.securityFindings.length > 0 && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleViewFindings(pr)}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View Issues
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" asChild>
                      <a href={pr.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        GitHub
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Finding Modal */}
      {selectedPR && (
        <SecurityFindingModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedPR(null);
          }}
          pr={selectedPR}
        />
      )}
    </div>
  );
}