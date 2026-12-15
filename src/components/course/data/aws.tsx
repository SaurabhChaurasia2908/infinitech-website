import type { CoursePageContent } from "../types";

export const awsCourse: CoursePageContent = {
  slug: "aws",
  meta: {
    title: "AWS Cloud Course",
    description:
      "Master AWS Cloud with Infinitech Training Institute. Learn core services, networking, storage, compute, and deployment skills for cloud careers.",
    keywords:
      "AWS course, AWS training Mumbai, cloud computing, EC2, S3, Infinitech AWS",
  },
  hero: {
    titleBefore: "Master",
    titleAccent: "AWS Cloud:",
    titleAfter: "Deploy Scalable Apps on Amazon Web Services",
    copy: "Learn core AWS services, cloud architecture, security basics, and hands-on deployment with our AWS Training Course at Infinitech Training Institute. Built for beginners and professionals targeting cloud roles.",
    image: "/images/Course/aws/awsBanner.webp",
    imageAlt: "AWS Cloud course banner with cloud infrastructure visuals",
  },
  overview: {
    subtitle: "Professional AWS Cloud Certification Program",
    body: "Build practical AWS skills from the ground up. Work with compute, storage, networking, IAM, and deployment workflows through guided labs and real cloud project scenarios with mentor support.",
    durationStrong: "35-40 Hours",
    durationNote: " (Flexible weekend/weekday batches)",
    image: "/images/Course/aws/awsFooter.webp",
    imageAlt: "AWS cloud console and infrastructure services",
    tools: [
      { label: "AWS", iconSrc: "/images/Aboutus/stack/hosting.svg" },
      { label: "EC2", iconSrc: "/images/Aboutus/stack/deployment.svg" },
      { label: "S3", iconSrc: "/images/Aboutus/stack/database-design.svg" },
      { label: "IAM", iconSrc: "/images/Aboutus/stack/auth.svg" },
      { label: "VPC", iconSrc: "/images/HomePage/stack/apis.svg" },
      { label: "Linux", iconSrc: "/images/HomePage/stack/nodejs.svg" },
    ],
  },
  curriculum: {
    title: "Course Curriculum",
    subtitle: "Build Strong AWS Skills Through Hands-on Cloud Labs",
    modules: [
      {
        title: "Cloud Fundamentals & AWS Overview",
        topics: [
          "Cloud concepts and service models.",
          "AWS global infrastructure.",
          "Console, CLI and account basics.",
          "Billing awareness and free tier.",
        ],
      },
      {
        title: "Identity & Access Management",
        topics: [
          "IAM users, groups and roles.",
          "Policies and least privilege.",
          "MFA and security best practices.",
          "Cross-account access concepts.",
        ],
      },
      {
        title: "Compute with EC2",
        topics: [
          "Launching and connecting to instances.",
          "Security groups and key pairs.",
          "AMIs, snapshots and volumes.",
          "Auto Scaling basics.",
        ],
      },
      {
        title: "Storage & Databases",
        topics: [
          "S3 buckets, objects and permissions.",
          "EBS vs instance storage.",
          "RDS introduction.",
          "Backup and lifecycle ideas.",
        ],
      },
      {
        title: "Networking Essentials",
        topics: [
          "VPC, subnets and route tables.",
          "Internet and NAT gateways.",
          "Load balancers overview.",
          "DNS with Route 53 basics.",
        ],
      },
      {
        title: "Application Services",
        topics: [
          "Elastic Beanstalk overview.",
          "Lambda introduction.",
          "API Gateway basics.",
          "CloudWatch monitoring.",
        ],
      },
      {
        title: "Deployment & DevOps Touchpoints",
        topics: [
          "Deploying a sample web app.",
          "CI/CD concepts on AWS.",
          "Infrastructure as code intro.",
          "Cost optimization tips.",
        ],
      },
      {
        title: "Projects & Interview Prep",
        topics: [
          "End-to-end cloud project labs.",
          "Architecture diagram practice.",
          "Common AWS interview questions.",
          "Career paths in cloud roles.",
        ],
      },
    ],
    highlights: [
      {
        title: "AWS Fundamentals",
        body: "Learn IAM, EC2, S3, VPC and core cloud architecture concepts.",
        icon: "book",
      },
      {
        title: "Hands-on Cloud Labs",
        body: "Practice real AWS console and CLI workflows with guided labs.",
        icon: "automation",
      },
      {
        title: "Deploy Real Apps",
        body: "Host and monitor applications using practical AWS services.",
        icon: "api",
      },
      {
        title: "Industry Certification",
        body: "Complete labs and receive a professional AWS course certificate.",
        icon: "cert",
      },
    ],
    seatMeta: [
      { label: "Next Batch", value: "22nd January 2027", icon: "calendar" },
      { label: "Course Fee", value: "Shared on counselling · EMI available", icon: "fee" },
      { label: "Duration", value: "35-40 Hours", icon: "clock" },
      { label: "Schedule", value: "Weekday / Weekend", icon: "calendar" },
      { label: "Mode", value: "Online / Offline", icon: "laptop" },
    ],
  },
  training: {
    subtitle:
      "A structured learning path from cloud basics to deployable AWS projects and job readiness.",
    steps: [
      {
        title: "Learn AWS Fundamentals",
        body: "Understand core services, IAM, networking, and cloud architecture.",
      },
      {
        title: "Practice With Labs",
        body: "Strengthen skills through console labs, CLI tasks, and reviews.",
      },
      {
        title: "Build Cloud Projects",
        body: "Deploy real applications with compute, storage, and monitoring.",
      },
      {
        title: "Prepare For Placement",
        body: "Get interview preparation, resume reviews, and career guidance.",
      },
    ],
  },
  enroll: {
    subtitle:
      "Join learners building practical AWS skills for today's cloud job market.",
    audiences: [
      {
        title: "Fresh Graduates",
        body: "Start your cloud career with AWS skills and internship support.",
        image: "/images/HomePage/freshGraduates.webp",
        icon: "backpack",
      },
      {
        title: "IT Professionals",
        body: "Developers and admins moving workloads to AWS cloud.",
        image: "/images/HomePage/workingProfessionals.webp",
        icon: "briefcase",
      },
      {
        title: "Career Switchers",
        body: "Transition into cloud roles with a structured AWS path.",
        image: "/images/HomePage/careerSwitchers.webp",
        icon: "switch",
      },
      {
        title: "Aspiring Engineers",
        body: "Students building cloud labs and deployment experience.",
        image: "/images/HomePage/practicalLearners.webp",
        icon: "graduation",
      },
    ],
  },
  why: {
    sectionId: "why-aws",
    subtitle:
      "Your success is our priority from your first EC2 instance to your first cloud role.",
    points: [
      {
        icon: "award",
        title: "Career-Centric Coaching & Certification",
        body: "AWS mentors review your IAM policy and a deployment log before the course certificate is issued.",
        accent: true,
      },
      {
        icon: "projects",
        title: "Industrial Sponsored Projects",
        body: "Work on real cloud labs that mirror what hiring teams expect from junior AWS practitioners.",
      },
      {
        icon: "briefcase",
        title: "Expert Placement Cell",
        body: "Placement conversations focus on which AWS service you chose and what the monthly cost would be.",
      },
      {
        icon: "sparkles",
        title: "Confidence Building",
        body: "You describe a VPC mistake and how you fixed access, which is a typical cloud-support interview.",
      },
    ],
    image: "/images/Course/aws/awsCert.webp",
    imageAlt: "AWS course certificate of completion",
  },
  footerCta: {
    titleBefore: "Ready to",
    titleAccent: "Cloud",
    titleAfter: "Your Future?",
    body: "Enroll in the AWS Masterclass Today!",
    primaryLabel: "Enroll Now",
    image: "/images/Course/aws/awsCloud.webp",
    imageAlt: "AWS masterclass — cloud infrastructure visuals",
  },
};
