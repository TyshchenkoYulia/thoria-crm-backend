resource "azurerm_virtual_network" "vnet" {
  name                = var.vnet_name
  location            = var.location
  resource_group_name = var.resource_group_name

  address_space = var.address_space
}

resource "azurerm_subnet" "subnet" {
  name                = var.subnet_name
  resource_group_name = var.resource_group_name

  address_prefixes     = var.subnet_address_prefixes
  virtual_network_name = azurerm_virtual_network.vnet.name
}

resource "azurerm_network_security_group" "main" {
  name                = "crmnsg"
  location            = var.location
  resource_group_name = var.resource_group_name

  security_rule {
    name                       = "Inbound-TCP-Connections"
    priority                   = 100
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "Tcp"
    source_port_range          = "*"
    destination_port_range     = "22"
    source_address_prefix      = "*"
    destination_address_prefix = "*"
  }

  security_rule {
    name                       = "Authorized-IP-Ranges"
    priority                   = 110
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "*"
    source_port_range          = "*"
    destination_port_range     = "3000"
    source_address_prefixes    = ["0.0.0.0/0"]
    destination_address_prefix = "*"
  }
}

resource "azurerm_subnet_network_security_group_association" "nsg_assoc" {
  subnet_id                 = azurerm_subnet.subnet.id
  network_security_group_id = azurerm_network_security_group.main.id
}
