import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Download, Settings } from 'lucide-react';
import { mockSecurityIssues } from '@/lib/mockData';

interface JiraExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedIssueIds: string[];
}

export function JiraExportModal({
  isOpen,
  onClose,
  selectedIssueIds
}: JiraExportModalProps) {
  const [project, setProject] = useState<string>('');
  const [issueType, setIssueType] = useState<string>('Bug');
  const [priority, setPriority] = useState<string>('High');
  const [assignee, setAssignee] = useState<string>('');
  const [createSubtasks, setCreateSubtasks] = useState(false);
  const [includeRemediation, setIncludeRemediation] = useState(true);
  const [addLabels, setAddLabels] = useState(true);

  const selectedIssues = mockSecurityIssues.filter(issue => 
    selectedIssueIds.includes(issue.id)
  );

  const handleExport = () => {
    const exportData = {
      project,
      issueType,
      priority,
      assignee,
      createSubtasks,
      includeRemediation,
      addLabels,
      issues: selectedIssues.map(issue => ({
        id: issue.id,
        title: issue.title,
        description: issue.description,
        severity: issue.severity,
        cvss: issue.cvss,
        repository: issue.repository,
        file: issue.file,
        line: issue.line,
        remediation: includeRemediation ? issue.remediation : undefined,
        tags: addLabels ? issue.tags : undefined
      }))
    };

    console.log('Exporting to JIRA:', exportData);
    
    // Here you would typically make an API call to JIRA
    // For demo purposes, we'll just show a success message
    onClose();
  };

  const getSeverityBadgeVariant = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <ExternalLink className="h-5 w-5" />
            <span>Export to JIRA</span>
          </DialogTitle>
          <DialogDescription>
            Export {selectedIssues.length} security issues to JIRA for tracking and resolution.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* JIRA Configuration */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span>JIRA Configuration</span>
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="project">Project</Label>
                <Select value={project} onValueChange={setProject}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select JIRA project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SEC">Security (SEC)</SelectItem>
                    <SelectItem value="INFRA">Infrastructure (INFRA)</SelectItem>
                    <SelectItem value="DEV">Development (DEV)</SelectItem>
                    <SelectItem value="PLAT">Platform (PLAT)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="issue-type">Issue Type</Label>
                <Select value={issueType} onValueChange={setIssueType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bug">Bug</SelectItem>
                    <SelectItem value="Security Issue">Security Issue</SelectItem>
                    <SelectItem value="Task">Task</SelectItem>
                    <SelectItem value="Story">Story</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Default Priority</Label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Highest">Highest</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Lowest">Lowest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignee">Default Assignee</Label>
                <Input
                  id="assignee"
                  placeholder="JIRA username (optional)"
                  value={assignee}
                  onChange={(e) => setAssignee(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium">Export Options</h4>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="subtasks"
                  checked={createSubtasks}
                  onCheckedChange={(checked) => setCreateSubtasks(!!checked)}
                />
                <Label htmlFor="subtasks" className="text-sm">
                  Create subtasks for each file/line location
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remediation"
                  checked={includeRemediation}
                  onCheckedChange={(checked) => setIncludeRemediation(!!checked)}
                />
                <Label htmlFor="remediation" className="text-sm">
                  Include remediation steps in description
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="labels"
                  checked={addLabels}
                  onCheckedChange={(checked) => setAddLabels(!!checked)}
                />
                <Label htmlFor="labels" className="text-sm">
                  Add security tags as JIRA labels
                </Label>
              </div>
            </div>
          </div>

          {/* Preview Issues */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium">Issues to Export ({selectedIssues.length})</h4>
            <div className="max-h-48 overflow-y-auto space-y-2 border rounded-lg p-3">
              {selectedIssues.map((issue) => (
                <div key={issue.id} className="flex items-center justify-between p-2 border rounded">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{issue.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {issue.repository} • {issue.file}:{issue.line}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 ml-2">
                    <Badge variant={getSeverityBadgeVariant(issue.severity)} className="text-xs">
                      {issue.severity}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {issue.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleExport} disabled={!project}>
            <Download className="mr-2 h-4 w-4" />
            Export to JIRA
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}