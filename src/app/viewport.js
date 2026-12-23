import "@fortawesome/fontawesome-free/css/all.min.css";
import VueViewport from "@corejslib/vue/app/viewport";
import { updatePreset, updatePrimaryPalette, updateSurfacePalette, usePreset } from "@primeuix/themes";
import PrimeVue from "primevue/config";
import DialogService from "primevue/dialogservice";

const DARK_CLASS = "app-dark",
    PRESETS = {
        "aura": () => import( /* webpackChunkName: "primevue/theme-[request]", webpackPreload: true */ "@primeuix/themes/aura" ),
        "lara": () => import( /* webpackChunkName: "primevue/theme-[request]", webpackPreload: true */ "@primeuix/themes/lara" ),
        "material": () => import( /* webpackChunkName: "primevue/theme-[request]", webpackPreload: true */ "@primeuix/themes/material" ),
        "nora": () => import( /* webpackChunkName: "primevue/theme-[request]", webpackPreload: true */ "@primeuix/themes/nora" ),
    };

export default class PrimeVueViewport extends VueViewport {
    #primevue;

    // public
    async setLocale ( language ) {
        const locale = await this.#loadLocale( language );

        if ( locale ) {
            this.#primevue.config.locale = locale;
        }
    }

    // protected
    async _createVauApp () {
        const vue = await super._createVauApp();

        this.#primevue = vue.use( PrimeVue, {
            "license": this.app.config.primeVueLicense,
            "theme": {
                "options": {
                    "darkModeSelector": `.${ DARK_CLASS }`,
                },
            },
        } );

        await Promise.all( [

            //
            this.#applyTheme(),
            this.setLocale( this.app.locale.language ),
        ] );

        // dialogs
        vue.use( DialogService );
        vue.config.globalProperties.$openDialog = this.app.utils.openDialog;

        // set theme listeners
        this.app.theme.on( "darkModeChange", this.#applyTheme.bind( this ) );
        this.app.theme.on( "themeChange", this.#applyTheme.bind( this ) );

        return vue;
    }

    // private
    async #loadPreset ( preset ) {
        if ( typeof PRESETS[ preset ] === "function" ) {
            ( { "default": PRESETS[ preset ] } = await PRESETS[ preset ]() );
        }

        return PRESETS[ preset ];
    }

    async #loadLocale ( language ) {
        try {
            const locale = await import( /* webpackChunkName: "primevue/locales/[request]" */ `primelocale/js/${ language }` );

            return locale[ language ];
        }
        catch {}
    }

    async #applyTheme () {
        const theme = this.app.theme.theme,
            preset = await this.#loadPreset( theme.preset );

        document.documentElement.classList.toggle( DARK_CLASS, this.app.theme.darkMode );

        if ( preset ) {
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
