import { openDialog } from "@corejslib/vue/app/viewport/open-dialog";
import ToastEventBus from "primevue/toasteventbus";
import AlertDialog from "#src/components/alert.dialog";
import ConfirmDialog from "#src/components/confirm.dialog";
import PromptDialog from "#src/components/prompt.dialog";

export * from "@corejslib/vue/utils";

export async function alert ( message, { title, width, iconCls } = {} ) {
    const cmp = await openDialog( AlertDialog, {
        "props": {
            message,
            title,
            width,
            iconCls,
        },
    } );

    return cmp.$waitClose();
}

export async function confirm ( message, { title, width, iconCls, okText } = {} ) {
    const cmp = await openDialog( ConfirmDialog, {
        "props": {
            message,
            title,
            width,
            iconCls,
            "okText": okText || undefined,
        },
    } );

    return !!( await cmp.$waitClose() );
}

export async function prompt ( message, { title, width } = {} ) {
    const cmp = await openDialog( PromptDialog, {
        "props": {
            message,
            title,
            width,
        },
    } );

    return ( await cmp.$waitClose() ) ?? null;
}

export function toast ( msg, timeout ) {
    let severity = "info";

    if ( msg !== null && typeof msg === "object" ) {
        if ( msg.ok === false ) severity = "error";

        msg = msg.statusText ?? msg + "";
    }

    ToastEventBus.emit( "add", {
        severity,
        "summary": msg,
        "life": timeout || 3000,
    } );
}
