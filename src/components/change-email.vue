<template>
    <component :is="dialog.component" v-if="dialog" v-bind="dialog.props"/>
</template>

<script>
import { markRaw } from "vue";

// import AuthorizationDialog from "#src/components/authorization.dialog";

// XXX
var AuthorizationDialog = null;

export default {
    data () {
        return {
            "dialog": null,
        };
    },

    mounted () {
        const token = [ this.$route.query.token ].flat()[ 0 ];

        if ( !token ) return this.$router.replace( "/" );

        if ( !AuthorizationDialog ) return;

        this.dialog = {
            "component": markRaw( AuthorizationDialog ),
            "props": {
                "emailHint": false,
                "authorize": async options => {
                    const res = await this.$api.call( "account/set-email-by-token", token, options );

                    if ( res.ok ) {
                        this.dialog = null;

                        this.$router.replace( "/" );

                        this.$toast( l10n( "Email address changed" ) );
                    }

                    return res;
                },
            },
        };
    },
};
</script>
