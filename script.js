
// ========================================
// RESTORAN SEDERHANA MANAGER DASHBOARD
// ========================================

const pageContent = document.getElementById("pageContent");
const topbarTitle = document.getElementById("topbarTitle");
const topbarSubtitle = document.getElementById("topbarSubtitle");
const SUPABASE_URL = "https://cgsbugbtotiioufnegks.supabase.co";

const SUPABASE_KEY = "sb_publishable_KMoOefJj-rfpFuaafyyNtw_iorwMcrf";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
const originalDashboard = pageContent.innerHTML;

// ========================================
// SAMPLE BRANCH DATA
// ========================================

const branchData = {
    all: { sales: 8500000, orders: 124, stock: 5 },
    "jakarta-pusat": { sales: 8500000, orders: 124, stock: 5 },
    "jakarta-selatan": { sales: 6800000, orders: 98, stock: 3 },
    bekasi: { sales: 5200000, orders: 86, stock: 4 },
    tangerang: { sales: 4700000, orders: 73, stock: 6 }
};

// ========================================
// ORDER SAMPLE DATA
// ========================================

let orders = [
    {
        id: "ORD-1001",
        table: "Table 05",
        waiter: "Andi",
        branch: "Jakarta Pusat",
        time: "08:15 AM",
        items: [
            { name: "Nasi Rendang", quantity: 2, price: 40000 },
            { name: "Es Teh Manis", quantity: 2, price: 8000 }
        ],
        status: "Completed",
        payment: "Paid"
    },
    {
        id: "ORD-1002",
        table: "Table 03",
        waiter: "Budi",
        branch: "Jakarta Pusat",
        time: "08:30 AM",
        items: [
            { name: "Ayam Pop", quantity: 1, price: 35000 },
            { name: "Nasi Putih", quantity: 1, price: 10000 }
        ],
        status: "Preparing",
        payment: "Unpaid"
    },
    {
        id: "ORD-1003",
        table: "Table 08",
        waiter: "Siti",
        branch: "Jakarta Selatan",
        time: "08:45 AM",
        items: [
            { name: "Gulai Ikan", quantity: 2, price: 32000 },
            { name: "Jus Alpukat", quantity: 1, price: 18000 }
        ],
        status: "Pending",
        payment: "Unpaid"
    },
    {
        id: "ORD-1004",
        table: "Table 02",
        waiter: "Rina",
        branch: "Bekasi",
        time: "09:00 AM",
        items: [
            { name: "Ayam Pop", quantity: 2, price: 35000 },
            { name: "Telur Balado", quantity: 1, price: 18000 }
        ],
        status: "Ready",
        payment: "Unpaid"
    },
    {
        id: "ORD-1005",
        table: "Table 06",
        waiter: "Andi",
        branch: "Tangerang",
        time: "09:15 AM",
        items: [
            { name: "Nasi Rendang", quantity: 1, price: 40000 },
            { name: "Es Jeruk", quantity: 2, price: 12000 }
        ],
        status: "Completed",
        payment: "Paid"
    },
    {
        id: "ORD-1006",
        table: "Table 01",
        waiter: "Budi",
        branch: "Jakarta Pusat",
        time: "09:30 AM",
        items: [
            { name: "Gulai Ikan", quantity: 1, price: 32000 },
            { name: "Nasi Putih", quantity: 2, price: 10000 }
        ],
        status: "Pending",
        payment: "Unpaid"
    },
    {
        id: "ORD-1007",
        table: "Table 04",
        waiter: "Siti",
        branch: "Jakarta Selatan",
        time: "09:45 AM",
        items: [
            { name: "Ayam Pop", quantity: 1, price: 35000 },
            { name: "Es Teh Manis", quantity: 1, price: 8000 }
        ],
        status: "Preparing",
        payment: "Unpaid"
    }
];

let currentStatusFilter = "All";

// ========================================
// INVENTORY SAMPLE DATA
// ========================================

let inventory = [
    {
        id: 1,
        name: "Rice",
        category: "Staples",
        quantity: 120,
        unit: "kg",
        minimum: 30,
        supplier: "Beras Jaya",
        branch: "Jakarta Pusat"
    },
    {
        id: 2,
        name: "Cooking Oil",
        category: "Staples",
        quantity: 8,
        unit: "L",
        minimum: 15,
        supplier: "Sumber Pangan",
        branch: "Jakarta Pusat"
    },
    {
        id: 3,
        name: "Chicken",
        category: "Meat",
        quantity: 0,
        unit: "kg",
        minimum: 10,
        supplier: "Fresh Meat Supplier",
        branch: "Jakarta Pusat"
    },
    {
        id: 4,
        name: "Beef",
        category: "Meat",
        quantity: 25,
        unit: "kg",
        minimum: 10,
        supplier: "Fresh Meat Supplier",
        branch: "Jakarta Selatan"
    },
    {
        id: 5,
        name: "Chili",
        category: "Vegetables",
        quantity: 4,
        unit: "kg",
        minimum: 8,
        supplier: "Pasar Induk",
        branch: "Jakarta Selatan"
    },
    {
        id: 6,
        name: "Coconut Milk",
        category: "Dairy",
        quantity: 20,
        unit: "L",
        minimum: 10,
        supplier: "Sumber Pangan",
        branch: "Bekasi"
    },
    {
        id: 7,
        name: "Onions",
        category: "Vegetables",
        quantity: 15,
        unit: "kg",
        minimum: 5,
        supplier: "Pasar Induk",
        branch: "Tangerang"
    },
    {
        id: 8,
        name: "Eggs",
        category: "Dairy",
        quantity: 0,
        unit: "pcs",
        minimum: 30,
        supplier: "Fresh Farm",
        branch: "Jakarta Pusat"
    }
];

let nextInventoryId = 9;
const pendingPurchaseOrders = 4;

let inventorySearch = "";
let inventoryCategory = "All";
let currentSearch = "";

// ========================================
// PAGE INFORMATION
// ========================================

const pageDetails = {
    "Overview": {
        title: "Dashboard Overview",
        subtitle: "Welcome back! Here's what's happening today."
    },
    "Orders": {
        title: "Order Management",
        subtitle: "Monitor customer orders and their current status."
    },
    "Inventory": {
        title: "Inventory Management",
        subtitle: "Monitor ingredient quantities and stock availability."
    },
    "Sales Reports": {
        title: "Sales Reports",
        subtitle: "Review restaurant sales and transaction performance."
    },
    "Branch Performance": {
        title: "Branch Performance",
        subtitle: "Compare operational performance across branches."
    },
    "Settings": {
        title: "System Settings",
        subtitle: "Manage system preferences and configurations."
    },
    "Help & Support": {
        title: "Help & Support",
        subtitle: "Get assistance with the management system."
    }
};

// ========================================
// OTHER PAGE TEMPLATES
// ========================================

