export default {
    "public": [
        {
            "path": "/:pathMatch(.*)*",
            "component": () => import( "#src/components/404.view" ),
        },
        {
            "path": "/change-email",
            "component": () => import( "#src/components/change-email.view" ),
        },
        {
            "path": "/confirm-email",
            "component": () => import( "#src/components/confirm-email.view" ),
        },
        {
            "path": "/reset-password",
            "component": () => import( "#src/components/reset-password.view" ),
        },
        {
            "path": "/telegram-webapp",
            "component": () => import( "#src/components/telegram-webapp.view" ),
        },
    ],
};
