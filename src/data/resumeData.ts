export const PROFILE = {
  name: 'Arulnambi M',
  role: 'Junior AWS DevOps & Cloud Engineer',
  location: 'Puducherry, India',
  phone: '9345061584',
  phoneFormatted: '+91 93450 61584',
  email: 'arulnambi186@gmail.com',
  linkedinLabel: 'linkedin.com/in/arulnambi18',
  linkedinUrl: 'https://linkedin.com/in/arulnambi18',
  portraitSrc: '/assets/aistudio/Gemini_Generated_Image_3b163fd769c8075e_77b2e19d.png',
  resumePdfSrc: '/assets/aistudio/Arulnambi_M_-_AWS_DevOps_Engineer_Resume__1__db73dfa8.pdf',
  summary:
    'Junior AWS DevOps Engineer with hands-on experience in AWS cloud infrastructure, Linux administration, Docker containerization, CI/CD pipelines, and configuration management. Skilled in deploying and securing containerized applications on Amazon ECS (Fargate), Amazon RDS, and custom VPC architectures, with practical exposure to Jenkins, Ansible, Puppet, Kubernetes, and Terraform fundamentals. Focused on reliable cloud deployment, monitoring, and troubleshooting.',
};

export const PROOF_METRICS = [
  {
    value: '19',
    label: 'AWS Services Practiced',
    detail: 'ECS Fargate, VPC, RDS, IAM, Lambda & more',
  },
  {
    value: 'Multi-AZ',
    label: 'TechCart VPC Design',
    detail: 'Public & private subnets across Availability Zones',
  },
  {
    value: '7.32',
    label: 'B.Tech Computer Science & Engineering',
    detail: 'Rajiv Gandhi College of Engineering & Tech',
  },
  {
    value: 'IAMTECHNI',
    label: 'Verified Cloud Internship',
    detail: 'Credential ID: IAMT-PRO-2026-7G34A',
  },
];

export const MARQUEE_ITEMS = [
  'Amazon ECS Fargate',
  'Custom VPC Architecture',
  'Docker & Amazon ECR',
  'Amazon RDS MySQL',
  'SQS & Lambda Events',
  'Jenkins & GitHub Actions',
  'Kubernetes & Ansible',
  'CloudWatch & CloudTrail',
  'IAM, KMS & Secrets Manager',
  'Linux & Nginx Administration',
  'UI/UX & Digital Product Design',
];

export interface ArchitectureNode {
  id: string;
  title: string;
  shortLabel: string;
  tier: 'edge' | 'app' | 'data' | 'async' | 'security';
  subnetLabel: string;
  services: string[];
  summary: string;
  implementation: string;
  positionClass: string;
}

export const TECHCART_NODES: ArchitectureNode[] = [
  {
    id: 'edge-ingress',
    title: 'Edge Routing & Load Balancing',
    shortLabel: 'Route 53 & ALB',
    tier: 'edge',
    subnetLabel: 'Public Subnet · Internet Gateway',
    services: ['Amazon Route 53', 'Application Load Balancer', 'Internet Gateway', 'Nginx Frontend'],
    summary:
      'Routes public e-commerce traffic through DNS and distributes HTTPS requests across containerized web targets.',
    implementation:
      'Configured custom Amazon VPC route tables, Internet Gateway, and public subnet security groups fronting the Dockerized Nginx frontend.',
    positionClass: 'left-[34px] top-[52px] w-[190px] h-[82px]',
  },
  {
    id: 'ecs-fargate',
    title: 'Containerized Compute Tier',
    shortLabel: 'ECS Fargate & ECR',
    tier: 'app',
    subnetLabel: 'Private Subnet · Multi-AZ',
    services: ['Amazon ECS (Fargate)', 'Amazon ECR', 'AWS Cloud Map', 'Service Connect', 'Docker'],
    summary:
      'Runs serverless frontend and backend Docker containers with automated service discovery and internal networking.',
    implementation:
      'Containerized the Nginx frontend and backend application with Docker, pushed versioned images to Amazon ECR, and deployed services on Amazon ECS Fargate with Cloud Map and Service Connect.',
    positionClass: 'left-[34px] bottom-[44px] w-[148px] h-[108px]',
  },
  {
    id: 'rds-mysql',
    title: 'Isolated Relational Data Tier',
    shortLabel: 'Amazon RDS MySQL',
    tier: 'data',
    subnetLabel: 'Private Subnet · Restricted SG',
    services: ['Amazon RDS (MySQL)', 'Private Subnets', 'Security Groups', 'Secrets Manager'],
    summary:
      'Persists transactional e-commerce inventory and order records in network-isolated private subnets.',
    implementation:
      'Hosted Amazon RDS (MySQL) inside private subnets across Availability Zones with strict Security Group ingress rules and encrypted credentials managed via AWS Secrets Manager and KMS.',
    positionClass: 'left-[196px] bottom-[44px] w-[124px] h-[108px]',
  },
  {
    id: 'async-pipeline',
    title: 'Asynchronous Order Fulfilment',
    shortLabel: 'SQS → Lambda → SNS',
    tier: 'async',
    subnetLabel: 'Event-Driven Messaging Plane',
    services: ['Amazon SQS', 'AWS Lambda', 'Amazon SNS'],
    summary:
      'Decouples checkout from downstream order fulfilment and dispatches real-time customer email notifications.',
    implementation:
      'Implemented asynchronous order-event queuing with Amazon SQS, serverless event processing via AWS Lambda, and automated email notifications using Amazon SNS.',
    positionClass: 'right-[34px] top-[52px] w-[212px] h-[82px]',
  },
  {
    id: 'security-audit',
    title: 'Security, Encryption & Auditing',
    shortLabel: 'IAM · KMS · CloudWatch',
    tier: 'security',
    subnetLabel: 'Governance & Observability Plane',
    services: ['AWS IAM', 'Secrets Manager', 'AWS KMS', 'CloudWatch', 'CloudTrail'],
    summary:
      'Enforces least-privilege access, encryption at rest, centralized metrics/alarms, and full API audit trails.',
    implementation:
      'Secured credentials and encryption through IAM roles, AWS Secrets Manager, and AWS KMS while configuring CloudWatch logs/alarms and CloudTrail auditing.',
    positionClass: 'right-[20px] bottom-[44px] w-[152px] h-[108px]',
  },
];

