# JobTracker – Three-Tier DevOps Project

![AWS](https://img.shields.io/badge/AWS-EC2-orange)
![Docker](https://img.shields.io/badge/Docker-Containerization-blue)
![Jenkins](https://img.shields.io/badge/Jenkins-CI%2FCD-red)
![Prometheus](https://img.shields.io/badge/Prometheus-Monitoring-orange)
![Grafana](https://img.shields.io/badge/Grafana-Observability-yellow)
![Linux](https://img.shields.io/badge/Linux-Ubuntu-purple)
![MySQL](https://img.shields.io/badge/Database-MySQL-blue)

## Project Overview

JobTracker is a three-tier job application tracking platform
deployed on AWS EC2 using Docker and Docker Compose.

This project demonstrates an end-to-end DevOps implementation
covering application containerization, automated CI/CD,
cloud infrastructure, monitoring, observability, email
alerting, and persistent database storage.

## Architecture Diagram

![Architecture](docs/architecture.png)

The application, Jenkins server, and monitoring stack
were deployed on a single AWS EC2 instance.

## Technology Stack

| Technology | Purpose |
|---|---|
| AWS EC2 | Cloud Infrastructure |
| Ubuntu | Operating System |
| React and Vite | Frontend |
| Node.js and Express.js | Backend REST API |
| MySQL | Database |
| Nginx | Web Server and Reverse Proxy |
| Docker | Containerization |
| Docker Compose | Multi-container Deployment |
| Git and GitHub | Version Control |
| Jenkins | CI/CD Automation |
| GitHub Webhook | Automated Pipeline Trigger |
| Prometheus | Metrics Collection |
| Grafana | Visualization and Alerting |
| Node Exporter | Host Monitoring |
| cAdvisor | Container Monitoring |
| Gmail SMTP | Email Notifications |

## Key Features

- Three-tier containerized application
- Job application tracking and status management
- Automated CI/CD pipeline using Jenkins
- GitHub webhook-based deployment
- Multi-stage Docker build
- Nginx reverse proxy configuration
- Persistent MySQL database storage
- Environment-based credential management
- Real-time container and infrastructure monitoring
- Automated failure and recovery email notifications
- Application health checks
- Database persistence verification

## AWS Infrastructure

The project was deployed on an Ubuntu-based AWS EC2 instance.

| Configuration | Details |
|---|---|
| Instance Type | m7i-flex.large |
| Operating System | Ubuntu 26.04 LTS |
| Memory | Approximately 4 GB |
| Storage | Approximately 28 GB |
| Swap | 2 GB |

![AWS EC2](docs/screenshots/aws-ec2.png)

## Application

The JobTracker application allows users to add, view,
update the status of, and delete job applications.

![Application](docs/screenshots/application.png)

## Application Health Verification

The backend provides a health endpoint to verify database
connectivity.

![Health Verification](docs/screenshots/application-health-verification.png)

## Docker Containerization

The project consists of seven running containers:

1. JobTracker Frontend
2. JobTracker Backend
3. MySQL Database
4. Prometheus
5. Grafana
6. Node Exporter
7. cAdvisor

### Network Configuration

| Service | Port | Access |
|---|---|---|
| Frontend | 80 | Public HTTP |
| Backend | 5000 | Internal Docker Network |
| MySQL | 3306 | Internal Docker Network |
| Jenkins | 8080 | Restricted Access and Webhooks |
| Grafana | 3000 | Restricted Access |
| Prometheus | 9090 | Localhost |
| Node Exporter | 9100 | Internal Monitoring Network |
| cAdvisor | 8080 | Internal Monitoring Network |

## CI/CD Pipeline

Jenkins automatically triggers the deployment pipeline
when changes are pushed to GitHub through a webhook.

### Pipeline Stages

1. Checkout Code
2. Validate Configuration
3. Build Docker Images
4. Deploy Application
5. Health Check
6. Verify Deployment

![Jenkins Pipeline](docs/screenshots/jenkins-pipeline.png)

### Successful Pipeline Execution

![Pipeline Success](docs/screenshots/jenkins-pipeline-success.png)

## Monitoring and Observability

Prometheus collects metrics from Node Exporter and cAdvisor
at 15-second intervals.

Grafana provides visualization of:

- Container CPU Usage
- Container Memory Usage
- Container Network Received
- Container Network Transmitted
- Running Containers Count

![Grafana Dashboard](docs/screenshots/grafana-dashboard.png)

## Automated Alerting

Grafana monitors the expected running container count
of seven containers.

An alert is triggered when the container count falls below
seven for the configured pending period.

Email notifications are delivered through Gmail SMTP.

### Alert Rule Configuration

![Alert Rule](docs/screenshots/grafana-container-down-alert.png)

### Container Failure Detection

![Container Failure](docs/screenshots/container-failure.png)

### Failure Email Notification

![Firing Alert](docs/screenshots/firing-alert.png)

### Container Recovery

The stopped container was manually restarted to verify
recovery detection.

![Container Recovery](docs/screenshots/container-recovery.png)

### Recovery Email Notification

![Resolved Alert](docs/screenshots/resolved-alert.png)

### SMTP Configuration Testing

![SMTP Test](docs/screenshots/grafana-smtp-test-success.png)

## Deployment Instructions

### Prerequisites

- Linux or AWS EC2 instance
- Git
- Docker
- Docker Compose

### Clone the Repository

```bash
git clone https://github.com/vedantchavan2728-cell/JobTracker-Three-Tier.git
cd JobTracker-Three-Tier
```

### Configure Environment Variables

```bash
cp .env.example .env
chmod 600 .env
```

Update the environment file with your own database credentials.

### Deploy the Application

```bash
docker compose -p jobtracker-three-tier up -d --build
```

### Verify Deployment

```bash
docker ps
curl http://localhost/api/health
```

Expected response:

```json
{"database":"Connected"}
```

## Monitoring Deployment

```bash
cd monitoring
cp .env.example .env
chmod 600 .env
```

Configure your SMTP credentials in the monitoring environment file.

Create the external monitoring network if it does not exist:

```bash
docker network inspect jobtracker-monitoring_monitoring-network \
  >/dev/null 2>&1 || \
docker network create jobtracker-monitoring_monitoring-network
```

Start the monitoring services:

```bash
docker compose -f docker-compose.monitoring.yml up -d
```

Configure Grafana with the Prometheus data source:

```text
http://prometheus:9090
```

Create the custom dashboard, alert rules, and email contact
point using Grafana.

## Jenkins Configuration

- Install Jenkins and Java on the deployment server.
- Configure Docker access for the Jenkins service account.
- Create a Pipeline job using Pipeline script from SCM.
- Configure the GitHub repository and main branch.
- Set the script path to Jenkinsfile.
- Configure a Secret File credential named jobtracker-env.
- Enable GitHub webhook-based triggering.
- Configure the GitHub webhook endpoint.

## Testing and Validation

| Test | Result |
|---|---|
| Application Health Check | Passed |
| Database Connectivity | Passed |
| Database Persistence | Passed |
| Jenkins CI/CD Pipeline | Passed |
| GitHub Webhook | Passed |
| Container Failure Detection | Passed |
| Failure Email Notification | Passed |
| Container Recovery Detection | Passed |
| Recovery Email Notification | Passed |
| Docker Resource Cleanup | Completed |

## Security Practices

- Environment files excluded from version control
- Credentials managed using environment variables
- Jenkins Secret File credentials
- Backend and database ports not publicly exposed
- Restricted monitoring access
- Read-only configuration mounts
- Persistent Docker volumes

## Project Limitations

This project is a single-instance DevOps demonstration.

Production-grade high availability, HTTPS, application
authentication, and automatic container remediation were
not implemented.

SSH was temporarily publicly accessible for EC2 administration.
cAdvisor requires privileged access, and some container images
use unpinned versions.

Custom Grafana dashboards and alert rules require manual
configuration during redeployment.

## Deployment Status

The project was successfully deployed and tested on AWS EC2.

The cloud infrastructure is temporary to avoid unnecessary
cloud costs. Source code, architecture, configuration files,
and screenshots provide permanent implementation evidence.

## Project Demo Video

Coming soon.

## Author

**Vedant Babasaheb Chavan**

Computer Engineering | Cloud & DevOps Enthusiast

GitHub: https://github.com/vedantchavan2728-cell
