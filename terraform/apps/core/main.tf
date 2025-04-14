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
  vnet_name               = "tpd-vnet"
  location                = var.location
  resource_group_name     = var.resource_group_name
  address_space           = ["10.0.0.0/16"]
  subnet_name             = "tpd-subnet"
  subnet_address_prefixes = ["10.0.1.0/24"]
}


module "virtual_machine" {
  source                          = "../../modules/compute"
  location                        = var.location
  resource_group_name             = var.resource_group_name
  subnet_id                       = module.network.subnet_id
  vm_name                         = "crm-vm"
  vm_size                         = "Standard_B1s"
  admin_username                  = "tpdcrmuser"
  admin_password                  = "cgjbPJRHqmxwDrn@CUQyeF34"
  disable_password_authentication = false
  vm_publisher                    = "Canonical"
  vm_offer                        = "0001-com-ubuntu-server-focal"
  vm_sku                          = "20_04-lts"
  vm_version                      = "latest"
  vm_dns_name                     = "crm-backend"
}

module "database" {
  source                          = "../../modules/database"
  db_name                         = "crmdb"
  location                        = "East US"
  resource_group_name             = var.resource_group_name
  administrator_login_password    = "nRwch9b8DvPpf63k"
  coordinator_storage_quota_in_mb = 524288
  coordinator_vcore_count         = 2
  node_count                      = 2
  node_storage_quota_in_mb        = 524288
  node_vcores                     = 2
}


module "redis" {
  source              = "../../modules/redis"
  name                = "redis"
  suffix              = "crm"
  location            = var.location
  resource_group_name = var.resource_group_name
}
