import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  AlertTriangle, 
  Shield, 
  Code, 
  Wrench, 
  ExternalLink, 
  Copy, 
  CheckCircle,
  EyeOff,
  MessageSquare,
  FileText,
  Clock
} from 'lucide-react';
import { type GitHubPR, type SecurityFinding } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

interface SecurityFindingModalProps {
  isOpen: boolean;
  onClose: () => void;
  pr: GitHubPR;
}

export function SecurityFindingModal({ isOpen, onClose, pr }: SecurityFindingModalProps) {
  const [selectedFinding, setSelectedFinding] = useState<SecurityFinding | null>(
    pr.securityFindings[0] || null
  );
  const [suppressionReason, setSuppressionReason] = useState('');
  const [isSuppressionMode, setIsSuppressionMode] = useState(false);
  const { toast } = useToast();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Code copied",
      description: "Fix code has been copied to clipboard",
    });
  };

  const handleApplyFix = (finding: SecurityFinding) => {
    toast({
      title: "Fix applied",
      description: `Auto-fix for "${finding.title}" has been applied to your branch`,
    });
  };

  const handleSuppressFinding = () => {
    if (!suppressionReason.trim()) {
      toast({
        title: "Suppression reason required",
        description: "Please provide a reason for suppressing this finding",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Finding suppressed",
      description: "Security finding has been marked as suppressed",
    });
    setIsSuppressionMode(false);
    setSuppressionReason('');
  };

  const handleCreateJiraTicket = (finding: SecurityFinding) => {
    toast({
      title: "JIRA ticket created",
      description: `Security ticket created: ${finding.title}`,
    });
  };

  if (!selectedFinding) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-destructive" />
            Security Findings for PR #{pr.number}
          </DialogTitle>
          <DialogDescription>
            Review and resolve security issues found in your pull request
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Findings List */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold mb-3">Issues Found ({pr.securityFindings.length})</h3>
            <div className="space-y-2">
              {pr.securityFindings.map((finding) => (
                <Card 
                  key={finding.id}
                  className={`cursor-pointer transition-colors ${
                    selectedFinding.id === finding.id ? 'ring-2 ring-primary' : 'hover:bg-accent'
                  }`}
                  onClick={() => setSelectedFinding(finding)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant={getSeverityColor(finding.severity)} className="text-xs">
                            {finding.severity.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {finding.type}
                          </Badge>
                        </div>
                        <h4 className="font-medium text-sm leading-tight">{finding.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {finding.file}:{finding.line}
                        </p>
                      </div>
                      {finding.autoFixAvailable && (
                        <Wrench className="h-3 w-3 text-primary flex-shrink-0" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Finding Details */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="fix">Fix Guide</TabsTrigger>
                <TabsTrigger value="actions">Actions</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        {selectedFinding.title}
                      </div>
                      <div className="flex gap-2">
                        <Badge variant={getSeverityColor(selectedFinding.severity)}>
                          {selectedFinding.severity.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">{selectedFinding.type}</Badge>
                      </div>
                    </CardTitle>
                    <CardDescription>{selectedFinding.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium flex items-center gap-2 mb-2">
                        <FileText className="h-4 w-4" />
                        Location
                      </h4>
                      <div className="bg-muted rounded-md p-3">
                        <p className="font-mono text-sm">
                          {selectedFinding.file}:{selectedFinding.line}
                          {selectedFinding.column && `:${selectedFinding.column}`}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium flex items-center gap-2 mb-2">
                        <Shield className="h-4 w-4" />
                        Security Details
                      </h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Rule:</span>
                          <p className="text-muted-foreground">{selectedFinding.rule}</p>
                        </div>
                        <div>
                          <span className="font-medium">Fix Effort:</span>
                          <p className="text-muted-foreground">{selectedFinding.effort}</p>
                        </div>
                        {selectedFinding.cvss && (
                          <div>
                            <span className="font-medium">CVSS Score:</span>
                            <p className="text-muted-foreground">{selectedFinding.cvss}</p>
                          </div>
                        )}
                        {selectedFinding.cwe && (
                          <div>
                            <span className="font-medium">CWE:</span>
                            <p className="text-muted-foreground">{selectedFinding.cwe}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="fix" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="h-5 w-5" />
                      Recommended Fix
                    </CardTitle>
                    <CardDescription>{selectedFinding.suggestion}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {selectedFinding.autoFixAvailable && selectedFinding.autoFixCode ? (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">Auto-fix Available</h4>
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleCopyCode(selectedFinding.autoFixCode!)}
                            >
                              <Copy className="h-3 w-3 mr-1" />
                              Copy
                            </Button>
                            <Button 
                              size="sm"
                              onClick={() => handleApplyFix(selectedFinding)}
                            >
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Apply Fix
                            </Button>
                          </div>
                        </div>
                        <div className="bg-muted rounded-md p-4">
                          <pre className="text-sm overflow-x-auto">
                            <code>{selectedFinding.autoFixCode}</code>
                          </pre>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Wrench className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>Manual fix required</p>
                        <p className="text-sm mt-1">{selectedFinding.suggestion}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="actions" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        className="w-full justify-start" 
                        variant="outline"
                        onClick={() => handleCreateJiraTicket(selectedFinding)}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Create JIRA Ticket
                      </Button>
                      <Button 
                        className="w-full justify-start" 
                        variant="outline"
                        onClick={() => setIsSuppressionMode(true)}
                      >
                        <EyeOff className="h-4 w-4 mr-2" />
                        Suppress Finding
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Add Comment
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">GitHub Integration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full justify-start" variant="outline" asChild>
                        <a href={pr.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View on GitHub
                        </a>
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        View File Diff
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <Clock className="h-4 w-4 mr-2" />
                        Request Re-scan
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {isSuppressionMode && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Suppress Finding</CardTitle>
                      <CardDescription>
                        Provide a reason for suppressing this security finding
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Textarea
                        placeholder="Explain why this finding should be suppressed (e.g., false positive, accepted risk, etc.)"
                        value={suppressionReason}
                        onChange={(e) => setSuppressionReason(e.target.value)}
                        rows={3}
                      />
                      <div className="flex gap-2">
                        <Button onClick={handleSuppressFinding}>
                          Suppress Finding
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => {
                            setIsSuppressionMode(false);
                            setSuppressionReason('');
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}