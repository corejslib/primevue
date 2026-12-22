import "@fortawesome/fontawesome-free/css/all.min.css";
import VueViewport from "@corejslib/vue/app/viewport";
import { updatePreset, updatePrimaryPalette, updateSurfacePalette, usePreset } from "@primeuix/themes";
import PrimeVue from "primevue/config";
import DialogService from "primevue/dialogservice";

const DARK_CLASS = "app-dark",
    PRESETS = {
        "aura": () => import( "@primeuix/themes/aura" ),
        "lara": () => import( "@primeuix/themes/lara" ),
        "material": () => import( "@primeuix/themes/material" ),
        "nora": () => import( "@primeuix/themes/nora" ),
    };

export default class PrimeVueViewport extends VueViewport {
    #preset;
    #locale;
    #primevue;

    // public
    async init () {
        await super.init();

        document.documentElement.classList.toggle( DARK_CLASS, this.app.theme.darkMode );

        const theme = this.app.theme.theme;

        if ( theme.preset ) {
            ( { "default": this.#preset } = await PRESETS[ theme.preset ]() );
        }

        try {
            ( { [ this.app.locale.language ]: this.#locale } = await import( `primelocale/js/${ this.app.locale.language }` ) );
        }
        catch {}
    }

    async setLocale ( language ) {
        try {
            ( { [ language ]: this.#locale } = await import( `primelocale/js/${ language }` ) );

            this.#primevue.config.locale = this.#locale;
        }
        catch {}
    }

    // protected
    _createVauApp () {
        const vue = super._createVauApp();

        this.#primevue = vue.use( PrimeVue, {
            "license": this.app.config.primeVueLicense,
            "locale": this.#locale,
            "theme": {
                "preset": this.#preset,
                "options": {
                    "darkModeSelector": `.${ DARK_CLASS }`,
                },
            },
        } );

        // dialogs
        vue.use( DialogService );
        vue.config.globalProperties.$openDialog = this.app.utils.openDialog;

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
