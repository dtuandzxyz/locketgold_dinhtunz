// RevenueCat Locket Gold by dtuandzxyz
let obj = {};
try { obj = JSON.parse(($response && $response.body) || "{}"); } catch (e) {}
if (!obj || typeof obj !== "object") obj = {};
obj.Attention = "LocketGold-DinhTuan by dtuandzxyz";

const headers = (typeof $request !== "undefined" && $request && $request.headers) || {};
const ua = headers["User-Agent"] || headers["user-agent"] || "";
const productId = "locket_1600_1y";
const purchaseDate = "2007-03-29T10:10:14Z";
const expiresDate = "9999-01-09T10:10:14Z";

obj.subscriber = obj.subscriber || {};
obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
obj.subscriber.entitlements = obj.subscriber.entitlements || {};

obj.subscriber.subscriptions[productId] = {
  auto_resume_date: null,
  display_name: productId,
  is_sandbox: true,
  ownership_type: "PURCHASED",
  billing_issues_detected_at: null,
  management_url: "https://apps.apple.com/account/subscriptions",
  period_type: "normal",
  price: { amount: 399000.0, currency: "VND" },
  expires_date: expiresDate,
  grace_period_expires_date: null,
  refunded_at: null,
  unsubscribe_detected_at: null,
  original_purchase_date: "2007-03-29T10:10:15Z",
  purchase_date: purchaseDate,
  store: "app_store",
  store_transaction_id: "2000001108724193"
};

obj.subscriber.entitlements[ua.includes("Locket") ? "Gold" : "pro"] = {
  grace_period_expires_date: null,
  purchase_date: purchaseDate,
  product_identifier: productId,
  expires_date: expiresDate
};

$done({ body: JSON.stringify(obj) });
