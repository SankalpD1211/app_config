/* ============================================================================
   PARTNER CONFIG — shared schema, data model, and helpers.
   Structure per partner: Authorization -> Configuration.
   Configuration is scoped per outlet group via "configuration profiles": each
   profile owns a set of outlets AND the config values for those outlets. An
   outlet belongs to at most one profile per partner, so store mapping lives
   inside configuration rather than as a separate step.
   ========================================================================== */

export type FieldItem = {
  key: string
  label: string
  type: string
  secret: boolean
  oneTime: boolean
  optional: boolean
}

const FIELD = (
  key: string,
  label: string,
  opts: { type?: string; secret?: boolean; oneTime?: boolean; optional?: boolean } = {},
): FieldItem => ({
  key,
  label,
  type: opts.type || "text",
  secret: !!opts.secret,
  oneTime: !!opts.oneTime,
  optional: !!opts.optional,
})

/* Fallback auth for partners whose credentials can't be deduced from the sheet. */
const DEFAULT_AUTH: FieldItem[] = [
  FIELD("apiKey", "API Key", { secret: true }),
  FIELD("token", "Token", { secret: true }),
  FIELD("secret", "Secret", { secret: true }),
  FIELD("baseUrl", "URL", { type: "url" }),
]

/* ------------------------------ config sections ------------------------------ */
export type MapCol = { key: string; label: string; options: string[] }
export type ConfigSection =
  | { id: string; title: string; description?: string; kind: "select"; options: string[] }
  | { id: string; title: string; description?: string; kind: "toggle"; default: boolean }
  | { id: string; title: string; description?: string; kind: "text"; optional?: boolean }
  | { id: string; title: string; description?: string; kind: "mapping"; addLabel: string; columns: MapCol[] }

/* ------------------------------ dropdown data ------------------------------ */
export const PAYMENT_MODES = ["Cash", "M-Pesa", "Credit Card", "Wallet", "Bank Transfer"]
export const SERVICE_TYPES = ["Delivery", "Takeaway", "Dining"]
export const ORDER_CHANNELS = [
  "Zomato",
  "Swiggy",
  "Talabat",
  "Careem",
  "Noon",
  "Website",
  "Mobile App",
  "Call Center",
  "Dine-in",
  "Walk-in",
]
export const TAGS = ["VIP", "New Customer", "Corporate", "Online", "Repeat", "Loyalty"]
export const CUSTOMER_IDS = ["CUST-1001", "CUST-1002", "CUST-1003", "CUST-1004", "CUST-2001"]
export const MENU_VERSIONS = ["v1", "v2"]

/* Foodics: the four rich configuration sections (each with repeatable sources). */
const FOODICS_CONFIGS: ConfigSection[] = [
  {
    id: "payments",
    title: "Payments",
    description: "Map a payment mode to an order source and service type.",
    kind: "mapping",
    addLabel: "Add payment source",
    columns: [
      { key: "mode", label: "Payment Mode", options: PAYMENT_MODES },
      { key: "source", label: "LT Source", options: ORDER_CHANNELS },
      { key: "service", label: "Service", options: SERVICE_TYPES },
    ],
  },
  {
    id: "tags",
    title: "Tags",
    description: "Map a tag to an order source and service type.",
    kind: "mapping",
    addLabel: "Add tag source",
    columns: [
      { key: "tag", label: "Tag", options: TAGS },
      { key: "source", label: "LT Source", options: ORDER_CHANNELS },
      { key: "service", label: "Service", options: SERVICE_TYPES },
    ],
  },
  {
    id: "menuVersion",
    title: "Menu Version",
    description: "Select which menu version Foodics should sync.",
    kind: "select",
    options: MENU_VERSIONS,
  },
  {
    id: "customerId",
    title: "Customer ID",
    description: "Map a customer ID to an order source.",
    kind: "mapping",
    addLabel: "Add customer source",
    columns: [
      { key: "customerId", label: "Customer ID", options: CUSTOMER_IDS },
      { key: "source", label: "LT Source", options: ORDER_CHANNELS },
    ],
  },
]

/* Reusable order-source + service-type mapping (Rista / Oracle style). */
const SOURCE_SERVICE_MAP = (id: string, title: string): ConfigSection => ({
  id,
  title,
  description: "Map an order source to a service type.",
  kind: "mapping",
  addLabel: "Add mapping",
  columns: [
    { key: "source", label: "Order Source", options: ORDER_CHANNELS },
    { key: "service", label: "Service Type", options: SERVICE_TYPES },
  ],
})

export type PartnerSpec = {
  auth: FieldItem[]
  configs: ConfigSection[]
  storeMapping: { branchCode: boolean }
}

