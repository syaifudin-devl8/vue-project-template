import { computed, reactive, ref, watch } from 'vue'

const categories = ['Furniture', 'Lighting', 'Storage', 'Electronics', 'Accessories']
const segments = ['VIP', 'Regular', 'New', 'Enterprise']
const orderStatuses = ['Paid', 'Pending', 'Shipped', 'Cancelled']
const productStatuses = ['Active', 'Draft', 'Low Stock']
const firstNames = ['Nadia', 'Yoga', 'Dina', 'Raka', 'Tari', 'Bima', 'Alya', 'Fikri', 'Laila', 'Rian']
const lastNames = ['Putri', 'Pratama', 'Fajar', 'Saputra', 'Mahendra', 'Utami', 'Nugroho', 'Permata']

function rupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

function buildProducts(total = 2400) {
  return Array.from({ length: total }, (_, index) => {
    const id = index + 1
    const category = categories[index % categories.length]
    const stock = (index * 7) % 120
    const status = stock === 0 ? 'Low Stock' : productStatuses[index % productStatuses.length]

    return {
      id,
      sku: `SKU-${10000 + id}`,
      name: `${category} Item ${id}`,
      category,
      priceValue: 150000 + ((index * 175000) % 5500000),
      price: rupiah(150000 + ((index * 175000) % 5500000)),
      stock,
      status,
    }
  })
}

