// Mock data for the BlueOptima Code Insights dashboard

export interface SecurityIssue {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  cvss: number;
  type: 'CVE' | 'Secret' | 'SAST' | 'Dependency';
  repository: string;
  file: string;
  line: number;
  description: string;
  remediation: string;
  effort: string;
  effortHours: number;
  status: 'open' | 'in_progress' | 'resolved' | 'suppressed';
  assignedTo: string | null;
  assignedDate: string | null;
  discoveredDate: string;
  dueDate: string | null;
  slaStatus: 'within_sla' | 'approaching_sla' | 'overdue';
  owner: string;
  tags: string[];
  dependsOn?: string[];
  impact: 'low' | 'medium' | 'high' | 'critical';
  exploitability: 'low' | 'medium' | 'high';
  fixComplexity: 'low' | 'medium' | 'high';
}

export const mockSecurityIssues: SecurityIssue[] = [
  {
    id: 'CVE-2024-1234',
    title: 'Critical SQL Injection vulnerability in user-auth module',
    severity: 'critical',
    cvss: 9.8,
    type: 'CVE',
    repository: 'user-service',
    file: 'src/auth/login.js',
    line: 45,
    description: 'Unsanitized user input directly passed to SQL query',
    remediation: 'Use parameterized queries or ORM to prevent SQL injection',
    effort: '2 hours',
    effortHours: 2,
    status: 'open',
    assignedTo: null,
    assignedDate: null,
    discoveredDate: '2024-01-12',
    dueDate: '2024-01-19',
    slaStatus: 'overdue',
    owner: 'Alex Chen',
    tags: ['authentication', 'sql-injection', 'critical'],
    impact: 'critical',
    exploitability: 'high',
    fixComplexity: 'medium'
  },
  {
    id: 'SEC-5678',
    title: 'Hardcoded API key detected in config file',
    severity: 'high',
    cvss: 7.5,
    type: 'Secret',
    repository: 'payment-gateway',
    file: 'config/production.yml',
    line: 23,
    description: 'AWS access key hardcoded in configuration file',
    remediation: 'Move sensitive data to environment variables or secret management service',
    effort: '30 minutes',
    effortHours: 0.5,
    status: 'in_progress',
    assignedTo: 'Alex Chen',
    assignedDate: '2024-01-14',
    discoveredDate: '2024-01-10',
    dueDate: '2024-01-17',
    slaStatus: 'within_sla',
    owner: 'Riley Park',
    tags: ['secrets', 'configuration', 'aws'],
    impact: 'high',
    exploitability: 'medium',
    fixComplexity: 'low'
  },
  {
    id: 'CVE-2024-9101',
    title: 'Cross-Site Scripting (XSS) in user input validation',
    severity: 'high',
    cvss: 8.2,
    type: 'CVE',
    repository: 'frontend-app',
    file: 'src/components/UserProfile.tsx',
    line: 127,
    description: 'User input not properly sanitized before rendering',
    remediation: 'Implement proper input sanitization and output encoding',
    effort: '4 hours',
    effortHours: 4,
    status: 'open',
    assignedTo: 'Jordan Kim',
    assignedDate: '2024-01-15',
    discoveredDate: '2024-01-13',
    dueDate: '2024-01-20',
    slaStatus: 'within_sla',
    owner: 'Sam Davis',
    tags: ['xss', 'frontend', 'user-input'],
    impact: 'high',
    exploitability: 'medium',
    fixComplexity: 'medium'
  },
  {
    id: 'DEP-3456',
    title: 'Vulnerable dependency: lodash@4.17.20',
    severity: 'medium',
    cvss: 5.3,
    type: 'Dependency',
    repository: 'frontend-app',
    file: 'package.json',
    line: 15,
    description: 'Outdated lodash version with known security vulnerabilities',
    remediation: 'Update lodash to version 4.17.21 or higher',
    effort: '1 hour',
    effortHours: 1,
    status: 'open',
    assignedTo: null,
    assignedDate: null,
    discoveredDate: '2024-01-14',
    dueDate: '2024-01-28',
    slaStatus: 'approaching_sla',
    owner: 'Jordan Kim',
    tags: ['dependency', 'lodash', 'npm'],
    impact: 'medium',
    exploitability: 'low',
    fixComplexity: 'low'
  },
  {
    id: 'SAST-7890',
    title: 'Insecure random number generation',
    severity: 'medium',
    cvss: 4.8,
    type: 'SAST',
    repository: 'payment-gateway',
    file: 'src/utils/tokenGenerator.py',
    line: 34,
    description: 'Using Math.random() for security-sensitive operations',
    remediation: 'Use cryptographically secure random number generator',
    effort: '45 minutes',
    effortHours: 0.75,
    status: 'resolved',
    assignedTo: 'Riley Park',
    assignedDate: '2024-01-10',
    discoveredDate: '2024-01-08',
    dueDate: '2024-01-15',
    slaStatus: 'within_sla',
    owner: 'Riley Park',
    tags: ['cryptography', 'random', 'tokens'],
    impact: 'medium',
    exploitability: 'low',
    fixComplexity: 'low'
  },
  {
    id: 'SEC-2468',
    title: 'Private key exposed in repository',
    severity: 'critical',
    cvss: 9.1,
    type: 'Secret',
    repository: 'api-gateway',
    file: 'certs/private.key',
    line: 1,
    description: 'Private key file committed to version control',
    remediation: 'Remove from repository, regenerate keys, use secret management',
    effort: '3 hours',
    effortHours: 3,
    status: 'open',
    assignedTo: null,
    assignedDate: null,
    discoveredDate: '2024-01-15',
    dueDate: '2024-01-16',
    slaStatus: 'overdue',
    owner: 'Jordan Kim',
    tags: ['private-key', 'secrets', 'critical'],
    impact: 'critical',
    exploitability: 'high',
    fixComplexity: 'high'
  }
];

