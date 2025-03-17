terraform {
  backend "azurerm" {
    resource_group_name  = "topizdato-crm"
    storage_account_name = "tpdcrmstrgacc"
    container_name       = "tfstate"
    key                  = "terraform.tfstate"
    subscription_id      = "4f727dce-90ad-4e9a-9bf3-574e6f301e92"
  }
}
