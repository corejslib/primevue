export default [

    // public routes
    {
        "path": "/change-email",
        "name": "change-email",
        "meta": { "public": true },
        "component": () => import( "#src/components/change-email.view" ),
    },
    {
        "path": "/confirm-email",
        "name": "confirm-email",
        "meta": { "public": true },
        "component": () => import( "#src/components/confirm-email.view" ),
    },
    {
        "path": "/reset-password",
        "name": "reset-password",
        "meta": { "public": true },
        "component": () => import( "#src/components/reset-password.view" ),
    },
    {
        "path": "/telegram-webapp",
        "name": "telegram-webapp",
        "meta": { "public": true },
        "component": () => import( "#src/components/telegram-webapp.view" ),
    },
];
