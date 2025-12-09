// app.config.js
const ENV_BY_CHANNEL = {
    dev: { API_URL: "http://10.0.2.2:3000" },
    staging: { API_URL: "https://uat.icheck.elementree.co.in/api" },
    production: { API_URL: "https://uat.icheck.elementree.co.in/api" },
};

export default ({ config }) => {
    const channel =
        process.env.EAS_UPDATE_CHANNEL ||
        process.env.EAS_BUILD_PROFILE ||
        "dev";

    const env = ENV_BY_CHANNEL[channel] ?? ENV_BY_CHANNEL.dev;



    return {
        ...config,
        "name": "iCheck",
        "slug": "myreactnativepaperapp",
        version: "1.0.1",
        orientation: "default",
        "scheme": "myreactnativepaperapp",
        userInterfaceStyle: "automatic",
        newArchEnabled: true,

        updates: {
            enabled: true,
            fallbackToCacheTimeout: 0,
            url: `https://u.expo.dev/${"17f416bb-7d80-4ec7-9102-b834ec786a6f"}`, // <-- project-specific
        },
        // safer than a fixed string

        ios: {
            supportsTablet: true,
            buildNumber: "1",
        },

        android: {
            versionCode: 1,
            permissions: [
                "INTERNET",
                "ACCESS_NETWORK_STATE",
                "CAMERA",
                // Keep legacy storage only if truly needed for older devices:
                // "READ_EXTERNAL_STORAGE",
                // "WRITE_EXTERNAL_STORAGE",
                // Modern Android 13+ scoped media:
                "READ_MEDIA_IMAGES",
                "READ_MEDIA_VIDEO",
                "READ_MEDIA_AUDIO",
                "READ_CALENDAR",
                "WRITE_CALENDAR",
            ],
            adaptiveIcon: {
                foregroundImage: "./assets/images/app_icon.png",
                backgroundColor: "#ffffff",

            },
            edgeToEdgeEnabled: true,
            "package": "com.anuj.g.MyReactNativePaperApp"
        },

        web: {
            bundler: "metro",
            output: "static",
        },

        plugins: [
            "expo-router",
            [
                "expo-image-picker",
                {
                    photosPermission:
                        "The app accesses your photos to let you share them with your friends.",
                },
            ],
            "expo-web-browser",
            [
                "expo-splash-screen",
                {
                    image: "./assets/images/app_icon.png", // ensure path exists
                    imageWidth: 150,
                    resizeMode: "contain",
                    backgroundColor: "#ffffff",
                },
            ],
            "expo-background-task"
            ["expo-calendar", { calendarPermission: "The app needs to access your calendar." }],

            // Allow HTTP in dev builds only
            ...(channel === "dev"
                ? [["expo-build-properties", { android: { usesCleartextTraffic: true } }]]
                : [])
        ].filter(Boolean),

        experiments: { typedRoutes: true },

        extra: {
            router: {},
            eas: { projectId: "17f416bb-7d80-4ec7-9102-b834ec786a6f" }, // <-- fill
            apiUrl: env.API_URL,
            env: channel,
        },

        runtimeVersion: "1.0.0",
    };
};