const pageTemplates = {
    "Inventory": `
        <div class="page-content">
            <h2>Inventory</h2>
            <p>Track ingredient quantities and stock availability.</p>
            <div class="page-placeholder">
                <h3>Inventory Management</h3>
                <p>This section will contain ingredient quantities,
                reorder levels, stock alerts and supplier information.</p>
            </div>
        </div>
    `,

    "Sales Reports": `
        <div class="page-content">
            <h2>Sales Reports</h2>
            <p>Review restaurant sales and transaction performance.</p>
            <div class="page-placeholder">
                <h3>Sales Reporting</h3>
                <p>This section will contain daily and monthly sales,
                payment methods and popular menu items.</p>
            </div>
        </div>
    `,

    "Branch Performance": `
        <div class="page-content">
            <h2>Branch Performance</h2>
            <p>Compare performance across restaurant branches.</p>
            <div class="page-placeholder">
                <h3>Branch Comparison</h3>
                <p>This section will compare branch sales,
                order volume and stock conditions.</p>
            </div>
        </div>
    `,

    "Settings": `
        <div class="page-content">
            <h2>Settings</h2>
            <p>Manage system preferences and configurations.</p>
            <div class="page-placeholder">
                <h3>System Settings</h3>
                <p>Manage user accounts, roles and system configuration.</p>
            </div>
        </div>
    `,

    "Help & Support": `
        <div class="page-content">
            <h2>Help &amp; Support</h2>
            <p>Find assistance with the management system.</p>
            <div class="page-placeholder">
                <h3>Support</h3>
                <p>Guidance and support information will be provided here.</p>
            </div>
        </div>
    `
};

// ========================================
// HELPER FUNCTIONS
// ========================================

function formatCurrency(amount) {
    return "Rp " + amount.toLocaleString("id-ID");
}

function getOrderTotal(order) {
    return order.items.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );
}

function getSelectedBranch() {
    return document.getElementById("branchSelect")?.value || "all";
}
function getSelectedBranchName() {
    const selector = document.getElementById("branchSelect");

    return selector?.selectedOptions[0]?.textContent.trim() || "";
}
// ========================================
// LOAD BRANCHES FROM SUPABASE
// ========================================


async function loadBranches() {
    const selector = document.getElementById("branchSelect");

    if (!selector) return;

    const { data: { user } } = await supabaseClient.auth.getUser();

    if (!user) return;

    // Get the logged-in user's profile
    const { data: profile, error: profileError } = await supabaseClient
        .from("profiles")
        .select("role, branch_id")
        .eq("id", user.id)
        .single();

    if (profileError || !profile) {
        console.error("Failed to load user profile:", profileError);
        return;
    }

    let query = supabaseClient
        .from("branches")
        .select("id, name")
        .order("id");

    // Staff can only load their assigned branch
    if (profile.role === "staff") {
        query = query.eq("id", profile.branch_id);
    }

    const { data, error } = await query;

    if (error) {
        console.error("Failed to load branches:", error);
        return;
    }

    selector.innerHTML = "";

    // Only Managers can select all branches
    if (profile.role === "manager") {
        selector.innerHTML += `
            <option value="all">All Branches</option>
        `;
    }

    selector.innerHTML += data.map(branch => `
        <option value="${branch.id}">
            ${branch.name}
        </option>
    `).join("");

    if (profile.role === "staff" && data.length > 0) {
        selector.value = String(data[0].id);
    } else {
        selector.value = "all";
    }

    refreshCurrentPage();

    console.log("Branches loaded:", data);
}

function getVisibleOrders() {
    const branch = getSelectedBranch();

    return orders.filter(order => {
        const matchesBranch =
            branch === "all" ||
            order.branch.toLowerCase().replaceAll(" ", "-") === branch;

        const matchesStatus =
            currentStatusFilter === "All" ||
            order.status === currentStatusFilter;

        const matchesSearch =
            order.id.toLowerCase().includes(currentSearch) ||
            order.table.toLowerCase().includes(currentSearch);

        return matchesBranch && matchesStatus && matchesSearch;
    });
}

// ========================================
// ORDER STATUS SUMMARY
// ========================================

function renderOrderSummary() {
    const branch = getSelectedBranch();

    const branchOrders = orders.filter(order => {
        return branch === "all" ||
            order.branch.toLowerCase().replaceAll(" ", "-") === branch;
    });

    const counts = {
        total: branchOrders.length,
        pending: branchOrders.filter(o => o.status === "Pending").length,
        preparing: branchOrders.filter(o => o.status === "Preparing").length,
        ready: branchOrders.filter(o => o.status === "Ready").length
    };

    document.getElementById("orderTotal").textContent = counts.total;
    document.getElementById("orderPending").textContent = counts.pending;
    document.getElementById("orderPreparing").textContent = counts.preparing;
    document.getElementById("orderReady").textContent = counts.ready;
}

// ========================================
// ORDER TABLE
// ========================================

