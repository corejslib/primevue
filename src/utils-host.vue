<template>
    <ToastComponent position="bottom-center"/>

    <DialogComponent v-for="dialog in dialogs" :key="dialog.id" :draggable="false" :header="dialog.title" modal :style="{ width: dialog.width + 'px', maxWidth: '90vw' }" :visible="true" @update:visible="_close(dialog, false)">
        <div class="utils-dialog-body">
            <i v-if="dialog.iconCls" class="utils-dialog-icon" :class="dialog.iconCls"/>

            <!-- message is trusted html provided by the caller of alert / confirm / prompt -->
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div class="utils-dialog-message" v-html="dialog.message"/>
        </div>

        <TextareaComponent v-if="dialog.type === 'prompt'" v-model="dialog.value" class="utils-dialog-input" rows="8" wrap="off"/>

        <template #footer>
            <ButtonComponent v-if="dialog.type !== 'alert'" :label="dialog.cancelText" severity="secondary" @click="_close(dialog, false)"/>

            <ButtonComponent autofocus :label="dialog.okText" @click="_close(dialog, true)"/>
        </template>
    </DialogComponent>
</template>

<script>
import ButtonComponent from "primevue/button";
import DialogComponent from "primevue/dialog";
import TextareaComponent from "primevue/textarea";
import ToastComponent from "primevue/toast";
import { dialogs } from "./utils.js";

export default {
    "components": { ButtonComponent, DialogComponent, TextareaComponent, ToastComponent },

    data () {
        return { dialogs };
    },

    "methods": {
        _close ( dialog, ok ) {
            const index = dialogs.indexOf( dialog );

            // already closed
            if ( index === -1 ) return;

            dialogs.splice( index, 1 );

            var result;

            if ( dialog.type === "confirm" ) {
                result = ok;
            }
            else if ( dialog.type === "prompt" ) {
                result = ok
                    ? ( dialog.value ?? "" ).trim()
                    : "";
            }

            dialog.resolve( result );
        },
    },
};
</script>

<style scoped>
.utils-dialog-body {
    display: flex;
    align-items: flex-start;
}

.utils-dialog-icon {
    flex: none;
    margin-right: 1.5rem;
    font-size: 2em;
}

.utils-dialog-message {
    flex: 1;
}

.utils-dialog-input {
    width: 100%;
    margin-top: 1rem;
}
</style>
