<template>
    <div class="dialog-body">
        <i v-if="iconCls" :class="iconCls"/>

        <div>{{ message }}</div>
    </div>

    <div class="dialog-footer">
        <ButtonComponent :label="cancelText" severity="secondary" @click="dialogRef.close(false)"/>

        <ButtonComponent autofocus :label="okText" @click="dialogRef.close(true)"/>
    </div>
</template>

<script>
import ButtonComponent from "primevue/button";

export default {
    "components": { ButtonComponent },

    "inject": [ "dialogRef" ],

    data () {
        return { ...this.dialogRef.data };
    },
};
</script>

<style scoped>
.dialog-body {
    display: flex;
    gap: 12px;
    align-items: center;
}

.dialog-footer {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    margin-top: 20px;
}
</style>
