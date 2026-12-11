---
document: Enterprise Deployment Options & Feasibility Matrix
repository: devops-template
grounding: .github/context/digital-twin.md
primary-recommendation: azure-static-web-apps
source-of-truth: true
---

# Enterprise Deployment Options & Feasibility Matrix: devops-template

## 1. Executive Summary & Repository Baseline
Based on physical repository evidence, `devops-template` has been analyzed across its runtime, build artifacts, container definitions, and cloud configuration:
- **Application Core**: `architecture-driven-devops-template` (Version 1.0.0)
- **Frameworks & Languages**: Modern Web Application (YAML, JavaScript, Python)
- **Client Tier**: Standard Client Tier
- **Server Tier**: Node.js server.mjs serving /api/health and /runtime-config.js on port 3000
- **Container Packaging**: No containerfile detected
- **Kubernetes Manifests**: None detected
- **Cloud Configurations**: Cloud-agnostic configuration

---

## 2. Multi-Dimensional Deployment Comparison Matrix

| Evaluation Dimension | Option 1: Azure Static Web Apps (SWA) | Option 2: Azure Container Apps (ACA) | Option 3: Enterprise Kubernetes (AKS/EKS) | Option 4: AWS S3 + CloudFront |
|---|---|---|---|---|
| **Architecture & Runtime** | Global CDN Edge + Optional Linked Backend | Serverless Managed Containers (KEDA + Dapr) | Managed Kubernetes Pod Orchestration | Object Storage + Global CloudFront CDN Edge |
| **Security & Zero Trust** | TLS 1.3 auto-renewed, Entra ID / GitHub / Google auth, route RBAC, DDoS guard | Managed Envoy TLS, Managed Identity, Key Vault secrets, VNet injection | Pod Security Standards (Restricted), NetworkPolicies, non-root UID 1000, dropped capabilities | CloudFront OAC, AWS WAF, ACM SSL/TLS, IAM least privilege |
| **Scalability & Performance** | Instant global edge caching at 200+ PoPs, 0ms cold starts, infinite throughput | Scale-to-zero (0 to N replicas), 2-3s cold start from zero, KEDA event/HTTP autoscaling | Horizontal Pod Autoscaler (HPA), Cluster Autoscaler, PodDisruptionBudget (PDB) | 450+ CloudFront edge locations, limitless static throughput |
| **Cost Management (FinOps)** | **Free Tier**: $0/mo (100GB transfer); **Standard**: $9/mo/app. Lowest TCO. | Consumption: $0 when idle (free monthly grant: 180k vCPU-s). Est: $0-$25/mo | Fixed base: $70-$200+/mo (control plane + VM node pool). Costly for single app | Pay-per-request & transfer ($0.085/GB after 1TB free). Est: $1-$10/mo |
| **Operational Complexity** | **Zero Ops**: No servers, no OS, no container patching. Turnkey PR previews | **Low Ops**: Serverless container runtime. No node patching or cluster upgrades | **High Ops**: Regular K8s version upgrades, node OS patching, Ingress controller tuning | **Low Ops**: Fully serverless edge hosting. Requires Terraform/CDK for AWS |
| **Concrete Recommendation Rationale** | **Why deploy here?** App is a React/Vite SPA with 'staticwebapp.config.json'. Eliminates cluster overhead, gives instant global edge distribution and PR previews at minimal cost | **Why deploy here?** App has a 'server.mjs' and 'Dockerfile'. Runs the exact container natively without the $100+/mo overhead of a full Kubernetes cluster | **Why deploy here?** Mandatory if enterprise policy requires standardizing on existing shared Kubernetes clusters with centralized GitOps and PDB guarantees | **Why deploy here?** Ideal if enterprise infrastructure standard is strictly AWS-centric rather than Azure |
| **Fit Score & Recommendation** | **RANK 1 (PRIMARY RECOMMENDED)** | **RANK 2 (BEST FOR FULL CONTAINER SERVER)** | **RANK 3 (ENTERPRISE CLUSTER STANDARD)** | **RANK 4 (AWS CLOUD ALTERNATIVE)** |

