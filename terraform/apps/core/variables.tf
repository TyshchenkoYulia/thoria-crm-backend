variable "location" {
  type        = string
  description = "Azure region where resources will be created"
}

variable "resource_group_name" {
  type        = string
  description = "Azure resource group name"
}

# Network Module
variable "vnet_name" {
  type = string
}

variable "address_space" {
  type = list(string)
}

variable "subnet_name" {
  type = string
}

variable "subnet_address_prefixes" {
  type = list(string)
}

# Virtual Machine Module
variable "vm_name" {
  type = string
}

variable "vm_size" {
  type = string
}

variable "admin_username" {
  type = string
}

variable "admin_password" {
  type = string
}

variable "disable_password_authentication" {
  type = bool
}

variable "vm_publisher" {
  type = string
}

variable "vm_offer" {
  type = string
}

variable "vm_sku" {
  type = string
}

variable "vm_version" {
  type = string
}

variable "vm_dns_name" {
  type = string
}

# Database Module
variable "db_name" {
  type = string
}

variable "administrator_login_password" {
  type = string
}

variable "coordinator_storage_quota_in_mb" {
  type = number
}

variable "coordinator_vcore_count" {
  type = number
}

variable "node_count" {
  type = number
}

variable "node_storage_quota_in_mb" {
  type = number
}

variable "node_vcores" {
  type = number
}

# Redis Module
variable "redis_name" {
  type = string
}

variable "redis_suffix" {
  type = string
}
