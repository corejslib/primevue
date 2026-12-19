import "@fortawesome/fontawesome-free/css/all.min.css";
import VueViewport from "@corejslib/vue/app/viewport";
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
    }
}
