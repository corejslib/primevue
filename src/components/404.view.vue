<template>
    <div>
        <h1>404 {{ l10n("Page not found") }}</h1>
        <Button icon="fa-solid fa-file" label="Homepage" @click="gotoHomepage"/>
    </div>
</template>

<script>
import Button from "primevue/button";

export default {
    "components": { Button },

    "methods": {
        gotoHomepage () {
            this.$router.redirect( "/" );
        },
    },
};
</script>
