// Mock data for the BlueOptima Code Insights dashboard
export const mockVulnerabilities = [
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
    status: 'open',
    assignedTo: 'Alex Chen',
    assignedDate: '2024-01-15',
    discoveredDate: '2024-01-12'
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
    status: 'in_progress',
    assignedTo: 'Alex Chen',
    assignedDate: '2024-01-14',
    discoveredDate: '2024-01-10'
  }
];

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