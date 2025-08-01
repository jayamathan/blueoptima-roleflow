import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  FileText, 
  AlertTriangle, 
  MessageSquare, 
  ExternalLink,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  Copy
} from 'lucide-react';
import { GitHubBotComment } from './GitHubBotComment';
import { type SecurityFinding } from '@/lib/mockData';

interface PRFileViewProps {
  fileName: string;
  findings: SecurityFinding[];
  onViewDetails?: (finding: SecurityFinding) => void;
}

export function PRFileView({ fileName, findings, onViewDetails }: PRFileViewProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedLines, setSelectedLines] = useState<number[]>([]);

  const mockFileContent = `
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export async function authenticateUser(email, password) {
  // Find user in database
  const user = await User.findOne({ email });
  
  if (!user) {
    throw new Error('Invalid credentials');
  }
  
  // Check password
  const isValidPassword = await bcrypt.compare(password, user.passwordHash);
  
  if (!isValidPassword) {
    throw new Error('Invalid credentials');
  }
  
  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  return { user, token };
}

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    // SQL Injection vulnerability - directly concatenating user input
    const query = "SELECT * FROM users WHERE email = '" + email + "' AND active = 1";
    const user = await db.query(query);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Check password
    const isValid = await bcrypt.compare(password, user.password_hash);
    
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
}
  `.trim();

  const lines = mockFileContent.split('\n');
  
  // Find the finding for the vulnerable line (line 45 from our mock data)
  const vulnerableFinding = findings.find(f => f.line === 45);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-0 h-auto"
            >
              {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </Button>
            <FileText className="h-4 w-4" />
            <span className="font-mono text-sm">{fileName}</span>
            {findings.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {findings.length} issue{findings.length !== 1 ? 's' : ''}
              </Badge>
            )}
          </div>
          <Button variant="outline" size="sm" asChild>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-3 w-3 mr-1" />
              View on GitHub
            </a>
          </Button>
        </CardTitle>
      </CardHeader>
      
      {isExpanded && (
        <CardContent>
          <div className="space-y-4">
            {/* File Content */}
            <div className="border rounded-md overflow-hidden">
              <div className="bg-muted px-3 py-2 border-b">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono">@@ -1,{lines.length} +1,{lines.length} @@</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-6 text-xs">
                      <Copy className="h-3 w-3 mr-1" />
                      Copy
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 text-xs">
                      Raw
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="bg-card">
                {lines.map((line, index) => {
                  const lineNumber = index + 1;
                  const isVulnerable = vulnerableFinding && lineNumber === vulnerableFinding.line;
                  const isSelected = selectedLines.includes(lineNumber);
                  
                  return (
                    <div key={lineNumber}>
                      <div 
                        className={`flex hover:bg-accent ${
                          isVulnerable ? 'bg-destructive/10 border-l-2 border-l-destructive' : ''
                        } ${isSelected ? 'bg-primary/10' : ''}`}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedLines(prev => prev.filter(l => l !== lineNumber));
                          } else {
                            setSelectedLines(prev => [...prev, lineNumber]);
                          }
                        }}
                      >
                        <div className="flex-shrink-0 w-16 px-2 py-1 text-xs text-muted-foreground text-right select-none border-r">
                          {lineNumber}
                        </div>
                        <div className="flex-1 px-3 py-1 font-mono text-sm">
                          <pre className="whitespace-pre-wrap">{line}</pre>
                        </div>
                        {isVulnerable && (
                          <div className="flex-shrink-0 px-2 py-1">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                          </div>
                        )}
                      </div>
                      
                      {/* Inline Security Comment */}
                      {isVulnerable && vulnerableFinding && (
                        <div className="border-l-2 border-l-destructive bg-destructive/5 p-4 ml-16">
                          <GitHubBotComment 
                            finding={vulnerableFinding}
                            prNumber={142}
                            onViewDetails={() => onViewDetails?.(vulnerableFinding)}
                            onApplyFix={() => {
                              // Auto-fix simulation
                              console.log('Applying auto-fix for:', vulnerableFinding.title);
                            }}
                            onSuppress={() => {
                              // Suppression simulation
                              console.log('Suppressing finding:', vulnerableFinding.title);
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Summary */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{lines.length} lines</span>
                <span>•</span>
                <span>{findings.length} security finding{findings.length !== 1 ? 's' : ''}</span>
                {findings.filter(f => f.autoFixAvailable).length > 0 && (
                  <>
                    <span>•</span>
                    <span className="text-primary">
                      {findings.filter(f => f.autoFixAvailable).length} auto-fix available
                    </span>
                  </>
                )}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <MessageSquare className="h-3 w-3 mr-1" />
                  Add Comment
                </Button>
                {findings.some(f => f.autoFixAvailable) && (
                  <Button size="sm">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Apply All Fixes
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}