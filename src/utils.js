import ToastEventBus from "primevue/toasteventbus";
import { reactive } from "vue";

export * from "@corejslib/vue/utils";

// dialogs queue, rendered by <UtilsHost/>
export const dialogs = reactive( [] );

let dialogId = 0;

function showDialog ( dialog ) {
    return new Promise( resolve => {
        dialogs.push( {
            "id": ++dialogId,
            ...dialog,
            resolve,
        } );
    } );
}

export async function alert ( message, { title, width = 350, iconCls } = {} ) {
    title ??= l10n( "Warning" );
    iconCls ??= "fa-solid fa-triangle-exclamation";

    return showDialog( {
        "type": "alert",
        title,
        message,
        width,
        iconCls,
        "okText": "Ok",
    } );
}

export async function confirm ( message, { title, width = 350, iconCls, okText } = {} ) {
    title ??= l10n( "Confirmation" );

    iconCls ??= "fa-solid fa-circle-question";

    okText ||= "Ok";

    return showDialog( {
        "type": "confirm",
        title,
        message,
        width,
        iconCls,
        okText,
        "cancelText": l10n( "Cancel" ),
    } );
}

export async function prompt ( message, { title, width = 450 } = {} ) {
    return showDialog( {
        "type": "prompt",
        title,
        message,
        width,
        "iconCls": null,
        "okText": "Ok",
        "cancelText": l10n( "Cancel" ),
        "value": "",
    } );
}

export function toast ( msg, timeout ) {
    var severity = "info";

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
