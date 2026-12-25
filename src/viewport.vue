<template>
    <div class="viewport" :class="{ 'viewport-loading': !ready }">
        <component :is="'router-view'" v-if="ready"/>

        <div v-else class="viewport-skeleton" style="display: flex; flex-direction: column; position: fixed; inset: 0; box-sizing: border-box; padding: 1rem 1rem 0; overflow: hidden">
            <div class="viewport-skeleton-toolbar" style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem">
                <Skeleton height="2.25rem" width="10rem"/>

                <Skeleton borderRadius="2rem" height="2.25rem" style="margin: 0 auto" width="35%"/>

                <Skeleton shape="circle" size="2.25rem"/>
            </div>

            <div class="viewport-skeleton-grid" style="display: grid; flex: 1; grid-template-columns: repeat(3, calc((100% - 2rem) / 4.5)); justify-content: center; gap: 0.89rem 1rem; align-content: start; min-height: 0; overflow: hidden">
                <div v-for="n in 60" :key="n">
                    <div class="viewport-skeleton-thumbnail" style="aspect-ratio: 16 / 9">
                        <Skeleton borderRadius="5px" height="100%" width="100%"/>
                    </div>

                    <div class="viewport-skeleton-info" style="display: flex; gap: 0.33rem; margin-top: 0.33rem">
                        <Skeleton shape="circle" size="1rem" style="flex-shrink: 0"/>

                        <div class="viewport-skeleton-text" style="display: flex; flex: 1; flex-direction: column; gap: 0.22rem">
                            <Skeleton height="0.44rem" width="90%"/>

                            <Skeleton height="0.44rem" width="60%"/>
                        </div>
                    </div>
                </div>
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

.viewport-loading {
    overflow: hidden;
}
</style>
