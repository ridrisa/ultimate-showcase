import { Project } from '@/types/project'

export const PROJECTS: Project[] = [
  {
    id: 'barq-sla',
    name: 'BARQ — SLA Tracking',
    tagline: 'Real-time SLA monitoring and breach prevention system',
    description: 'Advanced SLA tracking system with order-level timers, automated breach handlers, and intelligent escalation workflows for logistics operations.',
    status: 'In Progress',
    owner: 'Ops Platform',
    tags: ['Logistics', 'SLA', 'Merchant Portal'],
    updated: '2024-01-15',
    category: 'Operations & Logistics',
    features: [
      'Real-time order tracking with countdown timers',
      'Automated breach detection and alerts',
      'Intelligent escalation workflows',
      'Performance analytics dashboard',
      'Multi-channel notification system'
    ],
    prd: `# BARQ SLA Tracking System

## Executive Summary
A comprehensive SLA management platform designed to monitor, predict, and prevent service level breaches in real-time.

## Problem Statement
Current logistics operations lack real-time visibility into SLA performance, resulting in:
- 15% average breach rate
- Delayed issue resolution
- Poor merchant satisfaction scores

## Solution
### Core Features
1. **Real-time Monitoring**
   - Order-level countdown timers
   - Live status updates
   - Predictive breach alerts

2. **Automated Actions**
   - Smart escalation chains
   - Auto-assignment to resolution teams
   - Breach prevention workflows

3. **Analytics & Insights**
   - Performance trends
   - Root cause analysis
   - Predictive modeling

## Technical Architecture
- **Backend**: Node.js with Express, PostgreSQL
- **Frontend**: React with real-time WebSocket updates
- **Infrastructure**: Kubernetes on GCP
- **Monitoring**: Prometheus + Grafana

## Success Metrics
- Reduce breach rate from 15% to < 5%
- Improve resolution time by 40%
- Achieve 95% merchant satisfaction`,
    demoUrl: 'https://demo.barq-sla.com'
  },
  {
    id: 'science-factory',
    name: 'Science Factory — Workshop OS',
    tagline: 'Complete edutainment workshop management platform',
    description: 'Comprehensive workshop management system with bilingual support, multi-tenant architecture, and advanced booking analytics for educational entertainment.',
    status: 'Live',
    owner: 'Science Factory',
    tags: ['Education', 'CMS', 'Multi-tenant', 'Bilingual'],
    updated: '2024-01-18',
    category: 'Education & Learning',
    features: [
      '234+ interactive STEM workshops',
      'Bilingual content management (AR/EN)',
      'Advanced booking and scheduling system',
      'Real-time capacity management',
      'Analytics and reporting dashboard',
      'Instructor portal and resources'
    ],
    prd: `# Science Factory Workshop OS

## Vision
Transform STEM education through interactive, hands-on workshops that inspire curiosity and innovation in young minds.

## Platform Overview
### Core Modules

1. **Workshop Management**
   - 234+ unique workshop templates
   - Age-appropriate content (4-18 years)
   - Bilingual support (Arabic/English)
   - Interactive experiment guides

2. **Booking System**
   - Real-time availability
   - Group and individual bookings
   - School integration portal
   - Payment processing

3. **Instructor Tools**
   - Digital lesson plans
   - Student progress tracking
   - Resource management
   - Performance analytics

4. **Parent/School Portal**
   - Booking management
   - Progress reports
   - Event notifications
   - Feedback system

## Technical Implementation
- **Architecture**: Microservices with event-driven design
- **Stack**: Next.js, Node.js, MongoDB, Redis
- **Deployment**: Vercel + AWS Lambda
- **Localization**: i18next with RTL support

## Impact Metrics
- 50,000+ students engaged annually
- 98% satisfaction rate
- 450+ schools partnered
- 15 locations across region`,
    demoUrl: 'https://demo.sciencefactory.edu'
  },
  {
    id: 'neura-analytics',
    name: 'NEURA — Merchant Analytics',
    tagline: 'AI-powered insights and predictive analytics platform',
    description: 'Machine learning-driven analytics platform providing merchants with actionable insights, demand forecasting, and anomaly detection.',
    status: 'Design',
    owner: 'Data Platform',
    tags: ['AI/ML', 'Analytics', 'Forecasting', 'BigData'],
    updated: '2024-01-20',
    category: 'Data & Analytics',
    features: [
      'ML-powered demand forecasting',
      'Real-time anomaly detection',
      'Customer cohort analysis',
      'Revenue optimization insights',
      'Automated reporting and alerts',
      'Custom dashboard builder'
    ],
    prd: `# NEURA Merchant Analytics Platform

## Mission
Empower merchants with AI-driven insights to optimize operations, predict demand, and maximize revenue.

## Core Capabilities

### 1. Predictive Analytics
- **Demand Forecasting**: 95% accuracy rate
- **Revenue Prediction**: Daily, weekly, monthly projections
- **Inventory Optimization**: Stock level recommendations

### 2. Anomaly Detection
- Real-time transaction monitoring
- Fraud pattern recognition
- Performance deviation alerts
- System health monitoring

### 3. Customer Intelligence
- Behavioral segmentation
- Lifetime value prediction
- Churn risk scoring
- Personalization recommendations

### 4. Operational Insights
- Peak time analysis
- Resource utilization
- Cost optimization opportunities
- Competitive benchmarking

## Technology Stack
- **ML Pipeline**: TensorFlow, PyTorch, Scikit-learn
- **Data Processing**: Apache Spark, Kafka
- **Storage**: BigQuery, Elasticsearch
- **API Layer**: GraphQL with Apollo Server
- **Visualization**: D3.js, Apache Superset

## Expected Outcomes
- 30% improvement in demand forecast accuracy
- 25% reduction in stockouts
- 20% increase in customer retention
- 15% boost in average order value`
  },
  {
    id: 'lumen-connect',
    name: 'Lumen Connect — Field Ops',
    tagline: 'AR-powered field operations and workforce enablement',
    description: 'Augmented reality platform for field technicians with guided workflows, offline capabilities, and real-time collaboration tools.',
    status: 'In Pilot',
    owner: 'Field Enablement',
    tags: ['AR', 'Mobile', 'Offline-First', 'IoT'],
    updated: '2024-01-22',
    category: 'Field Operations',
    features: [
      'AR-guided repair procedures',
      'Offline mode with smart sync',
      'Real-time expert assistance',
      'IoT sensor integration',
      'Digital work orders',
      'Performance analytics'
    ],
    prd: `# Lumen Connect Field Operations Platform

## Vision
Transform field operations through augmented reality and intelligent workflow automation.

## Product Overview

### AR Capabilities
1. **Visual Guidance**
   - 3D overlay instructions
   - Component recognition
   - Step-by-step procedures
   - Safety warnings

2. **Remote Assistance**
   - Live video support
   - Screen annotation
   - Expert collaboration
   - Knowledge capture

### Workflow Features
- Dynamic checklists
- Smart form filling
- Photo/video documentation
- Digital signatures
- Parts inventory lookup

### Offline Functionality
- Full feature access offline
- Intelligent data sync
- Conflict resolution
- Priority queue management

## Technical Architecture
- **Mobile**: React Native with AR Core/Kit
- **Backend**: Golang microservices
- **Sync Engine**: CouchDB with PouchDB
- **IoT Integration**: MQTT protocol
- **Media Storage**: S3 with CloudFront

## Success Metrics
- 40% reduction in repair time
- 60% decrease in repeat visits
- 85% first-time fix rate
- 95% technician adoption rate`,
    demoUrl: 'https://demo.lumen-connect.tech'
  }
]