function renderOrders() {
    const tableBody = document.getElementById("ordersTableBody");

    if (!tableBody) return;

    const visibleOrders = getVisibleOrders();

    if (visibleOrders.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-orders">
                    No orders found.
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = visibleOrders.map(order => {
        const total = getOrderTotal(order);

        return `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>${order.table}</td>
                <td>${order.waiter}</td>
                <td>${order.branch}</td>
                <td>${formatCurrency(total)}</td>
                <td>
                    <span class="order-status ${order.status.toLowerCase()}">
                        ${order.status}
                    </span>
                </td>
                <td>
                    <button class="details-button"
                        data-order-id="${order.id}">
                        View Details
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

// ========================================
// ORDER MANAGEMENT PAGE
// ========================================

function renderOrdersPage() {
    currentStatusFilter = "All";
    currentSearch = "";

    pageContent.innerHTML = `
        <div class="page-content">

            <div class="orders-heading">
                <div>
                    <h2>Orders</h2>
                    <p>Manage and monitor customer orders.</p>
                </div>
                <span class="demo-label">Sample Data</span>
            </div>

            <section class="order-summary-grid">

                <div class="order-summary-card">
                    <span>Total Orders</span>
                    <h2 id="orderTotal">0</h2>
                    <p>All orders</p>
                </div>

                <div class="order-summary-card">
                    <span>Pending</span>
                    <h2 id="orderPending">0</h2>
                    <p>Waiting for preparation</p>
                </div>

                <div class="order-summary-card">
                    <span>Preparing</span>
                    <h2 id="orderPreparing">0</h2>
                    <p>Currently in kitchen</p>
                </div>

                <div class="order-summary-card">
                    <span>Ready</span>
                    <h2 id="orderReady">0</h2>
                    <p>Waiting to be served</p>
                </div>

            </section>

            <section class="panel orders-panel">

                <div class="orders-toolbar">
                    <div>
                        <h3>Order List</h3>
                        <p>View and manage restaurant orders.</p>
                    </div>

                    <input
                        type="text"
                        id="orderSearch"
                        placeholder="Search order ID or table..."
                    >
                </div>

                <div class="order-filters">
                    ${["All", "Pending", "Preparing", "Ready", "Completed"]
                        .map(status => `
                            <button
                                class="filter-button ${status === "All" ? "selected" : ""}"
                                data-status="${status}">
                                ${status}
                            </button>
                        `).join("")}
                </div>

                <div class="orders-table-wrapper">
                    <table class="orders-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Table</th>
                                <th>Waiter</th>
                                <th>Branch</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody id="ordersTableBody"></tbody>
                    </table>
                </div>

                <div class="orders-footer">
                    <span id="orderResultCount">Showing orders</span>
                    <span>Order Management</span>
                </div>

            </section>

            <div id="orderModal" class="order-modal">
                <div class="order-modal-content">
                    <button class="modal-close" id="closeOrderModal">&times;</button>
                    <div id="orderModalBody"></div>
                </div>
            </div>

        </div>
    `;

    renderOrderSummary();
    renderOrders();
    connectOrderEvents();
}

// ========================================
// SEARCH AND FILTER EVENTS
// ========================================

function connectOrderEvents() {

    const searchInput = document.getElementById("orderSearch");

    searchInput.addEventListener("input", function() {
        currentSearch = this.value.toLowerCase().trim();
        renderOrders();
        updateOrderCount();
    });

    document.querySelectorAll(".filter-button").forEach(button => {

        button.addEventListener("click", function() {

            currentStatusFilter = this.dataset.status;

            document.querySelectorAll(".filter-button").forEach(btn => {
                btn.classList.remove("selected");
            });

            this.classList.add("selected");

            renderOrders();
            updateOrderCount();
        });
    });

    document.getElementById("ordersTableBody")
        .addEventListener("click", function(event) {

            const button = event.target.closest("[data-order-id]");

            if (!button) return;

            showOrderDetails(button.dataset.orderId);
        });

    document.getElementById("closeOrderModal")
        .addEventListener("click", closeOrderModal);

    document.getElementById("orderModal")
        .addEventListener("click", function(event) {
            if (event.target === this) closeOrderModal();
        });

    document.getElementById("orderModalBody")
        .addEventListener("click", function(event) {

            const button = event.target.closest("[data-update-status]");

            if (!button) return;

            updateOrderStatus(
                button.dataset.orderId,
                button.dataset.updateStatus
            );
        });
}

function updateOrderCount() {
    const count = getVisibleOrders().length;

    document.getElementById("orderResultCount").textContent =
        `Showing ${count} order(s)`;
}

// ========================================
// ORDER DETAILS MODAL
// ========================================

function showOrderDetails(orderId) {

    const order = orders.find(o => o.id === orderId);

    if (!order) return;

    const modal = document.getElementById("orderModal");
    const modalBody = document.getElementById("orderModalBody");

    const total = getOrderTotal(order);

    modalBody.innerHTML = `
        <div class="modal-heading">
            <span class="demo-label">Order Details</span>
            <h2>${order.id}</h2>
            <p>${order.time} · ${order.branch}</p>
        </div>

        <div class="order-detail-info">
            <div>
                <span>Table</span>
                <strong>${order.table}</strong>
            </div>
            <div>
                <span>Waiter</span>
                <strong>${order.waiter}</strong>
            </div>
            <div>
                <span>Payment</span>
                <strong>${order.payment}</strong>
            </div>
            <div>
                <span>Status</span>
                <strong>${order.status}</strong>
            </div>
        </div>

        <h3 class="modal-section-title">Ordered Items</h3>

        <div class="modal-items">
            ${order.items.map(item => `
                <div class="modal-item">
                    <div>
                        <strong>${item.name}</strong>
                        <p>Quantity: ${item.quantity}</p>
                    </div>
                    <strong>${formatCurrency(item.price * item.quantity)}</strong>
                </div>
            `).join("")}
        </div>

        <div class="modal-total">
            <span>Total Amount</span>
            <strong>${formatCurrency(total)}</strong>
        </div>

        <h3 class="modal-section-title">Update Order Status</h3>

        <div class="status-actions">
            ${["Pending", "Preparing", "Ready", "Completed"]
                .map(status => `
                    <button
                        class="status-update-button ${order.status === status ? "current" : ""}"
                        data-order-id="${order.id}"
                        data-update-status="${status}"
                        ${order.status === status ? "disabled" : ""}>
                        ${status}
                    </button>
                `).join("")}
        </div>
    `;

    modal.classList.add("show");
}

function closeOrderModal() {
    document.getElementById("orderModal").classList.remove("show");
}

// ========================================
// UPDATE ORDER STATUS
// ========================================

function updateOrderStatus(orderId, newStatus) {

    const order = orders.find(o => o.id === orderId);

    if (!order) return;

    order.status = newStatus;

    if (newStatus === "Completed") {
        order.payment = "Paid";
    }

    refreshCurrentPage();

    // Refresh the order details modal
    showOrderDetails(orderId);
}

// ========================================
// BRANCH SELECTOR
// ========================================
function getBranchMetrics() {
    const branch = getSelectedBranch();
    const branchName = getSelectedBranchName();

    const branchOrders = orders.filter(order =>
        branch === "all" || order.branch === branchName
    );

    const paidOrders = branchOrders.filter(order =>
        order.payment === "Paid"
    );

    const revenue = paidOrders.reduce(
        (total, order) => total + getOrderTotal(order), 0
    );

    const branchInventory = inventory.filter(item =>
        branch === "all" || item.branch === branchName
    );

    const lowStock = branchInventory.filter(item =>
        getInventoryStatus(item) !== "In Stock"
    ).length;

    return {
        sales: revenue,
        orders: branchOrders.length,
        average: paidOrders.length
            ? Math.round(revenue / paidOrders.length)
            : 0,
        stock: lowStock
    };
}

function refreshCurrentPage() {
    const metrics = getBranchMetrics();

    // Update Overview cards if they are visible
    const sales = document.getElementById("totalSales");
    const orderCount = document.getElementById("totalOrders");
    const average = document.getElementById("averageOrder");
    const stock = document.getElementById("lowStock");

    if (sales) sales.textContent = formatCurrency(metrics.sales);
    if (orderCount) orderCount.textContent = metrics.orders;
    if (average) average.textContent = formatCurrency(metrics.average);
    if (stock) stock.textContent = metrics.stock + " Items";

    // Update Orders
    if (document.getElementById("ordersTableBody")) {
        renderOrderSummary();
        renderOrders();
        updateOrderCount();
    }

    // Update Inventory
    if (document.getElementById("inventoryTableBody")) {
        renderInventorySummary();
        renderInventoryTable();
        updateInventoryCount();
    }

    // Update Sales Reports
    if (typeof renderSalesReports === "function" &&
        document.querySelector(".sales-report-grid")) {
        renderSalesReports();
    }
}
function connectBranchSelector() {
    const selector = document.getElementById("branchSelect");

    if (!selector) return;

    // Use onchange to prevent duplicate event listeners
    selector.onchange = function() {
        refreshCurrentPage();
    };

    refreshCurrentPage();
}

async function loadInventory() {
    const selector = document.getElementById("branchSelect");
    const selectedBranch = selector?.value || "all";

    let query = supabaseClient
        .from("stock")
        .select(`
            id,
            branch_id,
            ingredient_id,
            quantity,
            minimum_stock,
            branches ( name ),
            ingredients ( name, category, unit )
        `);

    // Filter inventory by selected branch
    if (selectedBranch !== "all") {
        query = query.eq("branch_id", Number(selectedBranch));
    }

    const { data, error } = await query;

    if (error) {
        console.error("Error loading inventory:", error);
        alert("Could not load inventory from the database.");
        return;
    }

    if (!data) return;

    console.log("Inventory loaded from Supabase:", data);

    inventory = data.map(row => {
        const sample = inventory.find(
            item =>
                item.name === row.ingredients.name &&
                item.branch === row.branches.name
        );

        return {
            id: row.id,
            ingredientId: row.ingredient_id,
            branchId: row.branch_id,
            name: row.ingredients.name,
            category: row.ingredients.category,
            quantity: Number(row.quantity),
            unit: row.ingredients.unit,
            minimum: Number(row.minimum_stock),
            supplier: sample?.supplier || "Not assigned",
            branch: row.branches.name
        };
    });

    renderInventorySummary();
    renderInventoryTable();
    updateInventoryCount();
}

// ========================================
// INVENTORY MANAGEMENT
// ========================================

function getInventoryStatus(item) {
    if (item.quantity <= 0) {
        return "Out of Stock";
    }

    if (item.quantity <= item.minimum) {
        return "Low Stock";
    }

    return "In Stock";
}

function getVisibleInventory() {
    const branch = getSelectedBranch();

    return inventory.filter(item => {
        const matchesBranch =
            branch === "all" ||
            item.branch.toLowerCase().replaceAll(" ", "-") === branch;

        const matchesSearch =
            item.name.toLowerCase().includes(inventorySearch) ||
            item.supplier.toLowerCase().includes(inventorySearch);

        const matchesCategory =
            inventoryCategory === "All" ||
            item.category === inventoryCategory;

        return matchesBranch && matchesSearch && matchesCategory;
    });
}

function renderInventorySummary() {
    const branch = getSelectedBranch();

    const items = inventory.filter(item =>
        branch === "all" ||
        item.branch.toLowerCase().replaceAll(" ", "-") === branch
    );

    const lowStock = items.filter(item =>
        getInventoryStatus(item) === "Low Stock"
    ).length;

    const outOfStock = items.filter(item =>
        getInventoryStatus(item) === "Out of Stock"
    ).length;

    document.getElementById("inventoryTotal").textContent =
        items.length;

    document.getElementById("inventoryLow").textContent =
        lowStock;

    document.getElementById("inventoryOut").textContent =
        outOfStock;

    document.getElementById("inventoryPurchase").textContent =
        pendingPurchaseOrders;
}

function renderInventoryTable() {
    const tableBody = document.getElementById("inventoryTableBody");

    if (!tableBody) return;

    const items = getVisibleInventory();

    if (items.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-orders">
                    No ingredients found.
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = items.map(item => {
        const status = getInventoryStatus(item);

        return `
            <tr>
                <td><strong>${item.name}</strong></td>
                <td>${item.category}</td>
                <td>${item.quantity} ${item.unit}</td>
                <td>${item.minimum} ${item.unit}</td>
                <td>
                    <span class="inventory-status ${status.toLowerCase().replaceAll(" ", "-")}">
                        ${status}
                    </span>
                </td>
                <td>${item.supplier}</td>
                <td>
                    <div class="stock-actions">
                        <button class="stock-button"
                            data-stock-action="decrease"
                            data-id="${item.id}">−</button>

                        <button class="stock-button"
                            data-stock-action="increase"
                            data-id="${item.id}">+</button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

function renderInventoryPage() {
    inventorySearch = "";
    inventoryCategory = "All";

    pageContent.innerHTML = `
        <div class="page-content">

            <div class="orders-heading">
                <div>
                    <h2>Inventory</h2>
                    <p>Monitor ingredient quantities and stock availability.</p>
                </div>

                
            </div>

            <section class="order-summary-grid">

                <div class="order-summary-card">
                    <span>Total Ingredients</span>
                    <h2 id="inventoryTotal">0</h2>
                    <p>Tracked ingredients</p>
                </div>

                <div class="order-summary-card">
                    <span>Low Stock</span>
                    <h2 id="inventoryLow">0</h2>
                    <p>Require attention</p>
                </div>

                <div class="order-summary-card">
                    <span>Out of Stock</span>
                    <h2 id="inventoryOut">0</h2>
                    <p>Currently unavailable</p>
                </div>

                <div class="order-summary-card">
                    <span>Pending Purchases</span>
                    <h2 id="inventoryPurchase">0</h2>
                    <p>Purchase orders</p>
                </div>

            </section>

            <section class="panel orders-panel">

                <div class="orders-toolbar">
                    <div>
                        <h3>Ingredient Inventory</h3>
                        <p>View and manage restaurant stock.</p>
                    </div>

                    <button class="add-ingredient-button"
                        id="addIngredientButton">
                        + Add Ingredient
                    </button>
                </div>

                <div class="orders-toolbar">

                    <input
                        type="text"
                        id="inventorySearch"
                        placeholder="Search ingredients or suppliers..."
                    >

                    <select id="inventoryCategory">
                        <option value="All">All Categories</option>
                        <option value="Staples">Staples</option>
                        <option value="Meat">Meat</option>
                        <option value="Vegetables">Vegetables</option>
                        <option value="Dairy">Dairy</option>
                    </select>

                </div>

                <div class="orders-table-wrapper">
                    <table class="orders-table">

                        <thead>
                            <tr>
                                <th>Ingredient</th>
                                <th>Category</th>
                                <th>Available Stock</th>
                                <th>Minimum Stock</th>
                                <th>Status</th>
                                <th>Supplier</th>
                                <th>Adjust Stock</th>
                            </tr>
                        </thead>

                        <tbody id="inventoryTableBody"></tbody>

                    </table>
                </div>

                <div class="orders-footer">
                    <span id="inventoryResultCount">
                        Showing ingredients
                    </span>
                    <span>Inventory Management</span>
                </div>

            </section>

            <div id="inventoryModal" class="order-modal">
                <div class="order-modal-content">

                    <button class="modal-close"
                        id="closeInventoryModal">&times;</button>

                    <h2>Add Ingredient</h2>
                    <p>Enter the new ingredient information.</p>

                    <form id="inventoryForm" class="inventory-form">

                        <label>Ingredient Name</label>
                        <input type="text" id="ingredientName"
                            placeholder="e.g. Rice" required>

                        <label>Category</label>
                        <select id="ingredientCategory" required>
                            <option value="Staples">Staples</option>
                            <option value="Meat">Meat</option>
                            <option value="Vegetables">Vegetables</option>
                            <option value="Dairy">Dairy</option>
                        </select>

                        <label>Quantity</label>
                        <input type="number" id="ingredientQuantity"
                            min="0" step="any" required>

                        <label>Unit</label>
                        <input type="text" id="ingredientUnit"
                            placeholder="kg, L, pcs..." required>

                        <label>Minimum Stock</label>
                        <input type="number" id="ingredientMinimum"
                            min="0" step="any" required>

                        <label>Supplier</label>
                        <input type="text" id="ingredientSupplier"
                            placeholder="Supplier name" required>

                        <button type="submit" class="add-ingredient-button">
                            Save Ingredient
                        </button>

                    </form>
                </div>
            </div>

        </div>
    `;

    renderInventorySummary();
    renderInventoryTable();
    connectInventoryEvents();
    loadInventory();
}

function connectInventoryEvents() {

    document.getElementById("inventorySearch")
        .addEventListener("input", function() {

            inventorySearch = this.value.toLowerCase().trim();

            renderInventoryTable();
            updateInventoryCount();
        });

    document.getElementById("inventoryCategory")
        .addEventListener("change", function() {

            inventoryCategory = this.value;

            renderInventoryTable();
            updateInventoryCount();
        });

    document.getElementById("inventoryTableBody")
    .addEventListener("click", async function(event) {

        const button = event.target.closest("[data-stock-action]");

        if (!button) return;

        const item = inventory.find(
            ingredient => ingredient.id === Number(button.dataset.id)
        );

        if (!item) return;

        let newQuantity = Number(item.quantity);

        if (button.dataset.stockAction === "increase") {
            newQuantity++;
        } else if (button.dataset.stockAction === "decrease") {
            newQuantity = Math.max(0, newQuantity - 1);
        }

        button.disabled = true;

        const { error } = await supabaseClient
            .from("stock")
            .update({ quantity: newQuantity })
            .eq("id", item.id);

        if (error) {
            console.error("Stock update failed:", error);
            alert("Could not update stock. Please try again.");
            button.disabled = false;
            return;
        }

        item.quantity = newQuantity;

        renderInventorySummary();
        renderInventoryTable();
        updateInventoryCount();
    });

    document.getElementById("addIngredientButton")
        .addEventListener("click", function() {

            document.getElementById("inventoryModal")
                .classList.add("show");
        });

    document.getElementById("closeInventoryModal")
        .addEventListener("click", closeInventoryModal);

    document.getElementById("inventoryModal")
        .addEventListener("click", function(event) {

            if (event.target === this) {
                closeInventoryModal();
            }
        });

    document.getElementById("inventoryForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const form = this;
        const saveButton = form.querySelector("button[type='submit']");

        const name = document.getElementById("ingredientName").value.trim();
        const category = document.getElementById("ingredientCategory").value;
        const quantity = Number(document.getElementById("ingredientQuantity").value);
        const unit = document.getElementById("ingredientUnit").value.trim();
        const minimum = Number(document.getElementById("ingredientMinimum").value);

        const selectedBranch = getSelectedBranch();

        saveButton.disabled = true;
        saveButton.textContent = "Saving...";

        try {
            // Get the selected branch ID from Supabase
            const { data: branches, error: branchError } = await supabaseClient
                .from("branches")
                .select("id, name");

            if (branchError) throw branchError;

            const branch = selectedBranch === "all"
                ? branches.find(b => b.name === "Jakarta Pusat")
                : branches.find(
                    b => b.name.toLowerCase().replaceAll(" ", "-") === selectedBranch
                );

            if (!branch) {
                throw new Error("Could not find the selected branch.");
            }

            // Insert the ingredient
            const { data: ingredient, error: ingredientError } = await supabaseClient
                .from("ingredients")
                .insert({
                    name: name,
                    category: category,
                    unit: unit
                })
                .select()
                .single();

            if (ingredientError) throw ingredientError;

            // Insert its stock record
            const { error: stockError } = await supabaseClient
                .from("stock")
                .insert({
                    branch_id: branch.id,
                    ingredient_id: ingredient.id,
                    quantity: quantity,
                    minimum_stock: minimum
                });

            if (stockError) throw stockError;

            alert("Ingredient added successfully!");

            closeInventoryModal();
            form.reset();

            await loadInventory();

            renderInventorySummary();
            renderInventoryTable();
            updateInventoryCount();

        } catch (error) {
            console.error("Add ingredient failed:", error);
            alert("Could not add ingredient: " + error.message);

        } finally {
            saveButton.disabled = false;
            saveButton.textContent = "Save Ingredient";
        }
    });
            closeInventoryModal();

            renderInventorySummary();
            renderInventoryTable();
            updateInventoryCount();

            document.getElementById("inventoryForm").reset();
        };


function closeInventoryModal() {
    document.getElementById("inventoryModal").classList.remove("show");
}

function updateInventoryCount() {
    const count = getVisibleInventory().length;

    document.getElementById("inventoryResultCount").textContent =
        `Showing ${count} ingredient(s)`;
}

 // ========================================
 // SALES REPORTS
 // ========================================

function getPaidOrders() {
    const branch = getSelectedBranch();

    return orders.filter(order =>
        order.payment === "Paid" &&
        (branch === "all" ||
        order.branch.toLowerCase().replaceAll(" ", "-") === branch)
    );
}

function getSalesMetrics() {
    const paidOrders = getPaidOrders();

    const revenue = paidOrders.reduce(
        (total, order) => total + getOrderTotal(order), 0
    );

    const totalOrders = paidOrders.length;

    const averageOrder = totalOrders > 0
        ? revenue / totalOrders
        : 0;

    const menuSales = {};

    paidOrders.forEach(order => {
        order.items.forEach(item => {
            menuSales[item.name] =
                (menuSales[item.name] || 0) + item.quantity;
        });
    });

    const popularItem = Object.entries(menuSales)
        .sort((a, b) => b[1] - a[1])[0];

    return {
        revenue,
        totalOrders,
        averageOrder,
        popularItem: popularItem ? popularItem[0] : "No sales"
    };
}

function renderSalesReports() {
    const metrics = getSalesMetrics();
    const paidOrders = getPaidOrders();

    const branchSales = {};

    paidOrders.forEach(order => {
        branchSales[order.branch] =
            (branchSales[order.branch] || 0) + getOrderTotal(order);
    });

    const menuSales = {};

    paidOrders.forEach(order => {
        order.items.forEach(item => {
            menuSales[item.name] =
                (menuSales[item.name] || 0) + item.quantity;
        });
    });

    const popularItems = Object.entries(menuSales)
        .sort((a, b) => b[1] - a[1]);

    const paymentMethods = {
        Cash: 0,
        QRIS: 0,
        Card: 0
    };

    // Illustrative payment method distribution.
    paidOrders.forEach((order, index) => {
        const methods = ["Cash", "QRIS", "Card"];
        const method = methods[index % methods.length];
        paymentMethods[method]++;
    });

    const maxBranchSales = Math.max(
        ...Object.values(branchSales),
        1
    );

    const maxMenuSales = Math.max(
        ...popularItems.map(item => item[1]),
        1
    );

    pageContent.innerHTML = `
        <div class="page-content">

            <div class="orders-heading">
                <div>
                    <h2>Sales Reports</h2>
                    <p>Review revenue and restaurant sales performance.</p>
                </div>
                <span class="demo-label">Sample Data</span>
            </div>

            <section class="order-summary-grid">

                <div class="order-summary-card">
                    <span>Total Revenue</span>
                    <h2>${formatCurrency(metrics.revenue)}</h2>
                    <p>Paid transactions</p>
                </div>

                <div class="order-summary-card">
                    <span>Total Orders</span>
                    <h2>${metrics.totalOrders}</h2>
                    <p>Completed and paid</p>
                </div>

                <div class="order-summary-card">
                    <span>Average Order Value</span>
                    <h2>${formatCurrency(metrics.averageOrder)}</h2>
                    <p>Revenue per paid order</p>
                </div>

                <div class="order-summary-card">
                    <span>Top Selling Item</span>
                    <h2 class="sales-top-item">${metrics.popularItem}</h2>
                    <p>By quantity sold</p>
                </div>

            </section>

            <div class="sales-report-grid">

                <section class="panel sales-panel">
                    <h3>Sales by Branch</h3>
                    <p>Revenue from paid transactions.</p>

                    <div class="sales-bars">
                        ${
                            Object.entries(branchSales).length
                            ? Object.entries(branchSales).map(([branch, amount]) => `
                                <div class="sales-bar-row">
                                    <div class="sales-bar-label">
                                        <span>${branch}</span>
                                        <strong>${formatCurrency(amount)}</strong>
                                    </div>
                                    <div class="sales-bar-track">
                                        <div class="sales-bar-fill"
                                            style="width: ${(amount / maxBranchSales) * 100}%">
                                        </div>
                                    </div>
                                </div>
                            `).join("")
                            : `<p class="sales-empty">No paid sales available.</p>`
                        }
                    </div>
                </section>

                <section class="panel sales-panel">
                    <h3>Popular Menu Items</h3>
                    <p>Items ranked by quantity sold.</p>

                    <div class="popular-items">
                        ${
                            popularItems.length
                            ? popularItems.map(([name, quantity], index) => `
                                <div class="popular-item">
                                    <span class="popular-rank">${index + 1}</span>
                                    <span class="popular-name">${name}</span>
                                    <strong>${quantity} sold</strong>
                                </div>
                            `).join("")
                            : `<p class="sales-empty">No sales available.</p>`
                        }
                    </div>
                </section>

            </div>

            <section class="panel sales-panel payment-panel">
                <h3>Payment Method Breakdown</h3>
                <p>Illustrative distribution of paid transactions.</p>

                <div class="payment-methods">
                    ${Object.entries(paymentMethods).map(([method, count]) => `
                        <div class="payment-method">
                            <span>${method}</span>
                            <strong>${count}</strong>
                        </div>
                    `).join("")}
                </div>
            </section>

            <section class="panel sales-panel">
                <h3>Transaction History</h3>
                <p>Completed and paid orders.</p>

                <div class="orders-table-wrapper">
                    <table class="orders-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Branch</th>
                                <th>Time</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Payment</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${
                                paidOrders.length
                                ? paidOrders.map(order => `
                                    <tr>
                                        <td><strong>${order.id}</strong></td>
                                        <td>${order.branch}</td>
                                        <td>${order.time}</td>
                                        <td>${order.items.reduce(
                                            (sum, item) => sum + item.quantity, 0
                                        )}</td>
                                        <td>${formatCurrency(getOrderTotal(order))}</td>
                                        <td><span class="inventory-status in-stock">Paid</span></td>
                                    </tr>
                                `).join("")
                                : `<tr><td colspan="6" class="empty-orders">No paid transactions found.</td></tr>`
                            }
                        </tbody>
                    </table>
                </div>
            </section>

        </div>
    `;
}

// ========================================
// BRANCH PERFORMANCE
// ========================================

function getBranchPerformance() {
    const branches = [
        "Jakarta Pusat",
        "Jakarta Selatan",
        "Bekasi",
        "Tangerang"
    ];

    return branches.map(branch => {
        const branchOrders = orders.filter(
            order => order.branch === branch
        );

        const paidOrders = branchOrders.filter(
            order => order.payment === "Paid"
        );

        const completedOrders = branchOrders.filter(
            order => order.status === "Completed"
        );

        const revenue = paidOrders.reduce(
            (total, order) => total + getOrderTotal(order),
            0
        );

        const averageOrder = paidOrders.length
            ? revenue / paidOrders.length
            : 0;

        const branchInventory = inventory.filter(
            item => item.branch === branch
        );

        const lowStock = branchInventory.filter(
            item => getInventoryStatus(item) !== "In Stock"
        ).length;

        const completionRate = branchOrders.length
            ? (completedOrders.length / branchOrders.length) * 100
            : 0;

        return {
            name: branch,
            revenue,
            totalOrders: branchOrders.length,
            paidOrders: paidOrders.length,
            averageOrder,
            completedOrders: completedOrders.length,
            completionRate,
            lowStock
        };
    });
}


function renderBranchPerformance() {
    const branches = getBranchPerformance();

    const totalRevenue = branches.reduce(
        (sum, branch) => sum + branch.revenue, 0
    );

    const totalOrders = branches.reduce(
        (sum, branch) => sum + branch.totalOrders, 0
    );

    const totalLowStock = branches.reduce(
        (sum, branch) => sum + branch.lowStock, 0
    );

    const bestBranch = [...branches].sort(
        (a, b) => b.revenue - a.revenue
    )[0];

    const maxRevenue = Math.max(
        ...branches.map(branch => branch.revenue),
        1
    );

    pageContent.innerHTML = `
        <div class="page-content">

            <div class="orders-heading">
                <div>
                    <h2>Branch Performance</h2>
                    <p>Compare sales and operational performance across branches.</p>
                </div>
                <span class="demo-label">Sample Data</span>
            </div>

            <section class="order-summary-grid">

                <div class="order-summary-card">
                    <span>Total Branch Revenue</span>
                    <h2>${formatCurrency(totalRevenue)}</h2>
                    <p>All branches combined</p>
                </div>

                <div class="order-summary-card">
                    <span>Total Orders</span>
                    <h2>${totalOrders}</h2>
                    <p>Across all branches</p>
                </div>

                <div class="order-summary-card">
                    <span>Top Performing Branch</span>
                    <h2>${bestBranch.name}</h2>
                    <p>${formatCurrency(bestBranch.revenue)} revenue</p>
                </div>

                <div class="order-summary-card">
                    <span>Low Stock Items</span>
                    <h2>${totalLowStock}</h2>
                    <p>Across all branches</p>
                </div>

            </section>

            <section class="panel branch-performance-panel">
                <h3>Revenue Comparison</h3>
                <p>Revenue generated by each branch from paid orders.</p>

                <div class="branch-chart">
                    ${branches.map(branch => `
                        <div class="branch-chart-row">
                            <div class="branch-chart-info">
                                <strong>${branch.name}</strong>
                                <span>${formatCurrency(branch.revenue)}</span>
                            </div>

                            <div class="branch-chart-track">
                                <div class="branch-chart-fill"
                                    style="width: ${(branch.revenue / maxRevenue) * 100}%">
                                </div>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </section>

            <section class="panel branch-performance-panel">
                <h3>Branch Comparison</h3>
                <p>Detailed operational statistics for each branch.</p>

                <div class="orders-table-wrapper">
                    <table class="orders-table">
                        <thead>
                            <tr>
                                <th>Branch</th>
                                <th>Revenue</th>
                                <th>Total Orders</th>
                                <th>Average Order</th>
                                <th>Completion Rate</th>
                                <th>Low Stock</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${branches.map(branch => `
                                <tr>
                                    <td><strong>${branch.name}</strong></td>
                                    <td>${formatCurrency(branch.revenue)}</td>
                                    <td>${branch.totalOrders}</td>
                                    <td>${formatCurrency(branch.averageOrder)}</td>
                                    <td>${branch.completionRate.toFixed(1)}%</td>
                                    <td>
                                        <span class="inventory-status ${
                                            branch.lowStock > 0 ? "low-stock" : "in-stock"
                                        }">
                                            ${branch.lowStock}
                                        </span>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </section>

        </div>
    `;
}

const defaultSettings = {
    restaurantName: "Restoran Sederhana",
    defaultBranch: "all",
    currency: "IDR",
    orderNotifications: true,
    lowStockNotifications: true,
    dailySalesSummary: false,
    autoBackup: true,
    sessionTimeout: "30"
};

function getSettings() {
    const saved = localStorage.getItem("restaurantSettings");

    return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : { ...defaultSettings };
}

function saveSettings() {
    const settings = {
        restaurantName: document.getElementById("settingRestaurantName").value,
        defaultBranch: document.getElementById("settingDefaultBranch").value,
        currency: document.getElementById("settingCurrency").value,
        orderNotifications: document.getElementById("orderNotifications").checked,
        lowStockNotifications: document.getElementById("lowStockNotifications").checked,
        dailySalesSummary: document.getElementById("dailySalesSummary").checked,
        autoBackup: document.getElementById("autoBackup").checked,
        sessionTimeout: document.getElementById("sessionTimeout").value
    };

    localStorage.setItem("restaurantSettings", JSON.stringify(settings));

    const message = document.getElementById("settingsMessage");
    message.textContent = "Settings saved successfully.";
    message.style.color = "#16834a";
}

function renderSettings() {
    const settings = getSettings();

    pageContent.innerHTML = `
        <div class="settings-page">

            <div class="settings-heading">
                <h2>System Settings</h2>
                <p>Manage your restaurant system preferences and configurations.</p>
            </div>

            <section class="settings-panel">
                <div class="settings-panel-heading">
                    <h3>General Settings</h3>
                    <p>Configure basic restaurant information.</p>
                </div>

                <div class="settings-form-grid">
                    <div class="settings-field">
                        <label for="settingRestaurantName">Restaurant Name</label>
                        <input type="text" id="settingRestaurantName"
                            value="${settings.restaurantName}">
                    </div>

                    <div class="settings-field">
                        <label for="settingDefaultBranch">Default Branch</label>
                        <select id="settingDefaultBranch">
                            <option value="all">All Branches</option>
                            <option value="jakarta-pusat">Jakarta Pusat</option>
                            <option value="jakarta-selatan">Jakarta Selatan</option>
                            <option value="bekasi">Bekasi</option>
                            <option value="tangerang">Tangerang</option>
                        </select>
                    </div>

                    <div class="settings-field">
                        <label for="settingCurrency">Currency</label>
                        <select id="settingCurrency">
                            <option value="IDR">Indonesian Rupiah (IDR)</option>
                        </select>
                    </div>
                </div>
            </section>

            <section class="settings-panel">
                <div class="settings-panel-heading">
                    <h3>Notifications</h3>
                    <p>Choose which system notifications you want to receive.</p>
                </div>

                <div class="settings-option">
                    <div>
                        <strong>Order Updates</strong>
                        <p>Receive notifications when order statuses change.</p>
                    </div>
                    <input type="checkbox" id="orderNotifications"
                        ${settings.orderNotifications ? "checked" : ""}>
                </div>

                <div class="settings-option">
                    <div>
                        <strong>Low Stock Alerts</strong>
                        <p>Get notified when inventory reaches its minimum level.</p>
                    </div>
                    <input type="checkbox" id="lowStockNotifications"
                        ${settings.lowStockNotifications ? "checked" : ""}>
                </div>

                <div class="settings-option">
                    <div>
                        <strong>Daily Sales Summary</strong>
                        <p>Enable a daily sales summary notification.</p>
                    </div>
                    <input type="checkbox" id="dailySalesSummary"
                        ${settings.dailySalesSummary ? "checked" : ""}>
                </div>
            </section>

            <section class="settings-panel">
                <div class="settings-panel-heading">
                    <h3>Security & Backup</h3>
                    <p>Configure basic system preferences.</p>
                </div>

                <div class="settings-option">
                    <div>
                        <strong>Automatic Backup</strong>
                        <p>Enable the automatic backup preference.</p>
                    </div>
                    <input type="checkbox" id="autoBackup"
                        ${settings.autoBackup ? "checked" : ""}>
                </div>

                <div class="settings-field settings-timeout">
                    <label for="sessionTimeout">Session Timeout</label>
                    <select id="sessionTimeout">
                        <option value="15">15 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="60">60 minutes</option>
                        <option value="120">120 minutes</option>
                    </select>
                </div>

                <div class="settings-security-note">
                    <strong>Security Information</strong>
                    <p>
                        The system design includes individual user accounts,
                        encrypted connections, access controls, audit logs,
                        and regular off-site backups. These protections require
                        backend implementation.
                    </p>
                </div>
            </section>

            <div class="settings-actions">
                <span id="settingsMessage"></span>
                <button class="primary-btn" id="saveSettingsButton">
                    Save Changes
                </button>
            </div>

        </div>
    `;

    document.getElementById("settingDefaultBranch").value = settings.defaultBranch;
    document.getElementById("settingCurrency").value = settings.currency;
    document.getElementById("sessionTimeout").value = settings.sessionTimeout;

    document.getElementById("saveSettingsButton").addEventListener("click", saveSettings);
}

const helpFAQs = [
    {
        question: "How do I create a new order?",
        answer: "Open the Orders page and use the New Order option to enter the table number, waiter, and ordered menu items. Submit the order to add it to the order list."
    },
    {
        question: "How do I update an order status?",
        answer: "Go to the Orders page, select the relevant order, and change its status. Available statuses include Pending, Preparing, Ready, and Completed."
    },
    {
        question: "How do I manage inventory?",
        answer: "Open Inventory to view ingredient quantities and stock conditions. Use the adjustment controls to increase or decrease stock, or use Add Ingredient to register a new item."
    },
    {
        question: "How can I view sales performance?",
        answer: "Open Sales Reports to review revenue, order totals, average order value, popular menu items, and transaction history."
    },
    {
        question: "How do I compare restaurant branches?",
        answer: "Open Branch Performance to compare revenue, order volume, average order value, completion rates, and low-stock items across branches."
    },
    {
        question: "Why are my dashboard figures changing when I switch branches?",
        answer: "The dashboard filters its sample operational data according to the selected branch. Select All Branches to view combined figures."
    },
    {
        question: "Are my changes permanently stored?",
        answer: "Settings preferences are stored in your browser. Orders and inventory currently use sample in-memory data and reset when the page is refreshed."
    }
];

function renderFAQs(searchTerm = "") {
    const container = document.getElementById("faqList");
    if (!container) return;

    const filteredFAQs = helpFAQs.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filteredFAQs.length === 0) {
        container.innerHTML = `
            <p class="faq-empty">No matching questions found.</p>
        `;
        return;
    }

    container.innerHTML = filteredFAQs.map((faq, index) => `
        <details class="faq-item">
            <summary>${faq.question}</summary>
            <p>${faq.answer}</p>
        </details>
    `).join("");
}

function renderHelpSupport() {
    pageContent.innerHTML = `
        <div class="help-page">

            <div class="help-heading">
                <h2>Help & Support</h2>
                <p>Find answers and get assistance with the restaurant management system.</p>
            </div>

            <section class="help-welcome">
                <div>
                    <h2>How can we help you?</h2>
                    <p>Search for answers or browse our support resources.</p>
                </div>

                <div class="help-search">
                    <input
                        type="text"
                        id="helpSearch"
                        placeholder="Search for a question or topic..."
                    >
                    <span>⌕</span>
                </div>
            </section>

            <section class="help-section">
                <div class="help-section-heading">
                    <h3>Frequently Asked Questions</h3>
                    <p>Find answers to common questions about the system.</p>
                </div>

                <div id="faqList" class="faq-list"></div>
            </section>

            <section class="help-section">
                <div class="help-section-heading">
                    <h3>Quick Guides</h3>
                    <p>Learn how to use the main dashboard features.</p>
                </div>

                <div class="help-guide-grid">
                    <div class="help-guide-card">
                        <div class="help-guide-icon">▤</div>
                        <h4>Order Management</h4>
                        <p>Learn how to monitor orders and update their status.</p>
                    </div>

                    <div class="help-guide-card">
                        <div class="help-guide-icon">▣</div>
                        <h4>Inventory Management</h4>
                        <p>Monitor ingredient quantities and identify low stock.</p>
                    </div>

                    <div class="help-guide-card">
                        <div class="help-guide-icon">▥</div>
                        <h4>Sales & Reports</h4>
                        <p>Understand sales figures and compare branch performance.</p>
                    </div>
                </div>
            </section>

            <section class="help-section">
                <div class="help-section-heading">
                    <h3>Contact Support</h3>
                    <p>Submit a request if you need additional assistance.</p>
                </div>

                <form id="supportForm" class="support-form">
                    <div class="settings-form-grid">
                        <div class="settings-field">
                            <label for="supportName">Your Name</label>
                            <input type="text" id="supportName"
                                placeholder="Enter your name" required>
                        </div>

                        <div class="settings-field">
                            <label for="supportEmail">Email Address</label>
                            <input type="email" id="supportEmail"
                                placeholder="Enter your email" required>
                        </div>

                        <div class="settings-field">
                            <label for="supportCategory">Issue Category</label>
                            <select id="supportCategory" required>
                                <option value="">Select a category</option>
                                <option>Orders</option>
                                <option>Inventory</option>
                                <option>Sales Reports</option>
                                <option>Branch Performance</option>
                                <option>Account & Security</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div class="settings-field">
                            <label for="supportPriority">Priority</label>
                            <select id="supportPriority" required>
                                <option value="Low">Low</option>
                                <option value="Medium" selected>Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>

                    <div class="settings-field support-description">
                        <label for="supportDescription">Describe Your Issue</label>
                        <textarea id="supportDescription"
                            placeholder="Explain the problem you are experiencing..."
                            rows="5" required></textarea>
                    </div>

                    <div class="support-form-actions">
                        <span id="supportMessage"></span>
                        <button type="submit" class="primary-btn">
                            Submit Request
                        </button>
                    </div>
                </form>
            </section>

            <div class="help-footer">
                <strong>Restoran Sederhana Support Center</strong>
                <p>For assistance with system operations and technical issues.</p>
                <span>Support requests are currently recorded as demonstration data.</span>
            </div>

        </div>
    `;

    renderFAQs();

    document.getElementById("helpSearch").addEventListener("input", function() {
        renderFAQs(this.value);
    });

    document.getElementById("supportForm").addEventListener("submit", function(event) {
        event.preventDefault();

        const request = {
            name: document.getElementById("supportName").value,
            email: document.getElementById("supportEmail").value,
            category: document.getElementById("supportCategory").value,
            priority: document.getElementById("supportPriority").value,
            description: document.getElementById("supportDescription").value,
            submittedAt: new Date().toLocaleString("id-ID")
        };

        const requests = JSON.parse(
            localStorage.getItem("supportRequests") || "[]"
        );

        requests.push(request);

        localStorage.setItem("supportRequests", JSON.stringify(requests));

        document.getElementById("supportMessage").textContent =
            "Your support request has been submitted.";

        document.getElementById("supportMessage").style.color = "#16834a";

        this.reset();
    });
}

// ========================================
// PAGE NAVIGATION
// ========================================

function showPage(pageName) {

    const details = pageDetails[pageName];

    if (!details) return;

    document.querySelectorAll(".nav-link").forEach(link => {

        const label = link.textContent.trim()
            .replace(/^[^\w&]+/, "").trim();

        link.classList.toggle("active", label === pageName);
    });

    topbarTitle.textContent = details.title;
    topbarSubtitle.textContent = details.subtitle;

    if (pageName === "Overview") {
        pageContent.innerHTML = originalDashboard;
        connectBranchSelector();
        return;
    }

    if (pageName === "Orders") {
        renderOrdersPage();
        return;
    }
    if (pageName === "Inventory") {
    renderInventoryPage();
    return;
    }
    if (pageName === "Sales Reports") {
    renderSalesReports();
    return;
}
if (pageName === "Branch Performance") {
    renderBranchPerformance();
    return;
}
if (pageName === "Settings") {
    renderSettings();
    return;
}
if (pageName === "Help & Support") {
    renderHelpSupport();
    return;
}
    pageContent.innerHTML = pageTemplates[pageName] || "";
}

// ========================================
// SIDEBAR CLICK EVENTS
// ========================================

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const pageName = this.textContent.trim()
            .replace(/^[^\w&]+/, "").trim();

        showPage(pageName);
    });
});

