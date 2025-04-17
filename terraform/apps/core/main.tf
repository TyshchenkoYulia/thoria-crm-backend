terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = ">=3.0.0"
    }
  }
}

provider "azurerm" {
  features {}
  subscription_id = "4f727dce-90ad-4e9a-9bf3-574e6f301e92"
}

module "network" {
  source                  = "../../modules/network"
  vnet_name               = var.vnet_name
  location                = var.location
  resource_group_name     = var.resource_group_name
  address_space           = var.address_space
  subnet_name             = var.subnet_name
  subnet_address_prefixes = var.subnet_address_prefixes
}


module "virtual_machine" {
  source                          = "../../modules/compute"
  location                        = var.location
  resource_group_name             = var.resource_group_name
  subnet_id                       = module.network.subnet_id
  vm_name                         = var.vm_name
  vm_size                         = var.vm_size
  admin_username                  = var.admin_username
  admin_password                  = var.admin_password
  disable_password_authentication = var.disable_password_authentication
  vm_publisher                    = var.vm_publisher
  vm_offer                        = var.vm_offer
  vm_sku                          = var.vm_sku
  vm_version                      = var.vm_version
  vm_dns_name                     = var.vm_dns_name
}

module "database" {
  source                          = "../../modules/database"
  db_name                         = var.db_name
  location                        = var.location
  resource_group_name             = var.resource_group_name
  administrator_login_password    = var.administrator_login_password
  coordinator_storage_quota_in_mb = var.coordinator_storage_quota_in_mb
  coordinator_vcore_count         = var.coordinator_vcore_count
  node_count                      = var.node_count
  node_storage_quota_in_mb        = var.node_storage_quota_in_mb
  node_vcores                     = var.node_vcores
}


module "redis" {
  source              = "../../modules/redis"
  name                = var.redis_name
  suffix              = var.redis_suffix
  location            = var.location
  resource_group_name = var.resource_group_name
}
