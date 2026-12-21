<template>
    <div/>
</template>

<script>
export default {
    async mounted () {
        const token = [ this.$route.query.token ].flat()[ 0 ];

        if ( !token ) {
            this.$toast( l10n( "Email confirmation token is invalid" ) );
        }
        else {
            this.$app.mask();

            const res = await this.$api.call( "session/confirm-email-by-token", token );

            this.$app.unmask();

            this.$toast( res.ok
                ? l10n( "Email confirmed successfully" )
                : res );
        }

        this.$router.replace( "/" );
    },
};
</script>
