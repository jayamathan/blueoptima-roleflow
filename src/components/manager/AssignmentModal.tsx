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
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, UserCheck, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { mockTeamMembers } from '@/lib/mockData';

interface AssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  issueId?: string;
  issueTitle?: string;
  isBulkAssignment?: boolean;
  selectedIssueIds?: string[];
}

export function AssignmentModal({
  isOpen,
  onClose,
  issueId,
  issueTitle,
  isBulkAssignment = false,
  selectedIssueIds = []
}: AssignmentModalProps) {
  const [assignee, setAssignee] = useState<string>('');
  const [priority, setPriority] = useState<string>('medium');
  const [dueDate, setDueDate] = useState<Date>();
  const [notes, setNotes] = useState('');

  const handleAssign = () => {
    // Here you would typically make an API call to assign the issue(s)
    console.log('Assigning issue(s):', {
      issueId: isBulkAssignment ? selectedIssueIds : issueId,
      assignee,
      priority,
      dueDate,
      notes,
      isBulk: isBulkAssignment
    });
    
    // Reset form and close modal
    setAssignee('');
    setPriority('medium');
    setDueDate(undefined);
    setNotes('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <UserCheck className="h-5 w-5" />
            <span>
              {isBulkAssignment 
                ? `Assign ${selectedIssueIds.length} Issues` 
                : 'Assign Issue'
              }
            </span>
          </DialogTitle>
          <DialogDescription>
            {isBulkAssignment 
              ? `Assign ${selectedIssueIds.length} selected security issues to a team member.`
              : `Assign "${issueTitle}" to a team member for resolution.`
            }
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="assignee" className="text-right">
              Assignee
            </Label>
            <div className="col-span-3">
              <Select value={assignee} onValueChange={setAssignee}>
                <SelectTrigger>
                  <SelectValue placeholder="Select team member" />
                </SelectTrigger>
                <SelectContent>
                  {mockTeamMembers.map((member) => (
                    <SelectItem key={member.id} value={member.name}>
                      {member.name} - {member.role}
                    </SelectItem>
                  ))}
                  <SelectItem value="Alex Chen">Alex Chen - Senior Frontend Developer</SelectItem>
                  <SelectItem value="Jordan Kim">Jordan Kim - Backend Developer</SelectItem>
                  <SelectItem value="Sam Davis">Sam Davis - Full Stack Developer</SelectItem>
                  <SelectItem value="Riley Park">Riley Park - DevOps Engineer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="priority" className="text-right">
              Priority
            </Label>
            <div className="col-span-3">
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="due-date" className="text-right">
              Due Date
            </Label>
            <div className="col-span-3">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dueDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dueDate ? format(dueDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dueDate}
                    onSelect={setDueDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="notes" className="text-right mt-2">
              Notes
            </Label>
            <div className="col-span-3">
              <Textarea
                id="notes"
                placeholder="Add any additional context or instructions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleAssign} disabled={!assignee}>
            <Clock className="mr-2 h-4 w-4" />
            Assign {isBulkAssignment ? 'Issues' : 'Issue'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}