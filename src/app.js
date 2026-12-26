import VueApp from "@corejslib/vue/app";
import AuthorizationDialog from "#src/components/authorization.dialog";
import routes from "#src/routes";

export default class PrimeVueApp extends VueApp {

    // public
    async init () {
        await super.init();

        this._addRoutes( routes );
    }

    async reload () {
        this.mask();

        return super.reload();
    }

    async signOut () {

        // mask viewport immidiately, this is required, when api is not connected
        this.mask();

        return super.signOut();
    }

    // protected
    // XXX
    _createRouter () {
        const router = super._createRouter();

        router.beforeEach( async to => {

            // private
            if ( to.meta.private ) {

                // authenticated
                if ( this.isAuthenticated ) {
                    return true;
                }

                // not authenticated
                else {

                    // XXX
                    this.unmask();
                    const authenticated = await this.utils.confirm( "Authenticate?" );

                    if ( authenticated ) {
                        return true;
                    }
                    else {
                        return "/";
                    }
                }
            }

            // public
            else {
                if ( to.meta.redirectIfAuthenticated ) {
                    return to.meta.redirectIfAuthenticated;
                }
                else {
                    return true;
                }
            }
        } );

        return router;
    }

    // XXX move to vue
    _addRoutes ( routes ) {
        const router = this.router;

        if ( Array.isArray( routes ) ) {
            for ( const route of routes ) {
                this.#prepareRoute( route, false );

                router.addRoute( route );
            }
        }
        else {
            for ( const type of [ "public", "private" ] ) {
                if ( !routes[ type ] ) continue;

                for ( const route of routes[ type ] ) {
                    this.#prepareRoute( route, type === "private" );

                    router.addRoute( route );
                }
            }
        }
    }

    async _onConnectionError ( res ) {
        if ( res ) this.utils.toast( res );

        this.unmask();

        await this.utils.alert( l10n( "Unable to connect to the API server. Check that you have an internet connection." ), {
            "title": l10n( "Connection error" ),
        } );

        this.mask();
    }

    async _onSignout ( res ) {
        if ( res ) this.utils.toast( res );

        this.unmask();

        await this.utils.alert( l10n( "Your session was terminated on the API server." ), {
            "title": l10n( "Session closed" ),
        } );

        this.mask();
    }

    async _onAuthorization () {
        const cmp = await this.viewport.vue.$mount( AuthorizationDialog );

        return cmp.show();
    }

    async _onAccessDenied () {
        const res = await this.utils.confirm( l10n( "Your access permissions were changed on API server. Please, reload application to apply updates." ), {
            "title": l10n( "Access denied" ),
            "iconCls": "fa-solid fa-triangle-exclamation",
            "okText": l10n( "Reload" ),
        } );

        if ( res ) {
            this.mask();

            await this.reload();
        }
    }

    // private
    #prepareRoute ( route, isPrivate ) {
        route.meta ||= {};
        route.meta.private = isPrivate;

        if ( route.children ) {
            for ( const children of route.children ) {
                this.#prepareRoute( children, isPrivate );
            }
        }
    }
}
