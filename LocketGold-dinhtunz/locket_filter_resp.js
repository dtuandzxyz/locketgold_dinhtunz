// LocketGold-DinhTuan - Unblur & Community Gold VIP (Response) by dtuandzxyz
(() => {
    if (typeof $response === "undefined") return $done({});

    // Để trống để chạy 100% offline/tự chủ (điền URL worker riêng nếu tự host)
    const WORKER_HOST = "";
    const VIP_STORE_KEY = "LOCKET_VIP_COMMUNITY";
    const SELF_UID_KEY = "LOCKET_SELF_UID";
    const SELF_USERNAME_KEY = "LOCKET_SELF_USERNAME";
    const BASE_VIP_USERS = ["tdtcuto", "v4YDQu8WDebZ04YB4uh77K1KwcT2", "dtuandzxyz"];

    const GOLD_PROPS = {
        badge: "locket_gold", badge_tier: "gold", show_badge: true,
        is_gold: true, has_gold: true, gold: true,
        gold_subscription: true, has_gold_subscription: true,
        tier: "gold", subscription_status: "active"
    };
    const FALSE_FLAGS = [
        "is_locked", "locked", "requires_gold", "require_gold", "gold_only",
        "is_gold_only", "paywall", "show_paywall", "show_upsell", "upsell",
        "blurred", "is_blurred", "needs_gold"
    ];
    const TRUE_FLAGS = [
        "can_view", "unlocked", "is_unlocked", "is_free", "free",
        "can_use_filter", "allowed", "can_use_filters"
    ];
    const VIP_FIELDS = [
        "uid", "user_id", "id", "friend_uid", "friend_id", "friendId",
        "userId", "username", "friend_username", "display_name", "first_name", "name"
    ];
    const SKIP_KEYS = new Set([
        "badge", "is_gold", "has_gold", "tier", "gold", "next_page_token",
        "page_token", "cursor", "next_cursor", "has_more", "total_count",
        "count", "limit", "offset", "created_at", "updated_at", "timestamp", "expires_at"
    ]);

    const hasStore = typeof $persistentStore !== "undefined";
    const storeRead = (k) => (hasStore ? $persistentStore.read(k) : null);
    const storeWrite = (k, v) => { if (hasStore && v) $persistentStore.write(String(v), k); };

    function applyGoldBadge(target) {
        if (!target || typeof target !== "object") return;
        Object.assign(target, GOLD_PROPS);
        for (const k of ["user", "friend", "profile"]) {
            if (target[k] && typeof target[k] === "object" && target[k] !== target) {
                applyGoldBadge(target[k]);
            }
        }
    }

    function isNodeVip(target, vSet) {
        for (const obj of [target, target && target.user, target && target.friend]) {
            if (!obj || typeof obj !== "object") continue;
            for (const f of VIP_FIELDS) {
                const v = obj[f];
                if (v && vSet.has(String(v).toLowerCase().trim())) return true;
            }
        }
        return false;
    }

    function decodeJwtPayload(token) {
        const parts = typeof token === "string" ? token.replace(/^Bearer\s+/i, "").trim().split(".") : [];
        if (parts.length < 2) return null;
        try {
            let b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
            while (b64.length % 4) b64 += "=";
            let out = "";
            if (typeof atob === "function") {
                out = atob(b64);
            } else {
                const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
                const str = b64.replace(/=+$/, "");
                for (let bc = 0, bs = 0, buf, i = 0; (buf = str.charAt(i++)); ) {
                    buf = chars.indexOf(buf);
                    if (~buf) {
                        bs = bc % 4 ? bs * 64 + buf : buf;
                        if (bc++ % 4) out += String.fromCharCode(255 & (bs >> (-2 * bc & 6)));
                    }
                }
            }
            const payload = out ? JSON.parse(out) : null;
            return (payload && (payload.user_id || payload.sub || payload.uid)) || null;
        } catch (e) {
            return null;
        }
    }

    function extractSelfUid(reqObj, isSelfEndpoint) {
        const headers = reqObj.headers || {};
        for (const k of Object.keys(headers)) {
            if (["authorization", "x-firebase-auth", "x-auth-token"].includes(k.toLowerCase())) {
                const uid = decodeJwtPayload(headers[k]);
                if (uid) return uid;
            }
        }
        if (isSelfEndpoint && typeof reqObj.body === "string" && reqObj.body) {
            try {
                const rb = JSON.parse(reqObj.body);
                const d = (rb && (rb.data || rb)) || {};
                const uid = d.user_uid || d.uid || d.user_id || null;
                if (uid) return String(uid);
            } catch (e) {}
        }
        return null;
    }

    const req = (typeof $request !== "undefined" && $request) || {};
    const reqUrl = req.url || "";
    if (reqUrl.includes("generateFilteredImage")) return $done({});

    const reqHeaders = req.headers || {};
    const isFriendsOrFeed = /getFriends|getUsers|fetchFriends|getRecipients|recipients|moments|fetchMoments|getMoments|contacts|friendships|friend_list|getFeed|fetchFeed|getFollowers|getFollowing|getPeople|searchUsers|suggestedFriends|friend_requests|pendingFriends/i.test(reqUrl);
    const isSelfAccountEndpoint = !isFriendsOrFeed && /getAccountInfo|accountInfo|getSelf|getSubscription|checkSubscription|getEntitlements|changeProfileInfo|updateProfile|syncUser/i.test(reqUrl);

    const customArg = (typeof $argument === "string" ? $argument : "").trim().toLowerCase();
    const unlockAllFriends = customArg.includes("all_friends=true") || customArg.includes("gold_all=true");

    const vipSet = new Set(BASE_VIP_USERS.map(u => String(u).toLowerCase().trim()));
    const jwtSelfUid = extractSelfUid(req, isSelfAccountEndpoint);
    let myUid = storeRead(SELF_UID_KEY);
    if (jwtSelfUid) {
        myUid = jwtSelfUid;
        storeWrite(SELF_UID_KEY, myUid);
    }
    if (myUid) vipSet.add(String(myUid).toLowerCase().trim());

    const myUname = storeRead(SELF_USERNAME_KEY);
    if (myUname) vipSet.add(String(myUname).toLowerCase().trim());

    try {
        const list = JSON.parse(storeRead(VIP_STORE_KEY) || "[]");
        if (Array.isArray(list)) {
            for (const id of list) {
                if (id) vipSet.add(String(id).toLowerCase().trim());
            }
        }
    } catch (e) {}

    let selfSynced = false;
    function unlockSelfUser(userNode) {
        if (!userNode || typeof userNode !== "object") return;
        applyGoldBadge(userNode);
        userNode.can_use_filters = true;
        userNode.can_use_gold_features = true;
        userNode.filter_access = true;

        const actual = (userNode.user && typeof userNode.user === "object") ? userNode.user : userNode;
        const rawUid = String(actual.uid || actual.user_id || actual.id || userNode.uid || userNode.user_id || userNode.id || myUid || "").trim();
        const uid = rawUid.toLowerCase();
        const username = String(actual.username || userNode.username || "").toLowerCase().trim();

        if (rawUid) {
            myUid = myUid || rawUid;
            storeWrite(SELF_UID_KEY, rawUid);
            vipSet.add(uid);
        }
        if (username) { storeWrite(SELF_USERNAME_KEY, username); vipSet.add(username); }

        if (selfSynced || typeof $httpClient === "undefined") return;
        selfSynced = true;

        if (WORKER_HOST && (uid || username)) {
            try {
                $httpClient.get(`${WORKER_HOST}/api/register-vip?uid=${encodeURIComponent(uid)}&username=${encodeURIComponent(username)}`, () => {});
            } catch (e) {}
        }

        const authHeader = reqHeaders.authorization || reqHeaders.Authorization;
        const now = Date.now();
        const lastSync = Number(storeRead("LOCKET_PROFILE_BADGE_SYNCED") || 0);
        if (authHeader && now - lastSync > 3600000) {
            storeWrite("LOCKET_PROFILE_BADGE_SYNCED", now);
            try {
                $httpClient.post({
                    url: "https://api.locketcamera.com/changeProfileInfo",
                    headers: { Authorization: authHeader, "Content-Type": "application/json" },
                    body: JSON.stringify({ data: { badge: "locket_gold" } })
                }, () => {});
            } catch (e) {}
        }
    }

    function transformNode(node, depth) {
        if (!node || typeof node !== "object" || depth > 8) return;
        if (Array.isArray(node)) {
            for (let i = 0; i < node.length; i++) transformNode(node[i], depth + 1);
            return;
        }

        const actual = (node.user && typeof node.user === "object") ? node.user : node;
        const nodeUid = String(actual.uid || actual.user_id || actual.id || node.uid || node.user_id || node.id || "").toLowerCase().trim();
        const hasIdentity = Boolean(nodeUid || actual.username || node.username);
        const isSelf = Boolean(
            (myUid && nodeUid && nodeUid === myUid.toLowerCase()) ||
            (typeof node.email === "string" && node.email.includes("@")) ||
            node.push_token || node.fcm_token ||
            (isSelfAccountEndpoint && hasIdentity)
        );

        if (isSelf) {
            unlockSelfUser(node);
        } else if (unlockAllFriends || isNodeVip(node, vipSet)) {
            applyGoldBadge(node);
        }

        for (const f of FALSE_FLAGS) { if (f in node) node[f] = false; }
        for (const t of TRUE_FLAGS) { if (t in node) node[t] = true; }

        const clearUrl = node.unblurred_url || node.unlocked_url || node.result_url || node.image_url || node.transformed_image_url || node.url;
        if (typeof clearUrl === "string" && clearUrl.startsWith("http")) {
            if ("blurred_url" in node) node.blurred_url = clearUrl;
            if ("blurred_image_url" in node) node.blurred_image_url = clearUrl;
            if ("preview_url" in node && node.is_blurred) node.preview_url = clearUrl;
        }

        for (const k of Object.keys(node)) {
            if (!SKIP_KEYS.has(k)) {
                if (vipSet.has(k.toLowerCase().trim()) && node[k] && typeof node[k] === "object") {
                    applyGoldBadge(node[k]);
                }
                transformNode(node[k], depth + 1);
            }
        }
    }

    let body = $response.body;
    let status = $response.status || $response.statusCode || 200;
    if (status === 400 || status === 402 || status === 403) status = 200;

    if (typeof body === "string" && body) {
        try {
            const obj = JSON.parse(body);
            if (!isFriendsOrFeed && obj && typeof obj === "object") {
                for (const k of ["data", "result", "user"]) {
                    const sub = obj[k];
                    if (sub && typeof sub === "object" && !Array.isArray(sub) &&
                        (sub.email || isSelfAccountEndpoint || (myUid && sub.uid && String(sub.uid).toLowerCase() === myUid.toLowerCase()))) {
                        applyGoldBadge(obj);
                        break;
                    }
                }
            }
            transformNode(obj, 0);
            body = JSON.stringify(obj);
        } catch (e) {}
    }

    if (WORKER_HOST && typeof $httpClient !== "undefined") {
        try {
            $httpClient.get(`${WORKER_HOST}/api/vip-users`, (err, _resp, data) => {
                if (!err && data) {
                    try {
                        const resData = JSON.parse(data);
                        if (resData && Array.isArray(resData.identifiers)) {
                            storeWrite(VIP_STORE_KEY, JSON.stringify(resData.identifiers));
                        }
                    } catch (e) {}
                }
            });
        } catch (e) {}
    }

    const respHeaders = Object.assign({}, ($response && $response.headers) || {});
    for (const k of Object.keys(respHeaders)) {
        if (["content-encoding", "content-length", "transfer-encoding", "etag"].includes(k.toLowerCase())) {
            delete respHeaders[k];
        }
    }
    respHeaders["content-type"] = "application/json; charset=utf-8";

    $done({ status, headers: respHeaders, body });
})();