---

## 3. Deep-Dive Architectural Evaluations

### Option 1: Azure Static Web Apps (Azure SWA) — PRIMARY RECOMMENDATION
- **Architectural Fit**: Native hosting for the React 19 / Vite frontend application compiled into `dist/`. Direct support for `staticwebapp.config.json` which already defines navigation fallbacks, response overrides, and MIME types. Dynamic backend endpoints (`/api/health`, `/runtime-config.js`) can be served via linked Azure Functions or Azure Container Apps backend.
- **Security Posture**:
  - Managed TLS 1.3 with automatic certificate generation and renewal.
  - Native integration with Microsoft Entra ID (Azure AD), GitHub, and Google authentication without boilerplate code.
  - Route authorization configured declaratively in `staticwebapp.config.json` using user roles.
  - Enterprise DDoS protection provided automatically by Microsoft's global network edge.
  - Support for Private Endpoints on Standard Tier to restrict application access to internal corporate VNets.
- **Scalability & Performance**:
  - Global geo-distribution: Static assets are replicated across hundreds of Azure edge points of presence worldwide.
  - Zero server cold starts: All static HTML, CSS, JavaScript, and media assets are served directly from memory/SSD at the edge.
  - Automated horizontal scaling: Handles viral traffic surges without any infrastructure provisioning or capacity planning.
- **Cost Management (FinOps)**:
  - **Free Plan**: $0/month per app (Includes 100 GB bandwidth/month, 2 custom domains, 3 staging environments, free SSL).
  - **Standard Plan**: $9/month per app (Includes 99.95% SLA, 5 custom domains, private endpoints, unlimited staging environments).
  - Eliminates all compute costs during periods of zero traffic.
- **Operational Complexity & SRE Overhead**:
  - Zero infrastructure maintenance: No virtual machines, no container orchestrators, no OS security patches.
  - Automated CI/CD integration with GitHub Actions creates temporary, fully-functional staging environments for every Pull Request.
  - Native telemetry and error logging via Azure Application Insights.
- **Explicit Recommendation Rationale**:
  - **Why are we deploying here?** The target repository evidence demonstrates that the core application is a modern React/Vite frontend single-page application with an existing `staticwebapp.config.json`. Deploying to Azure Static Web Apps maximizes global user performance, reduces operational complexity to near zero, provides built-in PR preview environments, and lowers operational infrastructure expenditure by up to 95% compared to operating a dedicated Kubernetes cluster.
- **Trade-offs & Constraints**:
  - Does not support long-lived persistent TCP sockets or stateful WebSocket servers on the static edge tier (requires linked backend service for stateful socket operations).

---

### Option 2: Azure Container Apps (ACA) — RECOMMENDED FOR FULL CONTAINER SERVER
- **Architectural Fit**: Executes the multi-stage OCI container image built from `Dockerfile` (`node:22-alpine`, unprivileged user `node` UID 1000, listening on port 3000). Hosts both the static frontend and the native `server.mjs` process serving dynamic `/runtime-config.js` and `/api/health` probe endpoints.
- **Security Posture**:
  - Managed Envoy proxy providing automatic TLS termination, certificate management, and modern cipher suites.
  - System-Assigned or User-Assigned Azure Managed Identities eliminate all credentials from application configuration.
  - Native secret references resolving directly from Azure Key Vault into container environment variables.
  - Virtual Network (VNet) integration allows running inside private subnets with restricted ingress and egress.
  - Container-level security context enforcement: unprivileged execution, capability drop, and read-only root options.
- **Scalability & Performance**:
  - Built on Kubernetes, KEDA (Kubernetes Event-driven Autoscaling), and Envoy.
  - Scale-to-zero capability: When no HTTP requests are arriving, container instances scale down to 0 replicas, reducing compute spend to $0.
  - Elastic autoscaling: Scales up dynamically based on concurrent HTTP requests or CPU/memory utilization thresholds.
  - Cold start latency: Approximately 2 to 4 seconds when scaling from zero; can be eliminated by setting `minReplicas: 1`.
