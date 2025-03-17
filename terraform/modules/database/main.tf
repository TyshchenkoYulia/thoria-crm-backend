resource "azurerm_cosmosdb_postgresql_cluster" "crmdb" {
  name                            = var.db_name
  location                        = var.location
  resource_group_name             = var.resource_group_name
  administrator_login_password    = var.administrator_login_password
  coordinator_storage_quota_in_mb = var.coordinator_storage_quota_in_mb
  coordinator_vcore_count         = var.coordinator_vcore_count
  node_count                      = var.node_count
  node_storage_quota_in_mb        = var.node_storage_quota_in_mb
  node_vcores                     = var.node_vcores
}

resource "azurerm_cosmosdb_postgresql_node_configuration" "crmnode" {
  name       = "array_nulls"
  cluster_id = azurerm_cosmosdb_postgresql_cluster.crmdb.id
  value      = "on"
}

resource "azurerm_cosmosdb_postgresql_coordinator_configuration" "example" {
  name       = "array_nulls"
  cluster_id = azurerm_cosmosdb_postgresql_cluster.crmdb.id
  value      = "on"
}

resource "azurerm_cosmosdb_postgresql_firewall_rule" "allow_all_ips" {
  name             = "AllowAllIPs"
  cluster_id       = azurerm_cosmosdb_postgresql_cluster.crmdb.id
  start_ip_address = "0.0.0.0"
  end_ip_address   = "255.255.255.255"
}
