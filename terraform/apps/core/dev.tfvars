location            = "East US"
resource_group_name = "topizdato-crm"

# Network Module
vnet_name               = "tpd-vnet"
address_space           = ["10.0.0.0/16"]
subnet_name             = "tpd-subnet"
subnet_address_prefixes = ["10.0.1.0/24"]

# Virtual Machine Module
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

# Data Base Module
db_name                         = "crmdb"
administrator_login_password    = "nRwch9b8DvPpf63k"
coordinator_storage_quota_in_mb = 524288
coordinator_vcore_count         = 2
node_count                      = 2
node_storage_quota_in_mb        = 524288
node_vcores                     = 2

# Redis Module
redis_name   = "redis"
redis_suffix = "crm"

