variable "name" {
  description = "Redis Cache base name"
  type        = string
}

variable "suffix" {
  description = "Random suffix to make name globally unique"
  type        = string
}

variable "location" {
  description = "Azure region"
  type        = string
}

variable "resource_group_name" {
  description = "Resource group name"
  type        = string
}

variable "capacity" {
  description = "Redis capacity"
  type        = number
  default     = 2
}

variable "family" {
  description = "SKU family (C for Basic/Standard, P for Premium)"
  type        = string
  default     = "C"
}

variable "sku_name" {
  description = "Redis SKU: Basic, Standard, Premium"
  type        = string
  default     = "Standard"
}

variable "minimum_tls_version" {
  description = "Minimum TLS version"
  type        = string
  default     = "1.2"
}

variable "non_ssl_port_enabled" {
  description = "Allow non-SSL port"
  type        = bool
  default     = false
}

variable "maxmemory_policy" {
  description = "Redis maxmemory policy"
  type        = string
  default     = "allkeys-lru"
}

