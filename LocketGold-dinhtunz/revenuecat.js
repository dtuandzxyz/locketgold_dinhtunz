// RevenueCat Locket Gold by dtuandzxyz
(() => {
    const nowIso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    let obj = {};
    try { obj = JSON.parse(($response && $response.body) || "{}"); } catch (e) {}
    if (!obj || typeof obj !== "object") obj = {};

    const productId = "locket_1600_1y";
    const purchaseDate = "2024-01-01T00:00:00Z";
    const expiresDate = "2099-12-18T01:04:17Z";

    obj.Attention = "LocketGold-DinhTuan by dtuandzxyz";
    obj.request_date = obj.request_date || nowIso;
    obj.request_date_ms = obj.request_date_ms || Date.now();
    obj.subscriber = obj.subscriber || {};
    obj.subscriber.management_url = obj.subscriber.management_url || "https://apps.apple.com/account/subscriptions";
    obj.subscriber.non_subscriptions = obj.subscriber.non_subscriptions || {};
    obj.subscriber.other_purchases = obj.subscriber.other_purchases || {};
    obj.subscriber.original_purchase_date = obj.subscriber.original_purchase_date || purchaseDate;
    obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
    obj.subscriber.entitlements = obj.subscriber.entitlements || {};

    obj.subscriber.subscriptions[productId] = {
        auto_resume_date: null,
        display_name: productId,
        is_sandbox: false,
        ownership_type: "PURCHASED",
        billing_issues_detected_at: null,
        management_url: "https://apps.apple.com/account/subscriptions",
        period_type: "normal",
        price: { amount: 399000.0, currency: "VND" },
        expires_date: expiresDate,
        grace_period_expires_date: null,
        refunded_at: null,
        unsubscribe_detected_at: null,
        original_purchase_date: purchaseDate,
        purchase_date: purchaseDate,
        store: "app_store",
        store_transaction_id: "2000001108724193"
    };

    obj.subscriber.entitlements.Gold = {
        grace_period_expires_date: null,
        purchase_date: purchaseDate,
        product_identifier: productId,
        expires_date: expiresDate
    };

    const rawStatus = ($response && ($response.status || $response.statusCode)) || 200;
    const status = (rawStatus === 304 || rawStatus >= 400) ? 200 : rawStatus;
    const headers = Object.assign({}, ($response && $response.headers) || {});
    for (const k of Object.keys(headers)) {
        if (["content-encoding", "content-length", "transfer-encoding", "etag"].includes(k.toLowerCase())) {
            delete headers[k];
        }
    }
    headers["content-type"] = "application/json; charset=utf-8";

    $done({ status, headers, body: JSON.stringify(obj) });
})();
