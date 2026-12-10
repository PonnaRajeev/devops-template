---
document: Architecture Diagrams Master Catalog
repository: devops-template
source-of-truth: .github/context/digital-twin.md
---

# Architecture Diagrams Catalog: devops-template

This document compiles the visual architecture models for `devops-template`, generated from verified repository evidence.

## 1. System Architecture Diagram
```mermaid
graph TD
    subgraph Client Tier
        User[Browser Client]
    end

    subgraph Perimeter / Ingress
        Ingress[Edge Ingress / Reverse Proxy]
    end

    subgraph Kubernetes Workload
        Service[ClusterIP Service]
        subgraph Pods [Application Pod Replicas]
            Pod1[App Container 1]
            Pod2[App Container 2]
        end
        Config[ConfigMap / Dynamic Config]
    end

    subgraph Monitoring & Ops
        Kubelet[Kubelet Health Probes]
        Harness[Harness CD / CI Runner]
    end

    User -->|HTTPS 443| Ingress
    Ingress -->|HTTP 80| Service
    Service --> Pod1
    Service --> Pod2
    Config -.->|Injects Config| Pod1
    Config -.->|Injects Config| Pod2
    Kubelet -->|GET /api/health| Pod1
    Harness -->|Deploys & Verifies| Service

```

## 2. Deployment Topology Diagram
```mermaid
graph LR
    subgraph CI Pipeline
        Build[Build & Lint] --> Test[Automated Tests]
        Test --> Security[Trivy & Policy Scans]
        Security --> Publish[Publish OCI Container]
    end

    subgraph CD Pipeline
        Publish --> Dev[Deploy to Dev]
        Dev --> DevVerify[Verify Health Probe]
        DevVerify --> Staging[Deploy to Staging]
        Staging --> StagingVerify[E2E & Health Verification]
        StagingVerify --> Gate{Platform Lead Approval Gate}
        Gate -->|Approved| Prod[Rolling Deployment to Prod]
        Gate -->|Rejected| Terminate[Halt Pipeline]
        Prod --> ProdVerify{Health Checks OK?}
        ProdVerify -->|Yes| Success[Deployment Complete]
        ProdVerify -->|No| Rollback[Automated Rollback Triggered]
    end

```

## 3. Network Topology Diagram
```mermaid
graph TB
    Internet((External Traffic)) -->|TLS 1.3 / Port 443| Ingress[Ingress Gateway]
    
    subgraph DMZ / Perimeter
        Ingress
    end

    subgraph Internal VPC / Cluster Network
        Ingress -->|Virtual IP| ClusterService[Kubernetes Service VIP]
        ClusterService -->|TCP Traffic| PodInstances[Application Pods]
    end

    subgraph Egress Boundaries
        PodInstances -->|HTTPS / Pinned Certs| ContainerRegistry[Container Registry]
        PodInstances -->|Restricted API Calls| ExternalAPIs[External API Services]
    end

```

## 4. Data Flow Sequence Diagram
```mermaid
sequenceDiagram
    autonumber
    actor Client as User / Client
    participant Ingress as Ingress Controller
    participant Service as ClusterIP Service
    participant App as Application Pod
    participant Health as Health Monitor

    Client->>Ingress: HTTPS GET / (Request)
    Ingress->>Service: Forward request (Internal VIP)
    Service->>App: Route to healthy pod instance
    App-->>Client: Return HTML / JS / JSON response

    loop Every 10s Health Probe
        Health->>App: GET /api/health
        App-->>Health: 200 OK { status: "ok" }
    end

```

## 5. Service Dependencies Diagram
```mermaid
graph TD
    App[devops-template Core Service]

    subgraph Runtime Dependencies
        RuntimeLibs[Native Runtime Libraries]
    end

    subgraph Platform Infrastructure
        K8s[Kubernetes Orchestrator]
        OCI[OCI Container Registry]
        Pipelines[CI/CD Pipelines]
    end

    App --> RuntimeLibs
    App -.-> K8s
    App -.-> OCI
    App -.-> Pipelines

```

## 6. Workflow Orchestration Diagram
```mermaid
stateDiagram-v2
    [*] --> PlanState: /plan
    note right of PlanState
        Formulate strategy,
        impact, risks, & rollback
    end note

    PlanState --> TasksState: /tasks
    note right of TasksState
        Break down plan into
        executable task items
    end note

    TasksState --> ImplementState: /implement
    note right of ImplementState
        Execute code & infra changes
        grounded in Digital Twin
    end note

    ImplementState --> ReviewState: /review
    note right of ReviewState
        Enforce 8-dimension review
        & approval status
    end note

    ReviewState --> ProductionDeploy: Approved
    ReviewState --> PlanState: Changes Requested / Blocked
    ProductionDeploy --> [*]

```
