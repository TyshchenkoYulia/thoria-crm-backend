terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.0.0"
    }
  }
}

provider "azurerm" {
  features {}
}

resource "azurerm_storage_account" "main" {
  name                     = "tpdcrmstrgacc"
  location                 = "East US"
  resource_group_name      = "topizdato-crm"
  account_tier             = "Standard"
  account_replication_type = "GRS"
}

resource "azurerm_storage_container" "main" {
  name                 = "tfstate"
  storage_account_name = azurerm_storage_account.main.name
}