/* auth is always editable; NA-auth partners fall back to DEFAULT_AUTH. */
export const PARTNER_SCHEMA: Record<string, Record<string, PartnerSpec>> = {
  Aggregators: {
    Zomato: {
      auth: DEFAULT_AUTH,
      configs: [
        { id: "paneerComposite", title: "Paneer Composite", kind: "text" },
        { id: "cheeseComposite", title: "Cheese Composite", kind: "text" },
      ],
      storeMapping: { branchCode: false },
    },
    Deliveroo: {
      auth: DEFAULT_AUTH,
      configs: [{ id: "mealTimeImageUrl", title: "MealTime Image URL", kind: "text", optional: true }],
      storeMapping: { branchCode: false },
    },
    Jahez: {
      auth: [FIELD("apiKey", "API Key", { secret: true, oneTime: true }), FIELD("apiSecret", "API Secret", { secret: true, oneTime: true })],
      configs: [],
      storeMapping: { branchCode: false },
    },
    ToYou: { auth: [FIELD("username", "Username"), FIELD("password", "Password", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    Koinz: { auth: [FIELD("username", "Username"), FIELD("password", "Password", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    Ninja: { auth: [FIELD("username", "Username"), FIELD("password", "Password", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    "Hunger Station": { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Swiggy: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    EatEasily: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Divi: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Snoonu: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Careem: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Noon: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Glovo: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    FoodPanda: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    MrSool: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Keeta: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    GRAB: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    "Baladi Express": { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Flipkart: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    GoMamam: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Adani: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    MagicPin: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    "The Chefz": { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Talabat: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    DropTheQ: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Swan: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
  },

  "Shipment Partners": {
    Adloggs: { auth: [FIELD("apiToken", "API Token", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    Alshrouq: { auth: [FIELD("apiToken", "API Token", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    FalconFlex: { auth: [FIELD("apiToken", "API Token", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    Shadowfax: { auth: [FIELD("apiToken", "API Token", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    Lalamove: {
      auth: [FIELD("clientKey", "Client Key", { secret: true }), FIELD("clientSecret", "Client Secret", { secret: true })],
      configs: [
        { id: "locale", title: "Locale", kind: "text" },
        { id: "locode", title: "Locode", kind: "text" },
      ],
      storeMapping: { branchCode: false },
    },
    Quiqup: { auth: DEFAULT_AUTH, configs: [{ id: "billingIdentifier", title: "Billing Identifier", kind: "text" }], storeMapping: { branchCode: false } },
    Shipsy: { auth: [FIELD("apiKey", "API Key", { secret: true }), FIELD("brandKey", "Brand Key (Rider Pooling)")], configs: [], storeMapping: { branchCode: false } },
    FleetRunnr: {
      auth: [FIELD("workspaceId", "Workspace ID"), FIELD("accessToken", "Access Token", { secret: true })],
      configs: [{ id: "outletMobileNumber", title: "Outlet Mobile Number", kind: "text" }],
      storeMapping: { branchCode: false },
    },
    Grab: { auth: [FIELD("clientId", "Client ID"), FIELD("merchantId", "Merchant ID"), FIELD("publicKey", "Public Key", { secret: true }), FIELD("privateKey", "Private Key", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    GrabExpress: { auth: [FIELD("clientId", "Client ID"), FIELD("clientSecret", "Client Secret", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    OneClick: { auth: DEFAULT_AUTH, configs: [{ id: "pickupNumber", title: "Pickup Number", kind: "text" }], storeMapping: { branchCode: false } },
    Dunzo: { auth: [FIELD("clientId", "Client ID"), FIELD("clientSecret", "Client Secret", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    Stuart: { auth: [FIELD("clientId", "Client ID"), FIELD("clientSecret", "Client Secret", { secret: true }), FIELD("stuartAccountId", "Stuart Account ID")], configs: [], storeMapping: { branchCode: false } },
    "Zomato-Extreme": { auth: [FIELD("clientId", "Client ID"), FIELD("clientSecret", "Client Secret", { secret: true })], configs: [], storeMapping: { branchCode: false } },
  },

  "POS Integrations": {
    Foodics: {
      auth: [FIELD("apiKey", "API Key", { secret: true }), FIELD("token", "Token", { secret: true })],
      configs: FOODICS_CONFIGS,
      storeMapping: { branchCode: true },
    },
    Rista: {
      auth: [FIELD("token", "Token", { secret: true }), FIELD("secret", "Secret", { secret: true })],
      configs: [SOURCE_SERVICE_MAP("branchMapping", "Branch Mapping")],
      storeMapping: { branchCode: false },
    },
    Pulse: {
      auth: DEFAULT_AUTH,
      configs: [
        { id: "buddyStoreId", title: "Buddy Store ID", description: "LimeTray Outlet ID.", kind: "text" },
        { id: "eWallet", title: "Enable E-wallet", kind: "toggle", default: false },
      ],
      storeMapping: { branchCode: false },
    },
    "Tim Hortons": { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Odoo: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Oracle: { auth: DEFAULT_AUTH, configs: [SOURCE_SERVICE_MAP("revenueCenterMapping", "Revenue Center Mapping")], storeMapping: { branchCode: false } },
    Square: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Clover: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Microsys: { auth: [FIELD("locationId", "Location ID"), FIELD("chainId", "Chain ID"), FIELD("companyId", "Company ID")], configs: [], storeMapping: { branchCode: false } },
    Zendynamix: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    BIMPOS: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    Rezol: { auth: [FIELD("authToken", "Auth Token", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    ServeEase360: { auth: DEFAULT_AUTH, configs: [], storeMapping: { branchCode: false } },
    "NCR BSL": {
      auth: [FIELD("serviceUser", "Service User"), FIELD("serviceUserPwd", "Service User Password", { secret: true }), FIELD("authKey", "Auth Key", { secret: true })],
      configs: [
        { id: "timeFiring", title: "Enable Time Firing", kind: "toggle", default: false },
        SOURCE_SERVICE_MAP("ncrOrderSourceMapping", "NCR Order Source Mapping"),
      ],
      storeMapping: { branchCode: false },
    },
  },

  "Accounting Integrations": {
    Zoho: { auth: [FIELD("clientId", "Client ID"), FIELD("clientSecret", "Client Secret", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    QuickBooks: { auth: [FIELD("clientId", "Client ID"), FIELD("clientSecret", "Client Secret", { secret: true })], configs: [], storeMapping: { branchCode: false } },
    Xero: { auth: [FIELD("clientId", "Client ID"), FIELD("clientSecret", "Client Secret", { secret: true })], configs: [], storeMapping: { branchCode: false } },
  },

  Loyalty: {},
  Payments: {},
}

export const TYPE_ORDER = ["Aggregators", "Shipment Partners", "POS Integrations", "Accounting Integrations", "Loyalty", "Payments"]

export const CITIES: Record<string, string[]> = {
  "New Delhi": ["Rohini - 31 sec", "prashant", "Subhash Nagar", "Rrandom-e-Dhaba", "kailash new", "NCR new outlets", "perfectout", "test-ss", "Debangshu's Kitchen", "XYZ", "CP", "Connaught Place", "Laxmi Nagar"],
  Noida: ["Noida Sector 18", "Noida Sector 62", "Noida City Centre"],
  Bengaluru: ["Koramangala", "Indiranagar"],
  Gurugram: ["Cyber Hub", "Sector 29", "Golf Course Rd"],
  Mumbai: ["Andheri", "Bandra"],
}

export const BRANDS = ["Biggies Burger", "AOD Signature", "Donut Co."]

export const STEPS = ["Authorization", "Configuration"]

export type MapRow = Record<string, string>

/* A configuration profile scopes a full set of config values to a group of
   outlets. The same outlet can only belong to ONE profile per partner, so a
   given store always resolves to exactly one configuration. */
export type ConfigProfile = {
  id: string
  name: string
  outlets: string[]
  branchCodes: Record<string, string>
  values: Record<string, unknown>
}

export type Partner = {
  id: number
  type: string
  name: string
  enabled: boolean
  auth: Record<string, string>
  profiles: ConfigProfile[]
}

export const INITIAL_PARTNERS: Partner[] = [
  {
    id: 1,
    type: "POS Integrations",
    name: "Foodics",
    enabled: true,
    auth: { apiKey: "fdc_live_9f3a", token: "tok_88af12" },
    profiles: [
      {
        id: "prof-1",
        name: "Delhi NCR — v2 menu",
        outlets: ["Rohini - 31 sec", "prashant"],
        branchCodes: { "Rohini - 31 sec": "BR-001", prashant: "BR-002" },
        values: {
          payments: [{ mode: "Cash", source: "Website", service: "Delivery" }],
          tags: [{ tag: "VIP", source: "Mobile App", service: "Dining" }],
          menuVersion: "v2",
          customerId: [{ customerId: "CUST-1001", source: "Website" }],
        },
      },
      {
        id: "prof-2",
        name: "Bengaluru — v1 menu",
        outlets: ["Koramangala"],
        branchCodes: { Koramangala: "BR-101" },
        values: {
          payments: [{ mode: "M-Pesa", source: "Mobile App", service: "Takeaway" }],
          tags: [],
          menuVersion: "v1",
          customerId: [],
        },
      },
    ],
  },
  {
    id: 2,
    type: "Aggregators",
    name: "Zomato",
    enabled: true,
    auth: { apiKey: "zmt_key_2210", token: "zmt_tok_5521", secret: "zmt_sec_7781", baseUrl: "https://api.zomato.com" },
    profiles: [
      {
        id: "prof-1",
        name: "All outlets",
        outlets: ["Andheri", "Bandra"],
        branchCodes: {},
        values: { paneerComposite: "PNR-COMP-01", cheeseComposite: "CHZ-COMP-02" },
      },
    ],
  },
]