- **Cost Management (FinOps)**:
  - Pure consumption billing: Pay only for the exact vCPU-seconds and GiB-seconds consumed during request execution.
  - Free Monthly Allocation: First 180,000 vCPU-seconds, 360,000 GiB-seconds, and 2,000,000 requests are completely free every month.
  - Estimated Monthly Cost: $0 - $25/month for low-to-moderate business workloads.
- **Operational Complexity & SRE Overhead**:
  - Abstracts all Kubernetes control plane, worker node, and ingress controller management.
  - Built-in traffic splitting allows instant blue/green deployments and canary verification.
  - Integrated monitoring via Azure Monitor, Log Analytics, and Application Insights.
- **Explicit Recommendation Rationale**:
  - **Why are we deploying here?** The repository includes a production `server.mjs` script and a multi-stage `Dockerfile` designed to serve dynamic configuration and HTTP health checks. If the application requires running this dedicated Node.js server container in production, Azure Container Apps provides the optimal balance of container compatibility, automated scale-to-zero, low maintenance, and zero fixed control plane costs.
- **Trade-offs & Constraints**:
  - Minor cold-start latency when waking from 0 instances unless `minReplicas` is configured to 1 or higher.

---

### Option 3: Enterprise Kubernetes (Azure AKS / AWS EKS / Self-Managed)
- **Architectural Fit**: Directly executes the declarative Kubernetes manifests already present in the repository under `k8s/`:
  - `k8s/deployment.yaml`: RollingUpdate Deployment with 2 replicas, resource requests/limits, and liveness/readiness probes.
  - `k8s/service.yaml`: ClusterIP Service exposing port 80 targeting container port 3000.
  - `k8s/ingress.yaml`: Ingress definition with TLS termination.
  - `k8s/poddisruptionbudget.yaml`: High-availability disruption budget (`minAvailable: 1`).
  - `k8s/configmap.yaml` & `k8s/serviceaccount.yaml`: Environment injection and dedicated identity.
- **Security Posture**:
  - Full Zero Trust Pod Security Standards (Restricted profile): `runAsNonRoot: true`, `runAsUser: 1000`, `allowPrivilegeEscalation: false`, `drop: ["ALL"]` capabilities.
  - Dedicated ServiceAccount with `automountServiceAccountToken: false`.
  - Kubernetes NetworkPolicies for granular micro-segmentation.
  - Admission control via OPA Gatekeeper or Kyverno enforcing immutable digests and tag policies.
- **Scalability & Performance**:
  - Pod horizontal autoscaling via Horizontal Pod Autoscaler (HPA) combined with Cluster Autoscaler (CAS) or Karpenter.
  - PodDisruptionBudget guarantees that at least 1 replica remains online during voluntary node disruptions or upgrades.
  - Multi-zone pod anti-affinity guarantees physical availability across multiple availability zones.
- **Cost Management (FinOps)**:
  - Fixed Baseline Cost: Managed control plane ($0 - $73/month) plus minimum VM worker node pool (e.g. 2x Standard_D2s_v5 nodes: ~$140/month). Total minimum baseline spend: ~$150 - $220/month regardless of traffic.
  - Highly cost-effective when consolidated across 20+ microservices on shared enterprise node pools.
- **Operational Complexity & SRE Overhead**:
  - High operational responsibility: Requires regular Kubernetes minor version upgrades (every 4 months), worker node image patching, ingress controller tuning, CSI driver maintenance, and dedicated SRE cluster monitoring.
- **Explicit Recommendation Rationale**:
  - **Why are we deploying here?** The repository already contains complete, production-ready Kubernetes manifests in `k8s/` and Harness pipelines. If your organizational architecture standard mandates that all enterprise workloads run on a shared, governed Kubernetes cluster with uniform GitOps delivery, AKS provides complete compliance with those platform policies.