export const TECHCART_HIGHLIGHTS = [
  'Containerized the Nginx frontend and backend application using Docker, pushed images to Amazon ECR, and deployed services on Amazon ECS (AWS Fargate) with AWS Cloud Map and Service Connect.',
  'Architected a dedicated Amazon VPC with public and private subnets across Availability Zones, Internet Gateway, route tables, and security groups, hosting the Amazon RDS (MySQL) database in private subnets.',
  'Implemented asynchronous order-event processing using Amazon SQS, AWS Lambda, and Amazon SNS email notifications, and secured credentials and encryption via IAM roles, AWS Secrets Manager, and AWS KMS.',
  'Configured Amazon CloudWatch logs/alarms and AWS CloudTrail for auditing; practiced backend deployment on Elastic Beanstalk, server configuration with Ansible, and local Kubernetes orchestration using Kind.',
];

export const TECHCART_STACK = [
  'ECS Fargate',
  'Amazon ECR',
  'Amazon RDS (MySQL)',
  'Amazon VPC',
  'Application Load Balancer',
  'Route 53',
  'Amazon SQS',
  'AWS Lambda',
  'Amazon SNS',
  'IAM & KMS',
  'Secrets Manager',
  'CloudWatch & CloudTrail',
  'Elastic Beanstalk',
  'Docker',
  'Nginx',
  'Ansible',
  'Kubernetes (Kind)',
];

