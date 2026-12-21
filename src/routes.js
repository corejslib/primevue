export default [

    // public routes with special handlers, see viewport.vue
    {
        "path": "/telegram-webapp",
        "name": "telegram-webapp",
        "meta": {
            "public": true,
            "action": "telegramWebApp",
        },
        "component": () => import( "#src/components/empty" ),
    },
    {
        "path": "/reset-password",
        "name": "reset-password",
        "meta": {
            "public": true,
            "action": "resetPassword",
        },
        "component": () => import( "#src/components/empty" ),
    },
    {
        "path": "/confirm-email",
        "name": "confirm-email",
        "meta": {
            "public": true,
            "action": "confirmEmail",
        },
        "component": () => import( "#src/components/empty" ),
    },
    {
        "path": "/change-email",
        "name": "change-email",
        "meta": {
            "public": true,
            "action": "changeEmail",
        },
        "component": () => import( "#src/components/empty" ),
    },
];
