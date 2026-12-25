<template>
    <div class="viewport">
        <component :is="'router-view'" v-if="ready"/>

        <div v-else class="viewport-skeleton">
            <div class="viewport-skeleton-toolbar">
                <Skeleton height="2.25rem" width="14rem"/>

                <Skeleton height="2.25rem" style="margin-left: auto" width="18rem"/>

                <Skeleton v-for="n in 3" :key="n" height="2.25rem" width="7rem"/>
            </div>

            <div class="viewport-skeleton-row viewport-skeleton-header">
                <Skeleton height="1.25rem" width="1.25rem"/>

                <Skeleton v-for="col in 6" :key="col" height="1.25rem" width="60%"/>
            </div>

            <div class="viewport-skeleton-rows">
                <div v-for="row in 30" :key="row" class="viewport-skeleton-row">
                    <Skeleton height="1.25rem" width="1.25rem"/>

                    <Skeleton v-for="col in 6" :key="col" height="1rem" :width="`${45 + ((row * 17 + col * 29) % 50)}%`"/>
                </div>
            </div>

            <div class="viewport-skeleton-paginator">
                <Skeleton v-for="n in 7" :key="n" shape="circle" size="2rem"/>
            </div>
        </div>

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
import ProgressSpinner from "primevue/progressspinner";
import Skeleton from "primevue/skeleton";
import ToastComponent from "primevue/toast";

export default {
    "components": { ProgressSpinner, Skeleton, ToastComponent },

    "extends": VueViewport,

    data () {
        return {
            "masked": false,
        };
    },

    "methods": {

        // public
        mask () {
            this.masked = true;
        },

        unmask () {
            this.masked = false;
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

.viewport-skeleton {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    height: 100%;
    padding: 1rem;
    overflow: hidden;
}

.viewport-skeleton-toolbar {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 1rem;
}

.viewport-skeleton-row {
    display: grid;
    grid-template-columns: 1.25rem 0.5fr 2fr 1.5fr 1fr 1fr 0.75fr;
    gap: 1.5rem;
    align-items: center;
    flex: 1 0 2.75rem;
    padding: 0 0.75rem;
    border-bottom: 1px solid var(--p-content-border-color, #e2e8f0);
}

.viewport-skeleton-header {
    flex: 0 0 3rem;
}

.viewport-skeleton-rows {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
}

.viewport-skeleton-paginator {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    padding-top: 1rem;
}
</style>