// ========================================
// VIEW ALL LINKS
// ========================================

pageContent.addEventListener("click", function(event) {

    const link = event.target.closest("[data-page]");

    if (!link) return;

    event.preventDefault();

    showPage(link.dataset.page);
});

// ========================================
// INITIALIZE
// ========================================

connectBranchSelector();
loadBranches();
// ========================================
// AUTHENTICATION AND USER LOGIN
// ========================================

let currentUserRole = null;

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const errorMessage = document.getElementById("loginError");

    errorMessage.textContent = "";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        errorMessage.textContent = error.message;
        return;
    }

    await checkUserProfile(data.user);
}

async function checkUserProfile(user) {
    const errorMessage = document.getElementById("loginError");

    const { data: profile, error } = await supabaseClient
        .from("profiles")
        .select("role, full_name")
        .eq("id", user.id)
        .single();

    if (error || !profile) {
        errorMessage.textContent = "User profile not found.";
        await supabaseClient.auth.signOut();
        return;
    }

    if (!["manager", "staff"].includes(profile.role)) {
        errorMessage.textContent = "Invalid user role.";
        await supabaseClient.auth.signOut();
        return;
    }

    currentUserRole = profile.role;
    // Apply role-based sidebar access
document.querySelectorAll(".nav-link").forEach(link => {
    const label = link.textContent.trim()
        .replace(/^[^\w&]+/, "").trim();

    const managerOnlyPages = [
        "Overview",
        "Sales Reports",
        "Branch Performance",
        "Settings"
    ];

    if (
        currentUserRole === "staff" &&
        managerOnlyPages.includes(label)
    ) {
        link.style.display = "none";
    } else {
        link.style.display = "";
    }
});

    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("dashboardApp").style.display = "flex";

    // Update sidebar user information
    const userName = profile.full_name || user.email;

    document.querySelectorAll(".user-info h4").forEach(element => {
        element.textContent = userName;
    });

    document.querySelectorAll(".user-info p").forEach(element => {
        element.textContent = profile.role.toUpperCase();
    });

    document.querySelectorAll(".user-avatar").forEach(element => {
        element.textContent = userName.charAt(0).toUpperCase();
    });

    // Update topbar profile
    document.querySelectorAll(".profile h4").forEach(element => {
        element.textContent = userName;
    });

    document.querySelectorAll(".profile p").forEach(element => {
        element.textContent = profile.role.toUpperCase();
    });
    // Redirect users to their permitted default page
if (currentUserRole === "staff") {
    showPage("Inventory");
} else {
    showPage("Overview");
}
}

// Login form event
document.getElementById("loginForm").addEventListener("submit", handleLogin);


// ========================================
// CHECK EXISTING LOGIN SESSION
// ========================================

async function checkExistingSession() {
    const {
        data: { session }
    } = await supabaseClient.auth.getSession();

    if (session) {
        await checkUserProfile(session.user);
    }
}

checkExistingSession();


// ========================================
// LOGOUT
// ========================================

document.querySelector(".logout").addEventListener("click", async function () {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    currentUserRole = null;

    document.getElementById("dashboardApp").style.display = "none";
    document.getElementById("loginScreen").style.display = "flex";

    document.getElementById("loginForm").reset();
});