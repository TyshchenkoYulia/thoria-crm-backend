output "vm_public_ip" {
  value = azurerm_public_ip.vm_public_ip.ip_address
}

output "vm_dns_name" {
  value = azurerm_public_ip.vm_public_ip.fqdn
}

