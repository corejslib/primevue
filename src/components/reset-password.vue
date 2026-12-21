<template>
    <component :is="dialog.component" v-if="dialog" v-bind="dialog.props"/>
</template>

<script>
import { markRaw } from "vue";

// import ResetPasswordDialog from "#src/components/reset-password.dialog";

// XXX
var ResetPasswordDialog = null;

export default {
    data () {
        return {
            "dialog": null,
        };
    },

    mounted () {
        if ( !ResetPasswordDialog ) return;

        this.dialog = {
            "component": markRaw( ResetPasswordDialog ),
            "props": {},
        };
    },
};
</script>