export const mockVulnerabilities = mockSecurityIssues;

export const mockRepositories = [
  {
    name: 'user-service',
    language: 'JavaScript',
    lastScan: '2024-01-15T10:30:00Z',
    critical: 3,
    high: 8,
    medium: 12,
    low: 5,
    trend: 'up',
    contributors: ['Alex Chen', 'Jordan Kim', 'Sam Davis'],
    branches: 15,
    size: '2.3 MB'
  },
  {
    name: 'payment-gateway',
    language: 'Python',
    lastScan: '2024-01-15T09:15:00Z',
    critical: 1,
    high: 4,
    medium: 7,
    low: 3,
    trend: 'down',
    contributors: ['Riley Park', 'Alex Chen'],
    branches: 8,
    size: '1.8 MB'
  },
  {
    name: 'frontend-app',
    language: 'TypeScript',
    lastScan: '2024-01-15T11:00:00Z',
    critical: 0,
    high: 2,
    medium: 15,
    low: 8,
    trend: 'stable',
    contributors: ['Sam Davis', 'Jordan Kim', 'Riley Park'],
    branches: 22,
    size: '5.1 MB'
  }
];

export const mockTeamMembers = [
  {
    id: '1',
    name: 'Alex Chen',
    email: 'alex.chen@blueoptima.com',
    role: 'Senior Frontend Developer',
    avatar: 'AC',
    team: 'Frontend Team',
    openIssues: 12,
    fixedThisWeek: 8,
    avgFixTime: '1.2h',
    securityScore: 87,
    repositories: ['user-service', 'frontend-app'],
    lastActive: '2024-01-15T12:00:00Z'
  },
  {
    id: '2',
    name: 'Jordan Kim',
    email: 'jordan.kim@blueoptima.com',
    role: 'Backend Developer',
    avatar: 'JK',
    team: 'Backend Team',
    openIssues: 8,
    fixedThisWeek: 12,
    avgFixTime: '0.9h',
    securityScore: 92,
    repositories: ['payment-gateway', 'api-gateway'],
    lastActive: '2024-01-15T11:45:00Z'
  }
];

