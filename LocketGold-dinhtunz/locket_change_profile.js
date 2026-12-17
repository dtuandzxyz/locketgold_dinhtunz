// LocketGold-DinhTuan - Profile Change Info (Request) by dtuandzxyz
(() => {
    if (typeof $response !== "undefined") return $done({});
    const req = (typeof $request !== "undefined" && $request) || {};
    const reqUrl = req.url || "";

    if (reqUrl.includes("changeProfileInfo")) {
        const payload = {
            badge: "locket_gold",
            badge_tier: "gold",
            show_badge: true,
            is_gold: true,
            has_gold: true,
            gold: true,
            tier: "gold",
            subscription_status: "active",
            success: true
        };
        return $done({
            response: {
                status: 200,
                headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" },
                body: JSON.stringify({ data: payload, result: payload })
            }
        });
    }

    const headers = Object.assign({}, req.headers || {});
    for (const k of Object.keys(headers)) {
        if (["if-none-match", "if-modified-since", "x-revenuecat-etag"].includes(k.toLowerCase())) {
            delete headers[k];
        }
    }
    $done({ headers });
})();