function buildCustomers(total = 1800) {
  return Array.from({ length: total }, (_, index) => {
    const id = index + 1
    const firstName = firstNames[index % firstNames.length]
    const lastName = lastNames[index % lastNames.length]
    const name = `${firstName} ${lastName} ${id}`

    return {
      id,
      name,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@example.com`,
      phone: `+62 812 ${String(1000 + (id % 9000)).padStart(4, '0')} ${String(1000 + ((id * 9) % 9000)).padStart(4, '0')}`,
      segment: segments[index % segments.length],
      orders: 2 + (index % 48),
    }
  })
}

function buildOrders(total = 5200) {
  const customers = buildCustomers(240)
  return Array.from({ length: total }, (_, index) => {
    const id = index + 1
    const customer = customers[index % customers.length]
    const totalValue = 350000 + ((index * 285000) % 12000000)
    const day = 1 + (index % 28)
    const month = 1 + (index % 12)

    return {
      id,
      code: `ORD-${10000 + id}`,
      customer: customer.name,
      date: `${String(day).padStart(2, '0')} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month - 1]} 2026`,
      totalValue,
      total: rupiah(totalValue),
      status: orderStatuses[index % orderStatuses.length],
      channel: ['Website', 'Marketplace', 'Retail'][index % 3],
    }
  })
}

const productsState = ref(buildProducts())
const customersState = ref(buildCustomers())
const ordersState = ref(buildOrders())

function paginate(items, page, pageSize) {
  const start = (page - 1) * pageSize
  return items.slice(start, start + pageSize)
}

export function useProductCatalog() {
  const search = ref('')
  const statusFilter = ref('All')
  const categoryFilter = ref('All')
  const page = ref(1)
  const pageSize = ref(10)
  const dialogOpen = ref(false)
  const formMode = ref('create')
  const productForm = reactive({
    id: null,
    sku: '',
    name: '',
    category: '',
    priceValue: 0,
    price: '',
    stock: 0,
    status: 'Active',
  })

  const summary = computed(() => ({
    total: productsState.value.length,
    active: productsState.value.filter((item) => item.status === 'Active').length,
    lowStock: productsState.value.filter((item) => item.status === 'Low Stock').length,
    categories: new Set(productsState.value.map((item) => item.category)).size,
  }))

  const categoryOptions = computed(() => ['All', ...new Set(productsState.value.map((item) => item.category))])

  const filteredItems = computed(() =>
    productsState.value.filter((product) => {
      const query = search.value.trim().toLowerCase()
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query)
      const matchesStatus = statusFilter.value === 'All' || product.status === statusFilter.value
      const matchesCategory = categoryFilter.value === 'All' || product.category === categoryFilter.value
      return matchesSearch && matchesStatus && matchesCategory
    }),
  )

  const pageCount = computed(() => Math.max(1, Math.ceil(filteredItems.value.length / pageSize.value)))
  const pagedItems = computed(() => paginate(filteredItems.value, page.value, pageSize.value))

  const statusOptions = ['All', ...productStatuses]
  const pageSizeOptions = [10, 25, 50, 100]

  function resetForm() {
    productForm.id = null
    productForm.sku = ''
    productForm.name = ''
    productForm.category = ''
    productForm.priceValue = 0
    productForm.price = ''
    productForm.stock = 0
    productForm.status = 'Active'
  }

  function syncPageBounds() {
    if (page.value > pageCount.value) {
      page.value = pageCount.value
    }
  }

  function openCreateDialog() {
    formMode.value = 'create'
    resetForm()
    dialogOpen.value = true
  }

  function openEditDialog(product) {
    formMode.value = 'edit'
    Object.assign(productForm, product)
    dialogOpen.value = true
  }

  function saveProduct() {
    const payload = {
      id: productForm.id ?? Date.now(),
      sku: productForm.sku || `SKU-${10000 + productsState.value.length + 1}`,
      name: productForm.name,
      category: productForm.category,
      priceValue: Number(productForm.priceValue || 0),
      price: rupiah(Number(productForm.priceValue || 0)),
      stock: Number(productForm.stock || 0),
      status: productForm.status,
    }

    if (formMode.value === 'create') {
      productsState.value.unshift(payload)
    } else {
      const index = productsState.value.findIndex((item) => item.id === productForm.id)
      if (index >= 0) {
        productsState.value[index] = payload
      }
    }

    dialogOpen.value = false
    syncPageBounds()
  }

  watch([search, statusFilter, categoryFilter, pageSize], () => {
    page.value = 1
  })

  return {
    search,
    statusFilter,
    categoryFilter,
    page,
    pageSize,
    pageCount,
    pagedItems,
    filteredTotal: computed(() => filteredItems.value.length),
    statusOptions,
    categoryOptions,
    pageSizeOptions,
    summary,
    dialogOpen,
    formMode,
    productForm,
    openCreateDialog,
    openEditDialog,
    saveProduct,
  }
}

export function useOrderOperations() {
  const search = ref('')
  const statusFilter = ref('All')
  const channelFilter = ref('All')
  const page = ref(1)
  const pageSize = ref(12)
  const detailDialogOpen = ref(false)
  const selectedOrder = ref(null)

  const summary = computed(() => ({
    total: ordersState.value.length,
    pending: ordersState.value.filter((item) => item.status === 'Pending').length,
    shipped: ordersState.value.filter((item) => item.status === 'Shipped').length,
    revenue: rupiah(ordersState.value.slice(0, 200).reduce((sum, item) => sum + item.totalValue, 0)),
  }))

  const filteredItems = computed(() =>
    ordersState.value.filter((order) => {
      const query = search.value.trim().toLowerCase()
      const matchesSearch =
        !query ||
        order.code.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query)
      const matchesStatus = statusFilter.value === 'All' || order.status === statusFilter.value
      const matchesChannel = channelFilter.value === 'All' || order.channel === channelFilter.value
      return matchesSearch && matchesStatus && matchesChannel
    }),
  )

  const pageCount = computed(() => Math.max(1, Math.ceil(filteredItems.value.length / pageSize.value)))
  const pagedItems = computed(() => paginate(filteredItems.value, page.value, pageSize.value))

  function openDetail(order) {
    selectedOrder.value = order
    detailDialogOpen.value = true
  }

  watch([search, statusFilter, channelFilter, pageSize], () => {
    page.value = 1
  })

  return {
    search,
    statusFilter,
    channelFilter,
    page,
    pageSize,
    pageCount,
    pagedItems,
    filteredTotal: computed(() => filteredItems.value.length),
    pageSizeOptions: [12, 24, 48, 100],
    statusOptions: ['All', ...orderStatuses],
    channelOptions: ['All', 'Website', 'Marketplace', 'Retail'],
    summary,
    detailDialogOpen,
    selectedOrder,
    openDetail,
  }
}

export function useCustomerDirectory() {
  const search = ref('')
  const segmentFilter = ref('All')
  const page = ref(1)
  const pageSize = ref(12)
  const dialogOpen = ref(false)
  const customerForm = reactive({
    name: '',
    email: '',
    phone: '',
    segment: 'Regular',
  })

  const summary = computed(() => ({
    total: customersState.value.length,
    vip: customersState.value.filter((item) => item.segment === 'VIP').length,
    enterprise: customersState.value.filter((item) => item.segment === 'Enterprise').length,
    active: customersState.value.filter((item) => item.orders > 10).length,
  }))

  const filteredItems = computed(() =>
    customersState.value.filter((customer) => {
      const query = search.value.trim().toLowerCase()
      const matchesSearch =
        !query ||
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query)
      const matchesSegment = segmentFilter.value === 'All' || customer.segment === segmentFilter.value
      return matchesSearch && matchesSegment
    }),
  )

  const pageCount = computed(() => Math.max(1, Math.ceil(filteredItems.value.length / pageSize.value)))
  const pagedItems = computed(() => paginate(filteredItems.value, page.value, pageSize.value))

  function saveCustomer() {
    customersState.value.unshift({
      id: Date.now(),
      ...customerForm,
      orders: 0,
    })
    customerForm.name = ''
    customerForm.email = ''
    customerForm.phone = ''
    customerForm.segment = 'Regular'
    dialogOpen.value = false
  }

  watch([search, segmentFilter, pageSize], () => {
    page.value = 1
  })

  return {
    search,
    segmentFilter,
    page,
    pageSize,
    pageCount,
    pagedItems,
    filteredTotal: computed(() => filteredItems.value.length),
    pageSizeOptions: [12, 24, 48, 100],
    segmentOptions: ['All', ...segments],
    dialogOpen,
    customerForm,
    saveCustomer,
    summary,
  }
}
