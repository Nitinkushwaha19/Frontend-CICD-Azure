# 🚀 Frontend CI/CD Deployment using Azure DevOps

This project demonstrates an **end-to-end CI/CD pipeline** for deploying a containerized frontend application using **Docker, Azure DevOps, Docker Hub, and Azure Web App for Containers**.

The pipeline automates image building, security scanning, registry publishing, and cloud deployment.

---

## 📌 Project Architecture

```
GitHub Repository
        ↓
Azure DevOps Pipeline Trigger
        ↓
Docker Image Build
        ↓
Docker Scout Security Scan
        ↓
Push Image to Docker Hub
        ↓
Azure Web App for Containers Deployment
```

---

## 🐳 Docker Containerization

The frontend application is containerized using an **NGINX Alpine Image**.

### Dockerfile

```dockerfile
FROM nginx:alpine

COPY . /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Features

* Lightweight production-ready NGINX container
* Static frontend hosting
* Optimized image size using Alpine Linux

---

## ⚙️ CI/CD Pipeline (Azure DevOps)

The pipeline automatically triggers on every push to the **main** branch.

### Pipeline Workflow

1. Authenticate with Docker Hub
2. Install Docker Scout CLI
3. Build Docker Image
4. Perform Vulnerability Scan
5. Generate Security Reports
6. Push Image to Docker Hub
7. Authenticate with Azure using Service Principal
8. Deploy container to Azure Web App
9. Publish scan reports as pipeline artifacts

---

## 🔐 Container Security Scanning

Docker Scout is integrated into the pipeline to analyze vulnerabilities.

```bash
docker scout cves fe
```

Generated Reports:

* `docker_scout_report.json`
* `docker_scout_report.txt`

These reports are published as **Azure Pipeline Artifacts** for auditing and analysis.

---

## ☁️ Azure Deployment

The application is deployed to:

✅ **Azure Web App for Containers**

Deployment is automated using Azure CLI:

```bash
az webapp config container set
```

Authentication is performed securely using an **Azure Service Principal**.

---

## 📦 Docker Hub Registry

The built image is pushed to Docker Hub:

```
docker.io/<docker-username>/fe:latest
```

---

## 🔄 Pipeline Trigger

```yaml
trigger:
- main
```

Any commit pushed to the `main` branch automatically starts deployment.

---

## 🧰 Tech Stack

* Docker
* Azure DevOps
* Docker Hub
* Azure Web App for Containers
* Docker Scout
* NGINX
* Linux (Ubuntu Agents)

---

## ✅ Key DevOps Concepts Implemented

* Containerization
* CI/CD Automation
* Secure Image Scanning (DevSecOps)
* Cloud Deployment
* Infrastructure Automation
* Continuous Delivery

---

## 📊 Outcome

* Fully automated frontend deployment
* Secure container delivery pipeline
* Zero manual deployment steps
* Production-ready cloud hosting

---
