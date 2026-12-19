<template>
    <div class="viewport">
        <component :is="view" v-if="view" :key="currentView"/>

        <component :is="dialog.component" v-if="dialog" v-bind="dialog.props" :visible="true" @hide="_closeDialog"/>

        <div v-if="masked" class="viewport-mask">
            <ProgressSpinner/>
        </div>

        <UtilsHost/>
    </div>
</template>

<script>
import "./assets/scrollbars.css";
import VueViewport from "@corejslib/vue/viewport";
import ProgressSpinner from "primevue/progressspinner";
import { markRaw } from "vue";
import UtilsHost from "#src/utils-host";

// import AuthorizationDialog from "#src/components/authorization.dialog";
// import ResetPasswordDialog from "#src/components/reset-password.dialog";

// XXX
var AuthorizationDialog = null,
    ResetPasswordDialog = null;

export default {
    "components": { ProgressSpinner, UtilsHost },
    "extends": VueViewport,

    data () {
        return {
            "masked": false,
            "view": null,
            "currentView": null,
            "dialog": null,
        };
    },

    created () {

        // incremented on every mount request, used to drop outdated async mounts
        this._mountId = 0;
    },

    "methods": {
        async _ready () {
            this.$app.mask();

            await this.$app.initSession();

            // wait for the initial vue-router navigation
            await this.$router.isReady();

            this.route();
        },

        mask () {
            this.masked = true;
        },

        unmask () {
            this.masked = false;
        },

        // router
        async route () {
            this.$app.mask();

            try {
                const path = this.$route.path;

                if ( path === "/telegram-webapp" ) {
                    await this.routeTelegramWebApp();
                }
                else if ( path === "/reset-password" ) {
                    await this.routeResetPasword();
                }
                else if ( path === "/confirm-email" ) {
                    await this.routeConfirmEmail();
                }
                else if ( path === "/change-email" ) {
                    await this.routeChangeEmail();
                }
                else {
                    await this._route();
                }
            }
            finally {
                this.$app.unmask();
            }
        },

        async _route () {
            if ( this.$app.user ) {
                return this.routePrivate();
            }
            else {
                return this.routePublic();
            }
        },

        // replaces current location with "/" and routes again
        async _goHome () {
            await this.$router.replace( "/" );

            await this.route();
        },

        // returns first value of the query parameter
        _getQueryParam ( name ) {
            const value = this.$route.query[ name ];

            return Array.isArray( value )
                ? value[ 0 ]
                : value;
        },

        async routeResetPasword () {
            this.$app.unmask();

            await this._showDialog( ResetPasswordDialog );
        },

        async routeConfirmEmail () {

            // parse token
            const token = this._getQueryParam( "token" );

            if ( !token ) {
                this.$toast( l10n( "Email confirmation token is invalid" ) );
            }
            else {
                const res = await this.$api.call( "session/confirm-email-by-token", token );

                if ( res.ok ) {
                    this.$toast( l10n( "Email confirmed successfully" ) );
                }
                else {
                    this.$toast( res );
                }
            }

            await this._goHome();
        },

        async routeChangeEmail () {

            // parse token
            const token = this._getQueryParam( "token" );

            if ( token ) {
                this.$app.unmask();

                await this._showDialog( AuthorizationDialog, {
                    "emailHint": false,
                    "authorize": async options => {
                        const res = await this.$api.call( "account/set-email-by-token", token, options );

                        if ( res.ok ) {
                            this._goHome();

                            this.$toast( l10n( "Email address changed" ) );
                        }

                        return res;
                    },
                } );
            }

            await this._goHome();
        },

        // dialogs
        _showDialog ( component, props = {} ) {
            return new Promise( resolve => {

                // close previously opened dialog
                this._closeDialog();

                this.dialog = {
                    "component": markRaw( component ),
                    props,
                    resolve,
                };
            } );
        },

        _closeDialog () {
            const dialog = this.dialog;

            if ( !dialog ) return;

            this.dialog = null;

            dialog.resolve();
        },

        // sections
        // this.publicView / this.privateView are loaders, defined by the descendant: () => import( "..." )
        async routePublic () {
            if ( !this.publicView ) return;

            return this._mountView( "public", this.publicView );
        },

        async routePrivate () {
            if ( !this.privateView ) return;

            return this._mountView( "private", this.privateView );
        },

        async _mountView ( type, load ) {
            if ( this.currentView === type ) return;

            const id = ++this._mountId;

            try {

                // load only the section that is needed for the current session state
                const loaded = await load(),
                    component = loaded?.default ?? loaded;

                // newer route request was started while the chunk was loading
                if ( id !== this._mountId ) return;

                this.view = markRaw( component );
                this.currentView = type;
            }
            catch ( e ) {
                if ( id === this._mountId ) {
                    this.view = null;
                    this.currentView = null;
                }

                throw e;
            }
        },

        // XXX
        async routeTelegramWebApp () {

            // if ( !this.$app.telegram ) {
            //     this.$utils.alert( l10n( "Telegram web application initialized incorrectly" ) );

            //     return;
            // }

            // // load telegram components
            // await import( "@/telegram-components" );

            // const components = ( await import( "#src/components/telegram/components" ) ).default;

            // const botComponent = components.get( this.$app.telegram.bot.type );

            // if ( !botComponent ) return this.$app.telegram.close();

            // await botComponent.runWebApp( this );
        },
    },
};
</script>

<style scoped>
.viewport {
    position: fixed;
    inset: 0;
    overflow: auto;
}

.viewport-mask {
    position: fixed;
    inset: 0;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    background: color-mix(in srgb, var(--p-surface-0, #fff) 60%, transparent);
}
</style>