export const mockPipelineData = [
  {
    id: 'run-123',
    pipeline: 'user-service/main',
    status: 'passed',
    duration: '3m 42s',
    timestamp: '2024-01-15T12:00:00Z',
    findings: 2,
    blocked: false,
    triggeredBy: 'Alex Chen',
    commit: 'a1b2c3d'
  },
  {
    id: 'run-124',
    pipeline: 'payment-gateway/develop',
    status: 'failed',
    duration: '1m 15s',
    timestamp: '2024-01-15T11:30:00Z',
    findings: 8,
    blocked: true,
    triggeredBy: 'Jordan Kim',
    commit: 'e4f5g6h'
  }
];

export const mockComplianceData = [
  {
    framework: 'SOC 2 Type II',
    status: 'compliant',
    lastAudit: '2023-12-15',
    nextAudit: '2024-06-15',
    findings: 0,
    score: 98,
    requirements: 64,
    implemented: 64
  },
  {
    framework: 'ISO 27001',
    status: 'compliant',
    lastAudit: '2023-11-20',
    nextAudit: '2024-08-20',
    findings: 2,
    score: 94,
    requirements: 114,
    implemented: 112
  },
  {
    framework: 'PCI DSS',
    status: 'action_required',
    lastAudit: '2023-10-10',
    nextAudit: '2024-04-10',
    findings: 5,
    score: 87,
    requirements: 12,
    implemented: 10
  }
];

// GitHub PR and Security Integration Data
export interface GitHubPR {
  id: string;
  number: number;
  title: string;
  author: string;
  branch: string;
  repository: string;
  status: 'open' | 'merged' | 'closed';
  securityStatus: 'pending' | 'scanning' | 'passed' | 'failed' | 'blocked';
  securityFindings: SecurityFinding[];
  createdAt: string;
  updatedAt: string;
  url: string;
  changedFiles: string[];
  additions: number;
  deletions: number;
  commitSha: string;
}

export interface SecurityFinding {
  id: string;
  type: 'CVE' | 'Secret' | 'SAST' | 'Dependency';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  file: string;
  line: number;
  column?: number;
  rule: string;
  suggestion: string;
  autoFixAvailable: boolean;
  autoFixCode?: string;
  effort: string;
  cvss?: number;
  cwe?: string;
  status: 'active' | 'suppressed' | 'fixed' | 'false_positive';
  suppressionReason?: string;
  suppressedBy?: string;
  suppressedAt?: string;
  fixedAt?: string;
}

