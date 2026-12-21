<template>
    <div class="viewport">
        <DynamicDialog/>

        <router-view v-if="ready"/>

        <ToastComponent position="bottom-center"/>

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
    </div>
</template>

<script>
import VueViewport from "@corejslib/vue/viewport";
import DynamicDialog from "primevue/dynamicdialog";
import ProgressSpinner from "primevue/progressspinner";
import ToastComponent from "primevue/toast";
import { useDialog } from "primevue/usedialog";
import { markRaw } from "vue";
import { setDialogService } from "#src/utils";

// import AuthorizationDialog from "#src/components/authorization.dialog";

// XXX
var AuthorizationDialog = null;

export default {
    "components": { DynamicDialog, ProgressSpinner, ToastComponent },

    "extends": VueViewport,

    data () {
        return {
            "masked": false,
            "ready": false,
            "dialog": null,
        };
    },

    "methods": {
        async _ready () {
            setDialogService( useDialog() );

            this._setupRouter();

            this.mask();

            try {
                await this.$app.initSession();

                // the router starts the initial navigation on install
                this.$.appContext.app.use( this.$app.router );

                try {
                    await this.$router.isReady();
                }
                catch {}

                this.ready = true;
            }
            finally {
                this.unmask();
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
            const router = this.$app.router;

            router.beforeEach( async to => {

                // public route, or user is authorized
                if ( to.meta.public || this.$app.user ) return true;

                // private route without a session: wait for sign in, then continue navigation
                return this._authorize();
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
