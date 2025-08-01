import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  MessageSquare,
  ExternalLink,
  Shield,
  GitPullRequest,
  X,
  MoreHorizontal
} from 'lucide-react';
import { mockGitHubNotifications, type GitHubNotification } from '@/lib/mockData';

export function NotificationCenter() {
  const [notifications, setNotifications] = useState(mockGitHubNotifications);

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'high': return <Shield className="h-4 w-4 text-destructive" />;
      case 'medium': return <Clock className="h-4 w-4 text-warning" />;
      case 'low': return <CheckCircle className="h-4 w-4 text-success" />;
      default: return <Bell className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'security_finding': return <Shield className="h-4 w-4" />;
      case 'scan_complete': return <CheckCircle className="h-4 w-4" />;
      case 'fix_suggestion': return <MessageSquare className="h-4 w-4" />;
      case 'pr_blocked': return <GitPullRequest className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const criticalCount = notifications.filter(n => n.priority === 'critical').length;
  const actionRequiredCount = notifications.filter(n => n.actionRequired).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
            {notifications.length > 0 && (
              <Badge variant="outline">{notifications.length}</Badge>
            )}
          </div>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </CardTitle>
        <CardDescription>
          Security alerts and GitHub integration updates
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Summary Stats */}
        {notifications.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 bg-muted/50 rounded-md">
                <div className="text-2xl font-bold text-destructive">{criticalCount}</div>
                <div className="text-xs text-muted-foreground">Critical</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-md">
                <div className="text-2xl font-bold text-primary">{actionRequiredCount}</div>
                <div className="text-xs text-muted-foreground">Action Required</div>
              </div>
            </div>
            <Separator className="mb-4" />
          </>
        )}

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No notifications</p>
              <p className="text-sm">You're all caught up!</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div 
                key={notification.id}
                className="border rounded-lg p-4 hover:bg-accent transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="mt-1">
                      {getTypeIcon(notification.type)}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant={getPriorityColor(notification.priority)} className="text-xs">
                          {notification.priority.toUpperCase()}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {formatTimeAgo(notification.timestamp)}
                        </span>
                      </div>
                      <h4 className="font-medium text-sm">{notification.title}</h4>
                      <p className="text-sm text-muted-foreground">{notification.message}</p>
                      
                      {notification.actionRequired && (
                        <div className="flex items-center gap-2 mt-3">
                          {notification.actionUrl ? (
                            <Button size="sm" asChild>
                              <a href={notification.actionUrl} target="_blank" rel="noopener noreferrer">
                                {notification.actionText}
                                <ExternalLink className="h-3 w-3 ml-1" />
                              </a>
                            </Button>
                          ) : (
                            <Button size="sm">
                              {notification.actionText}
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            View PR
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => dismissNotification(notification.id)}
                    className="ml-2"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Slack Integration Simulation */}
        {notifications.length > 0 && (
          <>
            <Separator className="my-4" />
            <div className="space-y-2">
              <h4 className="font-medium text-sm flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Slack Notifications
              </h4>
              <div className="bg-muted/50 rounded-md p-3">
                <div className="text-xs text-muted-foreground mb-2">
                  #security-alerts
                </div>
                <div className="space-y-1">
                  {notifications.filter(n => n.priority === 'critical').slice(0, 2).map(notification => (
                    <div key={`slack-${notification.id}`} className="text-sm">
                      🚨 <strong>Critical:</strong> {notification.title}
                    </div>
                  ))}
                </div>
                <Button variant="link" size="sm" className="p-0 h-auto text-xs mt-2">
                  View in Slack →
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}