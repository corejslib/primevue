import "@fortawesome/fontawesome-free/css/all.min.css";
import VueViewport from "@corejslib/vue/app/viewport";
import { updatePreset, updatePrimaryPalette, updateSurfacePalette, usePreset } from "@primeuix/themes";
import aura from "@primeuix/themes/aura";
import PrimeVue from "primevue/config";

const DARK_CLASS = "app-dark";

export default class PrimeVueViewport extends VueViewport {

    // public
    async init () {

        // set theme listeners
        this.app.theme.on( "darkModeChange", this.#applyTheme.bind( this ) );
        this.app.theme.on( "themeChange", this.#applyTheme.bind( this ) );

        // apply theme
        this.#applyTheme();

        await super.init();

        window[ Symbol.for( "app" ) ] = this.app;
    }

    // protected
    // XXX use router
    _createVauApp () {
        const vue = super._createVauApp();

        vue.use( PrimeVue, {
            "license": this.app.config.primeVueLicense,
            "theme": {
                "preset": aura,
                "options": {
                    "darkModeSelector": `.${ DARK_CLASS }`,
                },
            },
        } );

        // XXX
        // vue use( router )

        return vue;
    }

    // private
    #applyTheme () {
        document.documentElement.classList.toggle( DARK_CLASS, this.app.theme.darkMode );

        const theme = this.app.theme.theme;

        if ( theme.preset ) {
            usePreset( theme.preset );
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
