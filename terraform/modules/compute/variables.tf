variable "location" {
  type        = string
  description = "The location of the virtual machine."
}

variable "resource_group_name" {
  type        = string
  description = "The name of the resource group."
}

variable "vm_dns_name" {
  type        = string
  description = "The DNS label for the VM's public IP"
}

variable "subnet_id" {
  type        = string
  description = "The ID of the subnet where the virtual machine will be created."
}

variable "vm_name" {
  type        = string
  description = "The name of the virtual machine."
}

variable "vm_size" {
  type        = string
  default     = "Standard_B1s"
  description = "The size of the virtual machine."
}

variable "admin_username" {
  type        = string
  description = "The admin username for the virtual machine."
}

variable "admin_password" {
  type        = string
  sensitive   = true
  description = "The admin password for the virtual machine."
}

variable "disable_password_authentication" {
  type        = bool
  default     = false
  description = "Whether to disable password authentication."
}

variable "vm_publisher" {
  type        = string
  default     = "Canonical"
  description = "The publisher of the VM image."
}

variable "vm_offer" {
  type        = string
  default     = "UbuntuServer"
  description = "The offer of the VM image."
}

variable "vm_sku" {
  type        = string
  default     = "18.04-LTS"
  description = "The SKU of the VM image."
}

variable "vm_version" {
  type        = string
  default     = "latest"
  description = "The version of the VM image."
}

variable "public_ip_name" {
  type        = string
  description = "The name of the public IP address."
  default     = null
}
