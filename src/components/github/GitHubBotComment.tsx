import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  ExternalLink, 
  MessageSquare,
  Clock,
  Wrench,
  Eye
} from 'lucide-react';
import { type SecurityFinding } from '@/lib/mockData';

interface GitHubBotCommentProps {
  finding: SecurityFinding;
  prNumber: number;
  onViewDetails?: () => void;
  onApplyFix?: () => void;
  onSuppress?: () => void;
}

export function GitHubBotComment({ 
  finding, 
  prNumber, 
  onViewDetails, 
  onApplyFix, 
  onSuppress 
}: GitHubBotCommentProps) {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'medium':
        return <Shield className="h-4 w-4 text-warning" />;
      case 'low':
        return <CheckCircle className="h-4 w-4 text-muted-foreground" />;
      default:
        return <Shield className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <Card className="border-l-4 border-l-destructive bg-card">
      <CardContent className="p-4">
        {/* Bot Header */}
        <div className="flex items-start gap-3 mb-4">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
              🤖
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm">blueoptima-security[bot]</span>
              <Badge variant="outline" className="text-xs">BOT</Badge>
              <span className="text-xs text-muted-foreground">
                commented {new Date().toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              {getSeverityIcon(finding.severity)}
              <Badge variant={getSeverityColor(finding.severity)} className="text-xs">
                {finding.severity.toUpperCase()} {finding.type}
              </Badge>
            </div>
          </div>
        </div>

        {/* Finding Details */}
        <div className="space-y-3 mb-4">
          <h3 className="font-semibold text-sm">{finding.title}</h3>
          <p className="text-sm text-muted-foreground">{finding.description}</p>
          
          {/* File Location */}
          <div className="bg-muted rounded-md p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-muted-foreground">
                📁 {finding.file}:{finding.line}
                {finding.column && `:${finding.column}`}
              </span>
            </div>
            <div className="bg-card border rounded text-xs p-2 font-mono">
              <span className="text-muted-foreground">Line {finding.line}:</span>
              <span className="ml-2 text-destructive">// Vulnerable code detected here</span>
            </div>
          </div>

          {/* Suggestion */}
          <div className="border-l-2 border-primary pl-3">
            <div className="flex items-center gap-2 mb-1">
              <Wrench className="h-3 w-3 text-primary" />
              <span className="font-medium text-xs">Suggestion</span>
            </div>
            <p className="text-sm text-muted-foreground">{finding.suggestion}</p>
          </div>

          {/* Security Metadata */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="font-medium">Rule:</span>
              <span className="ml-1 text-muted-foreground">{finding.rule}</span>
            </div>
            <div>
              <span className="font-medium">Fix Effort:</span>
              <span className="ml-1 text-muted-foreground">{finding.effort}</span>
            </div>
            {finding.cvss && (
              <div>
                <span className="font-medium">CVSS:</span>
                <span className="ml-1 text-muted-foreground">{finding.cvss}</span>
              </div>
            )}
            {finding.cwe && (
              <div>
                <span className="font-medium">CWE:</span>
                <span className="ml-1 text-muted-foreground">{finding.cwe}</span>
              </div>
            )}
          </div>
        </div>

        <Separator className="my-4" />

        {/* Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          {finding.autoFixAvailable && (
            <Button size="sm" onClick={onApplyFix}>
              <CheckCircle className="h-3 w-3 mr-1" />
              Apply Auto-fix
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={onViewDetails}>
            <Eye className="h-3 w-3 mr-1" />
            View Details
          </Button>
          <Button variant="outline" size="sm" onClick={onSuppress}>
            <MessageSquare className="h-3 w-3 mr-1" />
            Suppress
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <a 
              href={`https://github.com/blueoptima/repo/pull/${prNumber}/files#diff-${finding.file.replace(/\//g, '')}`}
              target="_blank" 
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-3 w-3 mr-1" />
              View in GitHub
            </a>
          </Button>
        </div>

        {/* Security Check Status */}
        <div className="mt-4 p-3 bg-muted/50 rounded-md">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-warning" />
            <span className="font-medium text-sm">Security Check Status</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            This PR cannot be merged until security issues are resolved or suppressed.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}