import { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { 
  Filter, 
  ArrowUpDown, 
  UserPlus, 
  ExternalLink,
  AlertTriangle,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { SecurityIssue, mockSecurityIssues } from '@/lib/mockData';

interface SecurityIssuesTableProps {
  onAssignIssue: (issueId: string) => void;
  onBulkAssign: (issueIds: string[]) => void;
  onExportToJira: (issueIds: string[]) => void;
}

export function SecurityIssuesTable({ 
  onAssignIssue, 
  onBulkAssign, 
  onExportToJira 
}: SecurityIssuesTableProps) {
  const [issues] = useState<SecurityIssue[]>(mockSecurityIssues);
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<keyof SecurityIssue>('cvss');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterAssignee, setFilterAssignee] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getSeverityBadgeVariant = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getSLAStatusIcon = (status: string) => {
    switch (status) {
      case 'overdue': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'approaching_sla': return <Clock className="h-4 w-4 text-warning" />;
      case 'within_sla': return <CheckCircle2 className="h-4 w-4 text-success" />;
      default: return null;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'open': return 'destructive';
      case 'in_progress': return 'secondary';
      case 'resolved': return 'outline';
      case 'suppressed': return 'outline';
      default: return 'outline';
    }
  };

  const filteredAndSortedIssues = issues
    .filter(issue => {
      if (filterSeverity !== 'all' && issue.severity !== filterSeverity) return false;
      if (filterType !== 'all' && issue.type !== filterType) return false;
      if (filterStatus !== 'all' && issue.status !== filterStatus) return false;
      if (filterAssignee !== 'all') {
        if (filterAssignee === 'unassigned' && issue.assignedTo) return false;
        if (filterAssignee !== 'unassigned' && issue.assignedTo !== filterAssignee) return false;
      }
      if (searchTerm && !issue.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !issue.repository.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      const multiplier = sortOrder === 'asc' ? 1 : -1;
      return (aValue > bValue ? 1 : -1) * multiplier;
    });

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIssues(filteredAndSortedIssues.map(issue => issue.id));
    } else {
      setSelectedIssues([]);
    }
  };

  const handleSelectIssue = (issueId: string, checked: boolean) => {
    if (checked) {
      setSelectedIssues(prev => [...prev, issueId]);
    } else {
      setSelectedIssues(prev => prev.filter(id => id !== issueId));
    }
  };

  const handleSort = (column: keyof SecurityIssue) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Security Issues
          <div className="flex items-center space-x-2">
            {selectedIssues.length > 0 && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onBulkAssign(selectedIssues)}
                >
                  <UserPlus className="h-4 w-4 mr-1" />
                  Bulk Assign ({selectedIssues.length})
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onExportToJira(selectedIssues)}
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  Export to JIRA
                </Button>
              </>
            )}
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-1" />
              Advanced Filters
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filter Controls */}
        <div className="flex flex-wrap gap-4 mb-6">
          <Input
            placeholder="Search issues..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-xs"
          />
          <Select value={filterSeverity} onValueChange={setFilterSeverity}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="CVE">CVE</SelectItem>
              <SelectItem value="Secret">Secret</SelectItem>
              <SelectItem value="SAST">SAST</SelectItem>
              <SelectItem value="Dependency">Dependency</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="suppressed">Suppressed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterAssignee} onValueChange={setFilterAssignee}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Assignee" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assignees</SelectItem>
              <SelectItem value="unassigned">Unassigned</SelectItem>
              <SelectItem value="Alex Chen">Alex Chen</SelectItem>
              <SelectItem value="Jordan Kim">Jordan Kim</SelectItem>
              <SelectItem value="Sam Davis">Sam Davis</SelectItem>
              <SelectItem value="Riley Park">Riley Park</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Issues Table */}
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={
                      filteredAndSortedIssues.length > 0 && 
                      selectedIssues.length === filteredAndSortedIssues.length
                    }
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('title')}
                    className="h-auto p-0 font-medium"
                  >
                    Issue <ArrowUpDown className="ml-1 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('severity')}
                    className="h-auto p-0 font-medium"
                  >
                    Severity <ArrowUpDown className="ml-1 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('cvss')}
                    className="h-auto p-0 font-medium"
                  >
                    CVSS <ArrowUpDown className="ml-1 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Repository</TableHead>
                <TableHead>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleSort('effortHours')}
                    className="h-auto p-0 font-medium"
                  >
                    Effort <ArrowUpDown className="ml-1 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>SLA</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedIssues.map((issue) => (
                <TableRow key={issue.id} className="hover:bg-muted/50">
                  <TableCell>
                    <Checkbox
                      checked={selectedIssues.includes(issue.id)}
                      onCheckedChange={(checked) => handleSelectIssue(issue.id, !!checked)}
                    />
                  </TableCell>
                  <TableCell className="max-w-[300px]">
                    <div>
                      <p className="font-medium text-sm">{issue.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {issue.file}:{issue.line}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getSeverityBadgeVariant(issue.severity)} className="capitalize">
                      {issue.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-sm">{issue.cvss}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {issue.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{issue.repository}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{issue.effort}</span>
                  </TableCell>
                  <TableCell>
                    {issue.assignedTo ? (
                      <span className="text-sm">{issue.assignedTo}</span>
                    ) : (
                      <span className="text-sm text-muted-foreground">Unassigned</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      {getSLAStatusIcon(issue.slaStatus)}
                      <span className="text-xs capitalize">
                        {issue.slaStatus.replace('_', ' ')}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(issue.status)} className="capitalize text-xs">
                      {issue.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onAssignIssue(issue.id)}
                    >
                      <UserPlus className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredAndSortedIssues.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No issues match the current filters.
          </div>
        )}
      </CardContent>
    </Card>
  );
}