export const mockGitHubPRs: GitHubPR[] = [
  {
    id: 'pr-1',
    number: 142,
    title: 'feat: Add user authentication system',
    author: 'Alex Chen',
    branch: 'feature/auth-system',
    repository: 'user-service',
    status: 'open',
    securityStatus: 'failed',
    securityFindings: [
      {
        id: 'finding-1',
        type: 'CVE',
        severity: 'critical',
        title: 'SQL Injection vulnerability in login endpoint',
        description: 'Direct string concatenation in SQL query allows injection attacks',
        file: 'src/auth/login.js',
        line: 45,
        column: 23,
        rule: 'security/detect-sql-injection',
        suggestion: 'Use parameterized queries or prepared statements',
        autoFixAvailable: true,
        autoFixCode: `// Replace this:\nconst query = "SELECT * FROM users WHERE email = '" + email + "'";\n\n// With this:\nconst query = "SELECT * FROM users WHERE email = ?";\ndb.query(query, [email], callback);`,
        effort: '15 minutes',
        cvss: 9.8,
        cwe: 'CWE-89',
        status: 'active'
      },
      {
        id: 'finding-2',
        type: 'Secret',
        severity: 'high',
        title: 'Hardcoded database password',
        description: 'Database password found in source code',
        file: 'src/config/database.js',
        line: 12,
        rule: 'secret-detection/hardcoded-password',
        suggestion: 'Move password to environment variable',
        autoFixAvailable: true,
        autoFixCode: `// Replace this:\nconst password = "mySecretPassword123";\n\n// With this:\nconst password = process.env.DB_PASSWORD;`,
        effort: '5 minutes',
        status: 'active'
      }
    ],
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T14:20:00Z',
    url: 'https://github.com/blueoptima/user-service/pull/142',
    changedFiles: ['src/auth/login.js', 'src/config/database.js', 'tests/auth.test.js'],
    additions: 156,
    deletions: 23,
    commitSha: 'a1b2c3d4e5f6'
  },
  {
    id: 'pr-2',
    number: 138,
    title: 'fix: Update dependencies to latest versions',
    author: 'Jordan Kim',
    branch: 'chore/update-deps',
    repository: 'frontend-app',
    status: 'open',
    securityStatus: 'passed',
    securityFindings: [],
    createdAt: '2024-01-14T16:45:00Z',
    updatedAt: '2024-01-15T09:15:00Z',
    url: 'https://github.com/blueoptima/frontend-app/pull/138',
    changedFiles: ['package.json', 'package-lock.json'],
    additions: 45,
    deletions: 67,
    commitSha: 'f6e5d4c3b2a1'
  },
  {
    id: 'pr-3',
    number: 89,
    title: 'feat: Implement payment processing module',
    author: 'Riley Park',
    branch: 'feature/payments',
    repository: 'payment-gateway',
    status: 'open',
    securityStatus: 'scanning',
    securityFindings: [
      {
        id: 'finding-3',
        type: 'SAST',
        severity: 'medium',
        title: 'Weak random number generation',
        description: 'Using Math.random() for security-sensitive token generation',
        file: 'src/utils/tokenGenerator.js',
        line: 28,
        rule: 'security/weak-random',
        suggestion: 'Use crypto.randomBytes() for cryptographically secure random numbers',
        autoFixAvailable: true,
        autoFixCode: `// Replace this:\nconst token = Math.random().toString(36);\n\n// With this:\nconst crypto = require('crypto');\nconst token = crypto.randomBytes(16).toString('hex');`,
        effort: '10 minutes',
        status: 'active'
      }
    ],
    createdAt: '2024-01-13T11:20:00Z',
    updatedAt: '2024-01-15T13:45:00Z',
    url: 'https://github.com/blueoptima/payment-gateway/pull/89',
    changedFiles: ['src/payment.js', 'src/utils/tokenGenerator.js', 'src/validation.js'],
    additions: 289,
    deletions: 12,
    commitSha: 'b2a1f6e5d4c3'
  }
];

export interface GitHubNotification {
  id: string;
  type: 'security_finding' | 'scan_complete' | 'fix_suggestion' | 'pr_blocked';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  prId: string;
  timestamp: string;
  actionRequired: boolean;
  actionText?: string;
  actionUrl?: string;
}

export const mockGitHubNotifications: GitHubNotification[] = [
  {
    id: 'notif-1',
    type: 'security_finding',
    title: 'Critical security issue found in PR #142',
    message: 'SQL injection vulnerability detected in authentication module',
    priority: 'critical',
    prId: 'pr-1',
    timestamp: '2024-01-15T14:20:00Z',
    actionRequired: true,
    actionText: 'Fix Now',
    actionUrl: 'https://github.com/blueoptima/user-service/pull/142#discussion_r1234567'
  },
  {
    id: 'notif-2',
    type: 'scan_complete',
    title: 'Security scan completed for PR #138',
    message: 'No security issues found. PR is ready for review.',
    priority: 'low',
    prId: 'pr-2',
    timestamp: '2024-01-15T09:15:00Z',
    actionRequired: false
  },
  {
    id: 'notif-3',
    type: 'pr_blocked',
    title: 'PR #142 blocked due to security issues',
    message: 'Critical security findings must be resolved before merge',
    priority: 'high',
    prId: 'pr-1',
    timestamp: '2024-01-15T14:25:00Z',
    actionRequired: true,
    actionText: 'View Issues',
    actionUrl: 'https://github.com/blueoptima/user-service/pull/142'
  }
];