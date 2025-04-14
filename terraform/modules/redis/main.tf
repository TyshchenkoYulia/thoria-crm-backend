resource "azurerm_redis_cache" "this" {
  name                 = "${var.name}-${var.suffix}"
  location             = var.location
  resource_group_name  = var.resource_group_name
  capacity             = var.capacity
  family               = var.family
  sku_name             = var.sku_name
  minimum_tls_version  = var.minimum_tls_version
  non_ssl_port_enabled = var.non_ssl_port_enabled


  redis_configuration {
    maxmemory_policy = var.maxmemory_policy
  }
}

