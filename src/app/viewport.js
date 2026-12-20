import "@fortawesome/fontawesome-free/css/all.min.css";
import VueViewport from "@corejslib/vue/app/viewport";
import { updatePreset, updatePrimaryPalette, updateSurfacePalette, usePreset } from "@primeuix/themes";
import PrimeVue from "primevue/config";
import { createRouter, createWebHistory } from "vue-router";

const DARK_CLASS = "app-dark",
    PRESETS = {
        "aura": () => import( "@primeuix/themes/aura" ),
        "lara": () => import( "@primeuix/themes/lara" ),
        "material": () => import( "@primeuix/themes/material" ),
        "nora": () => import( "@primeuix/themes/nora" ),
    },
    EMPTY_COMPONENT = {
        "render": () => null,
    };

export default class PrimeVueViewport extends VueViewport {

    // public
    async init () {
        await super.init();

        window[ Symbol.for( "app" ) ] = this.app;
    }

    // protected
    _createRouter () {
        return createRouter( {
            "history": createWebHistory(),
            "routes": [
                {
                    "path": "/:pathMatch(.*)*",
                    "component": EMPTY_COMPONENT,
                },
            ],
        } );
    }

    _createVauApp () {
        const vue = super._createVauApp();

        vue.use( PrimeVue, {
            "license": this.app.config.primeVueLicense,
            "theme": {
                "options": {
                    "darkModeSelector": `.${ DARK_CLASS }`,
                },
            },
        } );

        // apply theme
        this.#applyTheme();

        // set theme listeners
        this.app.theme.on( "darkModeChange", this.#applyTheme.bind( this ) );
        this.app.theme.on( "themeChange", this.#applyTheme.bind( this ) );

        return vue;
    }

    // private
    async #applyTheme () {
        document.documentElement.classList.toggle( DARK_CLASS, this.app.theme.darkMode );

        const theme = this.app.theme.theme;

        if ( theme.preset ) {
            const { "default": preset } = await PRESETS[ theme.preset ]();

            usePreset( preset );
        }

        if ( theme.primaryPalette ) {
            updatePrimaryPalette( {
                "50": `{${ theme.primaryPalette }.50}`,
                "100": `{${ theme.primaryPalette }.100}`,
                "200": `{${ theme.primaryPalette }.200}`,
                "300": `{${ theme.primaryPalette }.300}`,
                "400": `{${ theme.primaryPalette }.400}`,
                "500": `{${ theme.primaryPalette }.500}`,
                "600": `{${ theme.primaryPalette }.600}`,
                "700": `{${ theme.primaryPalette }.700}`,
                "800": `{${ theme.primaryPalette }.800}`,
                "900": `{${ theme.primaryPalette }.900}`,
                "950": `{${ theme.primaryPalette }.950}`,
            } );
        }

        if ( theme.surfacePalette ) {
            updateSurfacePalette( theme.surfacePalette );
        }

        if ( theme.customTokens ) {
            updatePreset( theme.customTokens );
        }
    }
}
