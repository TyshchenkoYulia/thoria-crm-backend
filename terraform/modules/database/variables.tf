variable "db_name" {
  type        = string
  description = "Name of the Cosmos DB for PostgreSQL instance"
}

variable "location" {
  type        = string
  description = "Azure region"
}

variable "resource_group_name" {
  type        = string
  description = "Name of the Azure resource group"
}

variable "administrator_login_password" {
  type        = string
  description = "Administrator password"
  sensitive   = true
}

variable "node_count" {
  type        = number
  default     = 2
  description = "Number of database nodes"
}

variable "coordinator_storage_quota_in_mb" {
  type        = number
  description = "Storage quota for the coordinator node (in MB)"
  default     = 524288
}

variable "coordinator_vcore_count" {
  type        = number
  description = "The coordinator vCore count for the Azure Cosmos DB for PostgreSQL Cluster"
  default     = 2
}

variable "node_storage_quota_in_mb" {
  type        = number
  description = "Storage quota for each node in MB"
  default     = 524288
}

variable "node_vcores" {
  type        = number
  description = "Number of vCores for each node in the cluster"
  default     = 2
}