export interface SkillDomain {
  id: 'aws' | 'devops' | 'os' | 'networking' | 'uiux';
  index: string;
  title: string;
  subtitle: string;
  count: number;
  spanClass: string;
  skills: string[];
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'aws',
    index: '01.',
    title: 'AWS Cloud Services',
    subtitle: 'Compute, networking, serverless events, security, and observability',
    count: 19,
    spanClass: 'lg:col-span-7',
    skills: [
      'EC2',
      'S3',
      'VPC',
      'IAM',
      'RDS (MySQL)',
      'ECS (Fargate)',
      'ECR',
      'Lambda',
      'Route 53',
      'CloudFront',
      'Application Load Balancer (ALB)',
      'Auto Scaling',
      'SQS',
      'SNS',
      'Elastic Beanstalk',
      'Secrets Manager',
      'KMS',
      'CloudWatch',
      'CloudTrail',
    ],
  },
  {
    id: 'devops',
    index: '02.',
    title: 'DevOps, CI/CD & Automation',
    subtitle: 'Containers, orchestration, pipelines, and configuration management',
    count: 10,
    spanClass: 'lg:col-span-5',
    skills: [
      'Docker',
      'Kubernetes (Kind, Deployments, Services, Ingress)',
      'Jenkins',
      'GitHub Actions',
      'Ansible',
      'Puppet',
      'Terraform (Fundamentals)',
      'Git',
      'GitHub',
    ],
  },
  {
    id: 'os',
    index: '03.',
    title: 'Operating Systems, Scripting & Web',
    subtitle: 'Linux server administration, shell automation, and web/database runtimes',
    count: 5,
    spanClass: 'lg:col-span-4',
    skills: [
      'Linux (Ubuntu, Amazon Linux)',
      'Bash Scripting',
      'Python (Fundamentals)',
      'Nginx',
      'MySQL',
    ],
  },
  {
    id: 'networking',
    index: '04.',
    title: 'Networking, Security & Monitoring',
    subtitle: 'Subnet isolation, least-privilege IAM, DNS routing, and cloud telemetry',
    count: 9,
    spanClass: 'lg:col-span-4',
    skills: [
      'VPC',
      'Public/Private Subnets',
      'Route Tables',
      'Security Groups',
      'IAM Roles & Policies',
      'DNS',
      'TCP/IP',
      'HTTP/HTTPS',
      'CloudWatch Logs, Metrics & Alarms',
    ],
  },
  {
    id: 'uiux',
    index: '05.',
    title: 'UI/UX & Visual Product Design',
    subtitle: 'User-centered interfaces, visual systems, and digital product layouts',
    count: 6,
    spanClass: 'lg:col-span-4',
    skills: [
      'User Interface Design',
      'User Experience Principles',
      'Visual Design',
      'Digital Product Design',
      'User-Centered Design',
      'Usability & Visual Consistency',
    ],
  },
];

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  employmentType?: string;
  period?: string;
  startDateNote?: string;
  location?: string;
  program?: string;
  credentialId?: string;
  summary?: string;
  bullets: string[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'digicherry',
    index: '01.',
    role: 'UI/UX Designer Intern',
    organization: 'Digicherry Private Limited',
    employmentType: 'Internship',
    period: 'Mar 2026 – Present',
    startDateNote: 'Since March 09, 2026',
    location: 'Puducherry, India · On-site',
    program: 'Puducherry Digital Internship Program',
    summary:
      'Currently working as a UI/UX Designer Intern at Digicherry through the Digital Internship Program, gaining hands-on experience in user interface design, user experience principles, visual design, and digital product design.',
    bullets: [
      'Designed user interfaces and visual layouts for digital products.',
      'Created and refined UI/UX designs based on project requirements.',
      'Applied user-centered design principles to improve usability and visual consistency.',
      'Worked with design tools and collaborated on digital design projects.',
      'Gained practical experience working in a professional company environment.',
    ],
  },
  {
    id: 'fita',
    index: '02.',
    role: 'AWS DevOps Trainee',
    organization: 'FITA Academy',
    bullets: [
      'Built and managed AWS infrastructure including custom VPCs, subnets, security groups, IAM policies, EC2 instances, S3 buckets, RDS databases, Route 53, and Load Balancers.',
      'Deployed and configured Nginx web servers on EC2, performing Linux system administration, service management, and troubleshooting.',
      'Practiced CI/CD automation with Jenkins, containerization with Docker, configuration management, CloudWatch monitoring/alarms, and Terraform fundamentals through hands-on labs.',
    ],
  },
  {
    id: 'iamtechni',
    index: '03.',
    role: 'DevOps & Cloud Engineering Intern',
    organization: 'IAMTECHNI',
    employmentType: 'Internship',
    period: 'Nov 2026 – Dec 2026',
    credentialId: 'IAMT-PRO-2026-7G34A',
    bullets: [
      'Completed a 1-month Professional Internship focused on real-world DevOps and Cloud Engineering workflows (Credential ID: IAMT-PRO-2026-7G34A).',
      'Worked across core DevOps and cloud areas including AWS, Linux administration, Docker, Kubernetes, Jenkins, CI/CD pipelines, Ansible, Puppet, MySQL, and Git/GitHub version control.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
  institution: 'Rajiv Gandhi College of Engineering and Technology',
  period: '2021 – 2025',
  location: 'Puducherry',
  cgpa: '7.32',
};

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  statusLine: string;
  credentialId?: string;
  backSummary: string;
  coveredAreas: string[];
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-digicherry',
    title: 'Puducherry Digital Internship Program — UI/UX Designer',
    issuer: 'Digicherry Private Limited',
    statusLine: 'Mar 2026 – Present · Puducherry, India (On-site)',
    backSummary:
      'Active on-site UI/UX Design internship focused on digital product interfaces, user-centered design principles, visual layouts, and cross-functional collaboration.',
    coveredAreas: ['UI/UX Design', 'Visual Layouts', 'User-Centered Design', 'Visual Consistency', 'Digital Product Design'],
  },
  {
    id: 'cert-fita',
    title: 'Advanced AWS with DevOps',
    issuer: 'FITA Academy',
    statusLine: 'Hands-On Cloud & DevOps Track',
    backSummary:
      'Intensive practical training focused on custom VPC networking, EC2/Nginx administration, CloudWatch observability, and Terraform fundamentals.',
    coveredAreas: ['Custom VPC & Subnets', 'IAM & Security Groups', 'EC2, S3 & RDS', 'Jenkins & Docker', 'Terraform Basics'],
  },
  {
    id: 'cert-iamtechni',
    title: 'Professional Internship in DevOps & Cloud Engineering',
    issuer: 'IAMTECHNI',
    statusLine: 'Issued Dec 2026 · ID: IAMT-PRO-2026-7G34A',
    credentialId: 'IAMT-PRO-2026-7G34A',
    backSummary:
      'Verified 1-month hands-on internship covering end-to-end cloud infrastructure provisioning, containerization, and CI/CD automation.',
    coveredAreas: ['AWS Cloud', 'Docker & Kubernetes', 'Jenkins CI/CD', 'Ansible & Puppet', 'Linux & MySQL'],
  },
];
