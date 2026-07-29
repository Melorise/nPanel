package global

// AppStoreCompatibilityVersion is the newest upstream app-catalog contract
// that nPanel has audited against. It is intentionally separate from the
// nPanel product version stored in SystemVersion.
const AppStoreCompatibilityVersion = "v2.2.3"

// AppStoreCompatibilitySettingKey records the compatibility level used to
// build the currently cached app catalog. A level change requires a full
// catalog refresh even when the remote catalog timestamp is unchanged.
const AppStoreCompatibilitySettingKey = "AppStoreCompatibilityVersion"