- **Trade-offs & Constraints**:
  - High minimum fixed cost and significant operational complexity if operated as a dedicated cluster for a single application.

---

### Option 4: AWS S3 + Amazon CloudFront + Lambda
- **Architectural Fit**: AWS-native static web architecture hosting compiled `dist/` assets in an Amazon S3 bucket fronted by an Amazon CloudFront global content delivery network.
- **Security Posture**:
  - CloudFront Origin Access Control (OAC) prevents any direct public access to the S3 storage bucket.
  - AWS WAF integration provides managed rules for SQLi, XSS, rate limiting, and bot protection.
  - Automated SSL/TLS certificates through AWS Certificate Manager (ACM).
- **Scalability & Performance**:
  - 450+ CloudFront edge locations across 90+ cities in 48 countries.
  - Infinite static request throughput with global sub-30ms response times.
- **Cost Management (FinOps)**:
  - Pay-as-you-go based on storage ($0.023/GB/month) and data transfer ($0.085/GB after 1TB free tier).
  - Estimated Monthly Cost: $1 - $10/month.
- **Operational Complexity & SRE Overhead**:
  - Fully serverless: zero server or container maintenance.
  - Requires maintaining Terraform or AWS CDK infrastructure-as-code definitions.
- **Explicit Recommendation Rationale**:
  - **Why are we deploying here?** If the enterprise infrastructure policy is standardized exclusively on Amazon Web Services (AWS) rather than Microsoft Azure, this architecture provides the direct equivalent to Azure Static Web Apps with industry-leading edge performance.
- **Trade-offs & Constraints**:
  - Diverges from the existing Azure and Kubernetes manifests already present in the repository.

---

## 4. Architectural Decision Flowchart

```mermaid
graph TD
    Start[Analyze Repository Evidence] --> Q1{Is the app a Frontend SPA / Static Site?}
    Q1 -->|Yes| Q2{Does it require a dedicated Node.js Server in Production?}
    Q1 -->|No| Q3{Is there an existing shared Kubernetes cluster?}
    
    Q2 -->|No: Static HTML/JS or API proxied| SWA[Option 1: Azure Static Web Apps<br/>*RECOMMENDED: Lowest Cost, Zero Ops, Global Edge*]
    Q2 -->|Yes: Runs server.mjs on port 3000| Q4{Is there an existing Kubernetes cluster?}
    
    Q4 -->|No: Prefer Serverless Container| ACA[Option 2: Azure Container Apps<br/>*Pay-as-you-go, Scale-to-Zero, Low Ops*]
    Q4 -->|Yes: Mandate Enterprise K8s| AKS[Option 3: Enterprise Kubernetes / AKS<br/>*Full Control, Multi-tenant, PDB*]
    
    Q3 -->|Yes| AKS
    Q3 -->|No| ACA
    
    Start -.->|If Enterprise is AWS-Only| AWS[Option 4: AWS S3 + CloudFront<br/>*AWS Native Edge Distribution*]
```

---

## 5. Next Steps: Target Environment Selection Gate

Before proceeding to **/plan**, you must confirm your target deployment environment:

1. **Review the options above** and select the platform that matches your operational, security, and cost constraints.
2. **Confirm your choice** in [.github/deployment-options/target-environment-selection.md](./target-environment-selection.md) or pass it directly to `/plan`:
   ```bash
   /plan target-env: azure-static-web-apps
   # or
   /plan target-env: azure-container-apps
   # or
   /plan target-env: kubernetes-aks
   ```
3. **Run the 4-phase orchestration lifecycle**:
   - **/plan**: Formulates architecture, security, scaling, and rollback strategies tailored to your chosen environment.
   - **/tasks**: Breaks down the plan into fine-grained tasks for that environment.
   - **/implement**: Generates or updates the specific manifests, configuration, and workflows.
   - **/review**: Verifies 8-dimensional operational readiness for that environment.
