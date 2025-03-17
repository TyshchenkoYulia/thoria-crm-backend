# Introduction
CRM infrastructure as code using Terraform.

# Getting Started
Install terraform and azure cli locally on your machine

## Requirements
- Terraform installed locally
- Azure CLI installed locally
- Azure Contributor roles assigned

# Deploy Infrastructure
Core infrastructure (core-development as example) must be initialized first.
```
cd apps/core
terraform init
terraform apply -var-file=dev.tfvars
```

## Initialize Backend
The remote backend stores Terraform state and may be used to run operations by different team members.
Backend initialization must be done one time only. To initialize remote backend do:
1. Go to backend directory `cd backend/development/`
2. Move backend.tf file outside of the directory `mv backend.tf ../`
3. Initialize backend `terraform init`
4. Create resources `terraform apply`
5. Move backend.tf file back to the dir `mv ../backend.tf .`
6. Re-initialize backend `terraform init`
