output "db_endpoint" {
  value       = azurerm_cosmosdb_postgresql_cluster.crmdb.name
  description = "The name of the Cosmos DB PostgreSQL cluster"
}
