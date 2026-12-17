// Locket Remote Config Rewrite - LocketGold-DinhTuan by dtuandzxyz
let obj = {};
try { obj = JSON.parse(($response && $response.body) || "{}"); } catch (e) {}
if (!obj || typeof obj !== "object") obj = {};

obj.state = "UPDATE";
obj.templateVersion = String(Date.now());
obj.Attention = "LocketGold-DinhTuan by dtuandzxyz";
obj.entries = obj.entries || {};

const MY_VIDEO_DURATION = 45.0;
const DURATION_STR = MY_VIDEO_DURATION.toString();
const QUALITY_MBPS = 0.6;
const MAX_SIZE_BYTES = 104857600;

const localCap = (t, extra) => Object.assign({ overlay_id: "caption:" + t, source: "local", caption: { type: t } }, extra || {});
const cap = (id, text, colors, icon, textColor, loc, extra) => {
    const c = {
        background: { colors },
        max_lines: 1,
        text,
        text_color: textColor || "#FFFFFFE6",
        type: "static_content"
    };
    if (icon) c.icon = { data: icon, type: "emoji" };
    if (loc) c.localized_text = { en: loc[0], vn: loc[1] };
    return Object.assign({ overlay_id: "caption:" + id, source: "remote", caption: c }, extra || {});
};

let streak = {};
try { streak = JSON.parse(obj.entries.streak_config || "{}"); } catch (e) {}
Object.assign(streak, { enabled: true, show_streak: true, minimum_recovery_count: 0, minimum_display_count: 0 });

