<template>
    <div class="viewport">
        <DynamicDialog/>

        <router-view v-if="ready"/>

        <component :is="dialog.component" v-if="dialog" v-bind="dialog.props" :visible="true" @hide="_closeDialog"/>

        <Teleport to="body">
            <div v-if="masked" class="viewport-mask" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; width: 100%; height: 100%; z-index: 10000; display: flex; flex-direction: column; gap: 16px; align-items: center; justify-content: center; background: rgba(255, 255, 255, 0.15); background: color-mix(in srgb, var(--p-surface-0, #fff) 15%, transparent)">
                <div style="display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 28px 40px; border-radius: 16px; background: #fff; background: var(--p-content-background, #fff); color: #333; color: var(--p-text-color, #333); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2)">
                    <ProgressSpinner animationDuration="1s" fill="transparent" stroke-width="10" style="width: 64px; height: 64px"/>

                    <div style="font-size: 16px; font-weight: 500; letter-spacing: 0.02em">
                        {{ l10n("Loading") }}...
                    </div>
                </div>
            </div>
        </Teleport>

        <UtilsHost/>
    </div>
</template>

<script>
import "./assets/scrollbars.css";
import VueViewport from "@corejslib/vue/viewport";
import DynamicDialog from "primevue/dynamicdialog";
import ProgressSpinner from "primevue/progressspinner";
import { useDialog } from "primevue/usedialog";
import { markRaw } from "vue";
import { setDialogService } from "#lib/utils";
import UtilsHost from "#src/utils-host";

// import AuthorizationDialog from "#src/components/authorization.dialog";
// import ResetPasswordDialog from "#src/components/reset-password.dialog";

// XXX
var AuthorizationDialog = null,
    ResetPasswordDialog = null;

setDialogService( useDialog() );

export default {
    "components": { DynamicDialog, ProgressSpinner, UtilsHost },

    "extends": VueViewport,

    data () {
        return {
            "masked": false,
            "ready": false,
            "dialog": null,
        };
    },

    created () {

        // resolved after the session is initialized, navigation guards wait for it
        this._sessionReady = new Promise( resolve => {
            this._resolveSessionReady = resolve;
        } );

        this._setupRouter();
    },

    "methods": {
        async _ready () {
            this.$app.mask();

            try {
                await this.$app.initSession();

                this._resolveSessionReady();

                // wait for the initial navigation
                try {
                    await this.$router.isReady();
                }
                catch {}

                this.ready = true;
            }
            finally {
                this.$app.unmask();
            }
        },

        mask () {
            this.masked = true;
        },

        unmask () {
            this.masked = false;
        },

        // router
        _setupRouter () {
            const router = this.$router;

            router.beforeEach( async to => {
                await this._sessionReady;

                // public route, or user is authorized
                if ( to.meta.public || this.$app.user ) return true;

                // private route without a session: wait for sign in, then continue navigation
                return this._authorize();
            } );

            router.beforeResolve( async to => {
                const action = to.meta.action;

                if ( !action ) return true;

                // handler returns true, false or a location to redirect
                return this[ `_action_${ action }` ]( to );
            } );
        },

        // shows authorization dialog until the user is signed in
        async _authorize () {
            if ( !AuthorizationDialog ) return false;

            this.$app.unmask();

            while ( !this.$app.user ) {
                await this._showDialog( AuthorizationDialog, {
                    "authorize": async options => {
                        const res = await this.$app.signIn( options );

                        if ( res.ok ) this._closeDialog();

                        return res;
                    },
                } );
            }

            return true;
        },

        // returns first value of the query parameter
        _getQueryParam ( to, name ) {
            const value = to.query[ name ];

            return Array.isArray( value )
                ? value[ 0 ]
                : value;
        },

        // special routes
        async _action_resetPassword ( to ) {
            this._showDialog( ResetPasswordDialog );

            return true;
        },

        async _action_confirmEmail ( to ) {

            // parse token
            const token = this._getQueryParam( to, "token" );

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

            return "/";
        },

        async _action_changeEmail ( to ) {

            // parse token
            const token = this._getQueryParam( to, "token" );

            if ( !token ) return "/";

            this.$app.unmask();

            this._showDialog( AuthorizationDialog, {
                "emailHint": false,
                "authorize": async options => {
                    const res = await this.$api.call( "account/set-email-by-token", token, options );

                    if ( res.ok ) {
                        this._closeDialog();

                        this.$router.replace( "/" );

                        this.$toast( l10n( "Email address changed" ) );
                    }

                    return res;
                },
            } );

            return true;
        },

        // XXX
        async _action_telegramWebApp ( to ) {
            return true;
        },

        // dialogs
        _showDialog ( component, props = {} ) {
            if ( !component ) return Promise.resolve();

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
    },
};
</script>

<style scoped>
.viewport {
    position: fixed;
    inset: 0;
    overflow: auto;
}
</style>