Object.assign(obj.entries, {
    cache_ttl_seconds: "0",
    client_cache_ttl_sec: "0",

    // 1. Gold, Feature Gates & Paywall
    feature_gates: JSON.stringify({
        app_icon_picker: "enabled", camera_roll: "enabled", camera_roll_video: "enabled",
        camera_roll_video_30s: "enabled", camera_roll_video_upload: "enabled", camera_roll_video_upload_30s: "enabled",
        camera_roll_longer_video: "enabled", camera_roll_longer_video_30s: "enabled", camera_theme: "enabled",
        locket_views: "enabled", long_captions: "enabled", longer_video: "enabled",
        longer_video_30s: "enabled", extended_video_30s: "enabled", photo_library_video: "enabled",
        photo_library_video_30s: "enabled", gallery_video: "enabled", gallery_video_30s: "enabled",
        can_upload_30s_video: "enabled", can_record_30s_video: "enabled", allow_longer_video_upload: "enabled",
        longer_video_upload: "enabled", unlimited_friends: "enabled", priority_support: "enabled",
        profile_badge: "enabled", profileBadge: "enabled", gold_since_badge: "enabled",
        goldSinceBadge: "enabled", gold_badge_profile_menu: "enabled", remove_ads: "enabled",
        video: "enabled", video_15s: "enabled", video_30s: "enabled", video_40s: "enabled",
        video_60s: "enabled", video_upload: "enabled", video_upload_30s: "enabled",
        custom_widget_frames: "enabled", streak_recovery: "enabled", streakRecovery: "enabled",
        streaks: "enabled", streak: "enabled", streak_visualizations: "enabled", streak_badge: "enabled",
        groups: "enabled", private_mode: "enabled", viewer_mode: "enabled", close_friends: "enabled",
        camera_filter_sheet: "enabled", camera_filters: "enabled", camera_filter: "enabled",
        filter: "enabled", filters: "enabled", photo_filters: "enabled", ai_filters: "disabled",
        holiday_effects: "enabled", holiday_filters: "enabled", holiday_filter: "enabled",
        ar_filters: "enabled", face_filters: "enabled", profile_cover: "enabled",
        profile_cover_photo: "enabled", profile_customization: "enabled"
    }),
    upsell_features: JSON.stringify({
        app_icon_picker: false, camera_roll: false, camera_theme: false, locket_views: false,
        remove_ads: false, custom_widget_frames: false, filter: false, filters: false,
        camera_filter: false, camera_filters: false, holiday_filter: false, holiday_filters: false,
        holiday_effects: false, ai_filter: false, ai_filters: false
    }),
    paywall_presentation_config: JSON.stringify({
        uid: "paywall_testflight", onboarding: false, after_sent_moment: false, after_moment: false,
        after_capture: false, on_foreground: false, holiday_effects: false, camera_filters: false,
        camera_filter: false, filters: false, filter: false, ai_filter: false, ai_filters: false,
        filtered_image: false, filtered_images: false, generate_filtered_image: false,
        interval: 2592000, profile_banner: true
    }),
    feature_discovery_popup_config: JSON.stringify({
        tag: "LOCKET GOLD DTUANDZXYZ", tag_gradient: true, tag_style: "gold_gradient",
        title: "Đã Kich Hoạt 💛",
        feature_set: [{
            title: "LocketGold-DinhTuan ✨",
            body: "Đã lên gold rồi nhé chúc bạn ngày mới vui vẻ 💛",
            imageURL: "https://i.postimg.cc/28KDzs8v/1794143383679-356538179217509667-6842916276097553191-52739d55250146b74b0b2ac3e1019b15.jpg/image.png"
        }],
        primary_button_title: "Xong", campaign: "locket_gold_welcome_v3",
        start_at: "2020-01-01T00:00:00", end_at: "2099-12-31T23:59:59", use_local_time_zone: true
    }),
    android_subscribe_gold_button_enabled: "false",
    profile_badge_visible: "true",
    lunar_new_year_app_icon_enabled: "true",

    country_code: "US", region_code: "US", is_us_user: "true",
    camera_filters_enabled: "true", camera_filter_enabled: "true",
    holiday_filters_enabled: "true", ai_filters_enabled: "true",
    camera_filter_gold_only: "false", camera_filters_gold_only: "false",
    holiday_filters_gold_only: "false", filter_gold_only: "false", filters_gold_only: "false",
    ai_filter_gold_only: "false", ai_filters_gold_only: "false",
    filter_paywall_enabled: "false", camera_filter_paywall_enabled: "false", filter_upsell_enabled: "false",
    require_gold_for_filters: "false", require_gold_for_filter: "false",
    requires_gold_for_filters: "false", requires_gold_for_filter: "false",
    requires_gold_for_camera_filters: "false", camera_filter_requires_gold: "false",
    camera_filters_require_gold: "false", ai_filter_requires_gold: "false", ai_filters_require_gold: "false",
    filter_requires_gold: "false", filters_require_gold: "false",
    filtered_image_requires_gold: "false", filtered_images_require_gold: "false",
    filtered_image_gold_only: "false", filtered_images_gold_only: "false",
    free_filters_enabled: "true", filter_selection_enabled: "true",
    camera_filter_sheet_selection_enabled: "true", sheet_filters_selectable: "true",
    dismiss_filter_sheet_on_select: "true",
    is_gold: "true", has_gold: "true", is_gold_user: "true", user_is_gold: "true",
    gold_user: "true", gold_active: "true", all_filters_free: "true", unlocked_filters: "true",
    camera_filter_max_count: "50", max_camera_filters: "50",

    // 2. Block Ads & Sentry
    history_ads_mode: "off", history_ads_prefetch_count: "0", history_ads_prefetch_immediate: "false",
    history_ads_prefetch_reroute: "false", history_ads_dynamic_insertion: "false",
    history_ads_refresh_prefetch_on_foreground: "false", history_ads_floor_price: "0",
    history_ads_floor_price_att: "0", history_ad_log_displayed_on_background: "false",
    history_ads_debug_menu: "false", sentry_sample_rate: "0", sentry_network_tracing: "false",
    sentry_performance_tracking: "false", sentry_trace_sample_rate: "0", sentry_profiles_sample_rate: "0",

    // 3. Camera, Video & Upload Quality (45s)
    camera: JSON.stringify({
        gold_max_duration: MY_VIDEO_DURATION, goldMaxDuration: MY_VIDEO_DURATION,
        max_duration: MY_VIDEO_DURATION, maxDuration: MY_VIDEO_DURATION,
        ultra_wide: true, ultraWide: true, volume_button: true, volumeButton: true,
        flash_button: true, telephoto: true, srgb: true, lanczos: true,
        quality_mbps: QUALITY_MBPS, qualityMbps: QUALITY_MBPS
    }),
    camera_roll: JSON.stringify({
        gold_max_duration: MY_VIDEO_DURATION, goldMaxDuration: MY_VIDEO_DURATION,
        video_max_duration: MY_VIDEO_DURATION, videoMaxDuration: MY_VIDEO_DURATION,
        max_duration: MY_VIDEO_DURATION, maxDuration: MY_VIDEO_DURATION,
        trim_max_duration: MY_VIDEO_DURATION, trimMaxDuration: MY_VIDEO_DURATION,
        camera_roll_max_duration: MY_VIDEO_DURATION, camera_roll_video_max_duration: MY_VIDEO_DURATION,
        max_file_size: MAX_SIZE_BYTES, max_upload_bytes: MAX_SIZE_BYTES, max_size_bytes: MAX_SIZE_BYTES,
        quality_mbps: QUALITY_MBPS, qualityMbps: QUALITY_MBPS, flash_button: true
    }),
    live_photos: JSON.stringify({ capture: true, video: true, viewing: true, catch_up: true, widget_looping_mode: "never" }),
    camera_roll_preview_enabled: "true", camera_roll_video_enabled: "true",
    camera_roll_video_upload_enabled: "true", internal_camera_roll_video_upload_enabled: "true",
    longer_camera_roll_videos_enabled: "true",
    camera_roll_video_max_duration: DURATION_STR, camera_roll_max_duration: DURATION_STR,
    camera_roll_duration: DURATION_STR, max_video_duration: DURATION_STR,
    video_max_duration: DURATION_STR, video_trim_max_duration: DURATION_STR,
    trim_max_duration: DURATION_STR, gold_max_duration: DURATION_STR, goldMaxDuration: DURATION_STR,
    max_file_size: MAX_SIZE_BYTES.toString(), max_upload_bytes: MAX_SIZE_BYTES.toString(),
    video_quality_mbps: String(QUALITY_MBPS), video_sound_enabled: "true",
    microphone_enabled: "true", camera_microphone_enabled: "true",
    audio_session_deactivation_enabled: "true", zoom_enabled: "true",
    upload_main: "false", upload_main_image_quality: "1.0", upload_main_image_size: "1440",
    upload_thumbnail_image_quality: "1.0", upload_thumbnail_image_size: "1020",

    // 4. Friends & Limits
    max_friends_count: "999999", friend_limit_mode: "disabled",
    soft_friend_limit_threshold_count: "999999", show_friend_limit_on_cam: "false",
    signup_max_friends_count: "999999", celebrity_inbox_limit: "999999",
    celebrity_inbox_enabled: "true", celebrity_vip_qr_redemption_enabled: "true",
    friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
    friends_sheet_locket_count_config: JSON.stringify({
        items: [
            { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" },
            { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" },
            { threshold: 1000, emoji: "🌟🫶🌟" }, { threshold: 2000, emoji: "✨💟✨" },
            { threshold: 5000, emoji: "⚡️😵‍💫⚡" }, { threshold: 10000, emoji: "✨⚡️😱⚡✨" }
        ]
    }),
    friend_locket_count_config: JSON.stringify({
        items: [
            { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" },
            { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" },
            { threshold: 1000, emoji: "✨💗✨" }, { threshold: 2000, emoji: "✨️⭐️✨" },
            { threshold: 5000, emoji: "✨💎✨" }, { threshold: 10000, emoji: "✨🔐💛✨" }
        ]
    }),
    new_friends_monitoring_enabled: "true", improved_friend_suggestions: "false",
    show_friend_suggestions_by_default: "false", emoji_friend_suggestions: "false",
    prompt_contact_permissions_on_search: "false", populate_phone_numbers_from_suggest_friends: "false",
    hide_friends_enabled: "false", hide_invite_links: "false", hide_skip_contacts: "false",
    show_all_contacts: "false", show_invite_suggestions: "false", show_no_friends_bottom_sheet: "false",
    signup_allow_skip_add_friends: "true", signup_custom_profile_picture: "true",
    user_data_export_enabled: "true", username_suggestions_enabled: "true",

    // 5. Moments, Streak & Chat
    streak_config: JSON.stringify(streak),
    moment_views_enabled: "true", moment_views_v2: "true", record_moment_views: "true",
    notify_moment_views: "true", get_moment_views_as_cloud_function: "true",
    moment_reactions_v2: "true", chat_reactions_enabled: "true", conversation_reactions: "true",
    typing_indicators_enabled: "true", unsend_message_enabled: "true", reply_prototype_enabled: "true",
    messages_integration: "true", conversations_enabled: "true", fetch_moments_in_conversation: "true",
    hide_chat_button: "false", groups_enabled: "true", group_contact_invites_enabled: "true",
    groups_onboarding_accept_invite_preview_enabled: "true", chat_hyperlink_enabled_mode: "always_enabled",
    conversation_drafts_enabled: "true", send_to_self_only_mode: "always_enabled",
    time_travel_rewind_v2_enabled: "true", calendar_delete_moment_enabled: "true",
    calendar_rewind_enabled: "false", locket_yearbook_story_sharing_encouraged: "true",
    rollcall_enabled: "true", rollcall_comment_actions: "true", rollcall_profile_button: "true",
    rollcall_prompt_export_after_share: "true", rollcall_confirm_skip_tagging: "false",
    rollcall_tap_to_tag_enabled: "false",

    // 6. Widgets, Frames & Journal
    widget_frame_event_max_images: "10", android_widget_frame_event_enabled: "true",
    widget_badge_enabled: "true", widget_badge_v2: "true", widget_stale_state_enabled: "false",
    widget_last_sent_indicator: "false", widget_sync_token_reload_mode: "clearTokenNever",
    widget_frame_event: JSON.stringify({
        uid: "custom_frame_event_2026",
        url: "https://i.ibb.co/nsCfyHb5/shinchan-many-stickers-locket-frame.png",
        use_local_time_zone: true, placement: "below",
        start_at: "2020-01-01T00:00:00", end_at: "2099-12-31T23:59:59"
    }),
    custom_widget_frames: "enabled", custom_widget_frames_enabled: "true",
    widget_frames_config: JSON.stringify({
        enabled: true, allow_custom_frames: true, unlock_all_styles: true, default_style: "royal_gold_vip",
        styles: [
            { id: "royal_gold_vip", name: "👑 VIP Royal Gold", border_style: "ornate_gold", crown_badge: true, badge_text: "VIP", corner_radius: 28.0, glow_effect: true, glow_color: "#FFD700", overlay_asset: "royal_crown_frame" },
            { id: "verified_blue_vip", name: "💎 Tích Xanh Verified VIP", border_style: "ornate_gold", crown_badge: true, badge_text: "VERIFIED", corner_radius: 28.0, glow_effect: true, glow_color: "#1D9BF0", overlay_asset: "royal_crown_frame" }
        ]
    }),
    widget_frame_styles: JSON.stringify(["royal_gold_vip", "verified_blue_vip", "gold_luxury", "classic"]),
    seasonal_frames_config: JSON.stringify({ enabled: true, auto_rotate: false, override_default: true, current_season_theme: "royal_gold_vip" }),
    live_activity_onboarding: "true", live_activity_onboarding_variant: "friending",
    register_live_activity_push_to_start_token: "true", live_activity_remove_stale_start_token: "true",
    notification_preferences_live_activities: "true", notification_preferences: "true",
    notification_reply_body_visible: "true", prompt_notification_permissions_after_friending: "true",
    activity_bar_enabled: "true", journal_activity_bar_enabled: "true",
    journal_settings: JSON.stringify({
        debug_menu_enabled: false, focus_animation: true, compact_header: true,
        friends_button: true, reverse_scroll_direction: false, streak_visualization: true,
        streak_visualization_style: "gradient", streak_header_minimum_count: 0,
        streak_visualization_minimum_count: 1,
        overlay_indicators: { location: true, music: true, static_content: true, weather: true }
    }),
    qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
    custom_profile_pics: "true", profile_menu_v2_enabled: "true",

    // 7. CDN, Cache & Storage
    storage_bucket: "gs://locket-img", storage_bucket_video: "gs://locket-video",
    image_cache_max_age_sec: "157680000", image_cache_max_size: "400000000",
    history_cache_age_days: "1000", user_cache_max_age_sec: "86400", friends_cache_max_age_sec: "86400",
    image_fetch_cache: "true", image_cache_use_shared: "true", use_doc_dir_for_image_cache: "true",
    efficient_history_cache_invalidation: "true", timestamp_based_history_fetches: "true",
    get_latest_moment_v2: "true", fetch_users_from_cloud_function: "false",
    refresh_interval: "60", firestore_refresh_v2: "true", firestore_refresh_v3: "true",
    keychain_access_retries: "true", blocked_users_cached_sync_enabled: "true",
    beta_features_enabled: "true", join_testflight_enabled: "true",
    safety_center: "true", help_center: "true", support_v2: "true",
    privacy_choices_setting: "true", request_att_permission: "true", invite_link_preview_variant: "4",
    share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
    share_history_prompt_enabled: "false", use_thumbnails_for_sharing: "true",
    use_thumbnails_in_timeline: "true", persist_onboarding_step: "true",
    onboarding_contact_permission_step: "true",

    // 8. Overlays & Custom Captions
    overlay_navigator_enabled: "true",
    overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
    captions_enabled: "true", music_caption_enabled: "true",
    music_caption_song_preview_enabled: "true", link_caption_link_enabled: "true",
    overlay_dynamic_captions: JSON.stringify([
        "standard", "poll", "color_palette", "review", "music", "location",
        "weather", "time", "streak", "star_sign", "party_time", "locket_count",
        "good_morning", "goodnight", "ootd", "miss_you", "custom", "phunu_2010", "halloween_2026"
    ]),
    overlay_items: JSON.stringify([
        {
            section: "🎨 General",
            items: [
                localCap("standard"), localCap("link", { overlay_type: "caption" }), localCap("review"),
                localCap("music"), localCap("location"), localCap("weather"), localCap("time"),
                localCap("streak"), localCap("star_sign"), localCap("poll"), localCap("color_palette"),
                localCap("live"), localCap("locket_count")
            ]
        },
        {
            section: "🎨 Tình yêu & Cơm chó 💕",
            items: [
                cap("em_nho_anhh", "em nhớ anhh", ["#FF6B81", "#FF8E9E", "#FFB3C6"], "🥺", "#8C1938"),
                cap("nho_anh_phien", "nhớ anh tới mức hơi phiền", ["#F0B5CB", "#F6D0DF", "#DCCAF0"], "🥺", "#70445A"),
                cap("i_love_you", "i love you", ["#FF8FAB", "#FFC2D1", "#FFE5EC"], "💗", "#8A304F"),
                cap("yeu_cuc_dang", "yêu cục dàng", ["#F2B5C8", "#F8D5D9", "#F6E5D2"], "🎀", "#754454"),
                cap("yeu_emmm", "Yeu Emmm", ["#F2AFC6", "#F7C9D9", "#E5CFF4"], "💗", "#70445C"),
                cap("yeu_anhhh", "Yeu Anhhh", ["#B8C9F2", "#D5DDF8", "#E8CFF0"], "🫶", "#414C72"),
                cap("baby_love", "Baby Love 💖", ["#FFB6C1", "#FF69B4", "#FF1493"], "🧸"),
                cap("muon_duoc_om", "Muốn được ôm", ["#FF9A9E", "#FECFEF"], "🫂", "#FFFFFF"),
                cap("cho_hun_mieng", "cho hun miếng coi", ["#F3AFC7", "#F8D0D8", "#F4C9BB"], "😘", "#754252"),
                cap("me_anh_me_ngu", "mê anh hơn mê ngủ", ["#C4C8EF", "#DED3F4", "#EBCDE4"], "💤", "#4F4770"),
                cap("be_be_can_do", "em bé cần được dỗ", ["#FF8FAB", "#FFC2D1", "#FFE5EC"], "🎀", "#812D4A"),
                cap("iu_thi_noi", "iu thì nói, đừng có ngại", ["#FFD166", "#FFE8A3", "#FFF3D0"], "🤭", "#704510"),
                cap("iu_hong_thi_bao", "iu hong thì bảo", ["#FF6B6B", "#FF9999", "#FFD1C9"], "🎀", "#812626"),
                cap("anh_thuong_em", "anh có thương em thiệt hong", ["#A0C4FF", "#BDE0FE", "#DFF3FF"], "🥹", "#23466F"),
                cap("yeu_em_nhiem_vu", "yêu em là nhiệm vụ cả đời", ["#B7E4C7", "#D8F3DC", "#F0FFF1"], "🫡", "#24563A"),
                cap("crush_nhin", "crush nhìn em một cái là xong", ["#CDB4DB", "#E2CFEA", "#F3E5F5"], "🫠", "#593B68"),
                cap("ngoai_le_cua_em", "anh là ngoại lệ của em", ["#80CBC4", "#B2DFDB", "#E0F2F1"], "🫶", "#205953"),
                cap("dang_ban_tuong_tu", "Đang bận tương tư", ["#1A2980", "#26D0CE"], "💭", "#FFFFFF"),
                cap("mac_bay_tinh_yeu", "Mắc bẫy tình yêu", ["#EE9CA7", "#FFDDE1"], "💘", "#000000E6"),
                cap("minh_cuoi_nhau", "hông ấy mình cưới nhau đi", ["#F0B8CD", "#F7D4DF", "#E7C9EF"], "💍", "#70465B"),
                cap("wedding_time", "Wedding Time!", ["#FFE4E1", "#E73C7E"], "💍", "#FFFFFFE6", ["Wedding Time!", "Đám cưới nè!"]),
                cap("dating_time", "Dating Time!", ["#E91E63", "#F44336"], "💕"),
                cap("tuong_love_hoa_ra_lop", "Tưởng love hoá ra lốp", ["#C9184A", "#FF4D6D", "#FFB3C6"], "❤️🩹", "#64152F"),
                cap("cam_thay_hanh_phuc", "Cảm thấy hạnh phúc", ["#EC407A", "#F8BBD0"], "🇻🇳", "#FFFFFFE6", ["Feeling Happy", "Cảm thấy hạnh phúc"])
            ]
        },
        {
            section: "🎨 Holiday Caption",
            items: [
                cap("halloween_2026", "Halloween", ["#150804", "#C8540D"], "🎃", "#FFB182", ["Halloween", "Halloween"]),
                cap("autumn_2026", "Xin chào Mùa Thu", ["#FFE0A0", "#F6A53A"], "🍂", "#FFFFFF", ["Xin chào Mùa Thu", "Xin chào Mùa Thu"]),
                cap("christmas_eve_2026", "Giáng sinh an lành", ["#2FA85F", "#176B3A"], "🕯️", "#FFFFFF", ["Giáng sinh an lành", "Giáng sinh an lành"]),
                cap("christmas_day_2026", "Giáng sinh an lành", ["#E53935", "#A81818"], "🎄", "#FFFFFF", ["Giáng sinh an lành", "Giáng sinh an lành"]),
                cap("new_years_eve_2026", "Xin chào 2027!", ["#FFC64B", "#FFEDBF"], "🥂", "#643F00", ["Xin chào 2027!", "Xin chào 2027!"]),
                cap("new_years_day_2027", "Xin chào 2027!", ["#3B00EC", "#823FFF"], "💫", "#FFFFFF", ["Xin chào 2027!", "Xin chào 2027!"]),
                cap("new_years_day_2027_alternate", "2027", ["#FF0062", "#FF783F"], null, "#FFFFFF")
            ]
        },
        {
            section: "🎨 Decorative by Locket",
            items: [
                cap("toi_nho_em", "보고 싶어 🥺", ["#FFFFFF", "#6D9EEB"], null, "#000000E6"),
                cap("party_time", "Party Time!", ["#5EFFF5", "#FCFF57"], "🪩", "#000000E6"),
                cap("good_morning", "Good morning", ["#EF7402", "#EABF0F"], "☀️", "#FFFFFFE5", null, { daily_start_hour: 5, daily_end_hour: 10 }),
                cap("goodnight", "Goodnight", ["#370C6F", "#575CD4"], "🌙", "#FFFFFFE6", null, { daily_start_hour: 19.5, daily_end_hour: 24 }),
                cap("ootd", "OOTD", ["#FFFFFF", "#DBDBDB"], "🕶", "#101010E6"),
                cap("miss_you", "Miss you", ["#EC0C00", "#FF493F"], "🥰", "#FFFFFFDB")
            ]
        },
        {
            section: "🎨 Decorative by MinhHiep08",
            items: [
                cap("bunniesept nah", " bunniesept nah 🐰 ", ["#FF91B4", "#FFB9CF", "#FFE2ED"], null, "#77717A"),
                cap("MinhHiep08", "💻 MinhHiep08", ["#B8E7FF", "#A8F5D0", "#DCCBFF"], null, "#183153"),
                cap("Hieon", "Hieon", ["#B8E7FF", "#A8F5D0", "#DCCBFF"], null, "#183153"),
                cap("feeling_cute", "Feeling Cute", ["#F8BBD0", "#E91E63"], "🌷", "#FFFFFFE5", ["Feeling Cute", "Cảm thấy dthw"]),
                cap("cu", "Cu 🐎", ["#FFD6A5", "#FFF1A8", "#FFC4D6"], null, "#633B24"),
                cap("tuat", "Tuất", ["#2C1A0E", "#5D4037", "#D7A86E"], "🐕"),
                cap("coffee_time", "Coffee Time!", ["#4E342E", "#8D6E63"], "☕", "#FFFFFFE6", ["Coffee Time!", "Giờ uống cà phê!"]),
                cap("snake_vibes", "Snake Vibes", ["#2E7D32", "#66BB6A"], "🐍", "#FFFFFFE6", ["Snake Vibes", "Chất rắn"]),
                cap("mixue_time", "Mixue Time!", ["#FFF9C4", "#F8BBD0"], "🍦", "#000000E6", ["Mixue Time!", "Giờ Mixue!"]),
                cap("locket_time", "Locket Time!", ["#ECEFF1", "#B3E5FC"], "📷", "#000000E6"),
                cap("cinema_time", "Cinema Time!", ["#1A237E", "#455A64"], "🎬"),
                cap("graduation_day", "Happy Graduation Day!", ["#1A237E", "#283593"], "🎓", "#FFFFFFE6", ["Happy Graduation Day!", "Chúc mừng tốt nghiệp!"]),
                cap("shopping_time", "Shopping Time!", ["#B3E5FC", "#FFFFFF"], "🛍️", "#000000E6", ["Shopping Time!", "Giờ mua sắm!"]),
                cap("dinner_time", "Dinner Time!", ["#FFCCBC", "#FF8A80"], "🍽️", "#FFFFFFE6", ["Dinner Time!", "Giờ ăn tối!"]),
                cap("chilling_time", "Chilling Time!", ["#E1BEE7", "#F8BBD0"], "🌴", "#FFFFFFE6", ["Chilling Time!", "Giờ thư giãn!"])
            ]
        },
        {
            section: "🎨 Độc lạ đời sống",
            items: [
                cap("xin_vinh_biet_cu", "Xin vĩnh biệt cụ", ["#232526", "#414345"], "🕯️"),
                cap("chay_ngay_di", "Chạy ngay đi", ["#D31027", "#EA384D"], "🏃💨"),
                cap("luc_nao_co_tien_thi_moi_di_a", "Lúc nào có tiền thì mới đi á", ["#0F2027", "#203A43", "#2C5364"], "💸"),
                cap("cu_tu_tu_khoai_se_nhu", "Cứ từ từ khoai sẽ nhừ", ["#56AB2F", "#A8E063"], "🥔", "#000000E6"),
                cap("kiem_tra_nhan_pham", "Kiểm tra nhân phẩm", ["#654EA3", "#EAAFC8"], "🎲"),
                cap("doc_so_tai_khoan", "đọc số tài khoản", ["#1E90FF", "#00D4FF"], "💳"),
                cap("ai_so_thi_di_ve", "ai sợ thì đi về", ["#B71C1C", "#FF5722"], "🏃"),
                cap("con_cai_nit", "còn cái nịt", ["#D7CCC8", "#8D6E63"], "🧶"),
                cap("canh_bao_co_hat", "cảnh báo có hát", ["#9C27B0", "#E91E63"], "🎤"),
                cap("than_chua_ma_don", "Thân chưa mà dỡn", ["#607D8B", "#37474F"], "😔"),
                cap("ai_muon", "Ai mượn?", ["#E91E63", "#F44336"], "🤔"),
                cap("hay_ra_de_qua_a", "Hay ra dẻ quá à!", ["#FFF59D", "#80DEEA"], "🥺", "#000000E6"),
                cap("giam_suc_manh_con_tuong", "Giảm sức mạnh con tướng", ["#4CAF50", "#00BCD4"], "🎮"),
                cap("mac_co_qua_hai_oi", "Mắc cỡ quá hai ơi", ["#FFB74D", "#F8BBD0"], "😭"),
                cap("minh_la_lop", "Mình là lốp", ["#263238", "#455A64"], "🛞"),
                cap("dep_trai_co_gi_sai", "Đẹp trai có gì sai", ["#FF5722", "#FFC107"], "😎", "#000000E6"),
                cap("mong_ton_hoa_sen", "Mong tôn hoa sen thấy cảnh này", ["#D8B4E2", "#F8BBD0"], "🪷"),
                cap("dam_nhau_khong", "đấm nhau không", ["#E53935", "#FF7043"], "🥊"),
                cap("sieu_cap_ba_khi", "siêu cấp bá khí", ["#EC407A", "#F44336"], "🐉"),
                cap("du_an_ma", "dự án ma", ["#263238", "#455A64"], "👻"),
                cap("doi_roi", "Dỗi rồi", ["#FF5F6D", "#FFC371"], "😤", "#FFFFFF"),
                cap("mo_hon_nhung_tam_hien", "Mỏ hỗn nhưng tâm hiền", ["#FFB75E", "#ED8F03"], "🐤", "#FFFFFF")
            ]
        },
        {
            section: "🎨 Trend TikTok (36 Caption)",
            items: [
                cap("hoi_chieu_troi_mua", "Hồi chiều trời mưa...", ["#546E7A", "#263238"], "🌧️"),
                cap("con_vien_la_lan", "côn viên lá làn", ["#12C2E9", "#F64F59"], "🍂"),
                cap("gian_dang_iu_hong", "Gián đáng iu hong", ["#3E2723", "#6D4C41", "#A1887F"], "🪳"),
                cap("nau_xoi", "Nấu xói", ["#7B1FA2", "#E91E63", "#FFB74D"], "🙀"),
                cap("co_tien_lam_phien_thien_ha", "Có tiền làm phiền thiên hạ", ["#0F0C29", "#302B63", "#F7971E", "#FFD200"], "💰"),
                cap("nguoi_im_lang_gap_nguoi_hay_noi", "Người im lặng gặp người hay nói", ["#232526", "#414345", "#6C7A89", "#B0BEC5"], "🤐"),
                cap("roi_let_luon", "rồi lét luôn", ["#FF9A9E", "#FECFEF", "#FBC2EB", "#A6C1EE"], "💅", "#000000E6"),
                cap("roi_gay_luon", "rồi gay luôn", ["#FF6EC7", "#7873F5", "#4ADEDE", "#FFE66D"], "🌈"),
                cap("tuyet_doi_khong_nghe", "Tuyệt đối không nghe", ["#FF416C", "#FF4B2B"], "🙉"),
                cap("cha_nay_tu_luyen_ghe", "Cha này tự luyến ghê", ["#FFDEE9", "#B5FFFC", "#FAD0C4", "#FFD1FF"], "🪞", "#000000E6"),
                cap("co_bien_co_bien", "Có biến có biến", ["#FF512F", "#F09819", "#FFD200"], "🚨"),
                cap("hong_drama", "Hóng drama", ["#8A2387", "#E94057", "#F27121"], "🍿"),
                cap("cuoi_vcl_m_oi", "Cười vcl m oi", ["#F7971E", "#FFD200", "#FFEE58"], "😂", "#000000E6"),
                cap("vl_m_oi", "vl m ơi?", ["#1F1C2C", "#928DAB", "#C9D6FF"], "😳"),
                cap("noi_het_bi_mat_thi_co_yeu_hong", "Nói hết bị mật thì có yêu hong", ["#EE9CA7", "#FFDDE1", "#C6FFDD", "#FBD786"], "🤫", "#000000E6"),
                cap("flex_den_hoi_tho_cuoi", "Flex đến hơi thở cuối", ["#F7971E", "#FFD200"], "💎", "#000000E6"),
                cap("overthinking_vai_chuong", "Overthinking vai chưởng", ["#2C3E50", "#4CA1AF"], "🤯"),
                cap("chan_bo_may_di", "Chan bố mày đi", ["#870000", "#190A05"], "🙄", "#FFFFFF"),
                cap("oach_xa_lach", "oách xà lách", ["#11998E", "#38EF7D"], "🥬", "#FFFFFF"),
                cap("lai_phai_lo", "lại phải lọ", ["#FBD3E9", "#BB377D", "#6A0572"], "💔"),
                cap("ua_alo_1", "Ủa alo", ["#8E2DE2", "#4A00E0"], "📞", "#FFFFFF"),
                cap("ke_chuyen_nghe_choi", "Kể chuyện nghe chơi", ["#8A2387", "#E94057"], "🍿"),
                cap("hom_nay_toi_buon", "hôm nay tôi buồn", ["#141E30", "#243B55"], "🥀", "#FFFFFF"),
                cap("xinh_dep_tuyet_voi", "Xinh đẹp tuyệt vời", ["#FC5C7D", "#6A82FB"], "💅"),
                cap("tram_cam_nhe", "Trầm cảm nhẹ", ["#1F1C2C", "#928DAB"], "🫠"),
                cap("chua_du_wow", "Chưa đủ wow", ["#FF5349", "#EB0C00"], "⭐"),
                cap("boc_trung_sit_rit", "Bóc trúng sít rịt", ["#9C27B0", "#7B1FA2"], "🎁"),
                cap("hen_lam_moi_xui_duoc_vay_a", "Hên lắm mới xui được vậy á", ["#00BCD4", "#0097A7"], "😅"),
                cap("ra_duong_ne_moi_anh", "Ra đường nể mỗi anh", ["#2196F3", "#1976D2"], "👤"),
                cap("cung_cung_di", "Cũng cứng đi", ["#FFC107", "#FFA000"], "🚀"),
                cap("tuyet_doi_dien_anh", "Tuyệt đối điện ảnh", ["#455A64", "#263238"], "📷"),
                cap("du_ba_khi_chua", "Đủ bá khí chưa", ["#FF5722", "#E64A19"], "⚡"),
                cap("ua_alo_2", "Ủa alo?", ["#9C27B0", "#7B1FA2"], "❓"),
                cap("cai_gi_vay_troi", "Cái gì vậy trời", ["#F44336", "#D32F2F"], "❗"),
                cap("nay_la_het_cuu", "Này là hết cứu", ["#607D8B", "#455A64"], "❌"),
                cap("qua_la_dien_anh", "Quá là điện ảnh", ["#26A69A", "#00897B"], "📷")
            ]
        },
        {
            section: "🎨 Gen Z Life 🩻",
            items: [
                cap("hao_han", "Hảo hán", ["#114357", "#F29492"], "🗡️", "#FFFFFF"),
                cap("cam_lanh", "Cảm lạnh", ["#2193B0", "#6DD5ED"], "🤧", "#FFFFFF"),
                cap("bat_luc", "Bất lực", ["#2C3E50", "#3498DB"], "🏳️", "#FFFFFF"),
                cap("xin_lui_duoc_chua", "Xin lũi được chưa", ["#F6D365", "#FDA085"], "🥺", "#000000"),
                cap("rot_nuoc_mat", "Rớt nước mắt", ["#1CB5E0", "#000046"], "😭", "#FFFFFF"),
                cap("guc_nga", "Gục ngã", ["#3A1C71", "#D76D77"], "📉", "#FFFFFF"),
                cap("tien_dinh", "Tiền đình", ["#C33764", "#1D2671"], "🌪️", "#FFFFFF"),
                cap("che_manh", "Chê mạnh", ["#FF4E50", "#F9D423"], "👎", "#FFFFFF"),
                cap("xinh_gai_an_phim_1", "Xinh gái ấn phím 1", ["#F77062", "#FE5196"], "💅", "#FFFFFF"),
                cap("di_lam_vi_dam_me", "Đi làm vì đam mê", ["#FDC830", "#F37335"], "🤡", "#FFFFFF")
            ]
        },
        {
            section: "🎨 Meme vui nhộn",
            items: [
                cap("cuoi_xiu", "Cười xỉu", ["#FFEB3B", "#FF9800"], "😎", "#000000E6"),
                cap("toang_that_roi", "Toang thật rồi", ["#F44336", "#B71C1C"], "🐉"),
                cap("toi_roi_toi_roi", "Tới rồi tới rồi", ["#673AB7", "#512DA8"], "❗"),
                cap("khong_the_tin_noi", "Không thể tin nổi", ["#00BCD4", "#0097A7"], "❓")
            ]
        },
        {
            section: "🎨 Đời sống",
            items: [
                cap("ngay_moi_vui_ve", "Ngày mới vui vẻ", ["#4CAF50", "#2E7D32"], "☀️"),
                cap("ngu_ngon", "Ngủ ngon", ["#3F51B5", "#1A237E"], "🌙"),
                cap("an_com_chua", "Ăn cơm chưa?", ["#FF9800", "#F57C00"], "🍽️"),
                cap("di_choi_khong", "Đi chơi không?", ["#E91E63", "#C2185B"], "✈️")
            ]
        },
        {
            section: "🎨 Gen Z Slay",
            items: [
                cap("tinh_hoa_hoi_tu", "Tinh hoa hội tụ", ["#FFD700", "#FF8C00"], "✨", "#000000E6"),
                cap("phu_tinh_khong_phu_ban", "Phụ tình không phụ bản", ["#8E2DE2", "#4A00E0"], "🕶️"),
                cap("ngoan_xinh_yeu", "Ngoan xinh yêu của ai?", ["#FFAFBD", "#FFC3A0"], "🌸", "#000000E6"),
                cap("nhin_la_biet_uy_tin", "Nhìn là biết uy tín", ["#2980B9", "#2C3E50"], "👌")
            ]
        },
        {
            section: "🎨 Bất ổn & Khó đỡ",
            items: [
                cap("luon_vui_tuoi", "Luôn vui tươi", ["#00F2FE", "#4FACFE"], "🤡"),
                cap("bat_on_that_su", "Bất ổn thật sự", ["#636363", "#A2AB58"], "🫠"),
                cap("khong_cam_xuc", "Không cảm xúc", ["#434343", "#000000"], "🗿"),
                cap("phu_huynh_dung_xem", "Phụ huynh đừng xem", ["#FF0844", "#FFB199"], "🙈")
            ]
        },
        {
            section: "🎨 Check VAR & Hóng hớt",
            items: [
                cap("check_var", "Check VAR liền", ["#11998E", "#38EF7D"], "📺"),
                cap("qua_nhieu_su_de_thuong", "Quá nhiều sự dễ thương", ["#F38181", "#FCE38A"], "🎀", "#000000E6"),
                cap("song_gio_phu_doi_trai", "Sóng gió phủ đời trai", ["#3A1C71", "#D76D77"], "🌪️")
            ]
        },
        {
            section: "🎨 Góc Deadline & Đi Làm",
            items: [
                cap("deadline_ruot", "Deadline dí tụt quần", ["#ED213A", "#93291E"], "🔥"),
                cap("ca_o_ran_doc", "Cả ổ rắn độc", ["#0F2027", "#1B5E20", "#66BB6A"], "🐍"),
                cap("tien_dau_ma_tieu", "Tiền đâu mà tiêu", ["#11998E", "#38EF7D"], "💸"),
                cap("nghien_cuu_khoa_hoc", "Cần nạp cafein gấp", ["#0F2027", "#2C5364"], "☕")
            ]
        }
    ])
});

const rawStatus = ($response && ($response.status || $response.statusCode)) || 200;
const status = (rawStatus === 304 || rawStatus >= 400) ? 200 : rawStatus;
const respHeaders = Object.assign({}, ($response && $response.headers) || {});
for (const k of Object.keys(respHeaders)) {
    if (["content-encoding", "content-length", "transfer-encoding", "etag"].includes(k.toLowerCase())) {
        delete respHeaders[k];
    }
}
respHeaders["content-type"] = "application/json; charset=utf-8";

$done({ status, headers: respHeaders, body: JSON.stringify(obj) });
