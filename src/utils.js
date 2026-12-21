import ToastEventBus from "primevue/toasteventbus";
import { reactive } from "vue";
import AlertDialog from "#src/components/alert-dialog";

export * from "@corejslib/vue/utils";

export const dialogs = reactive( [] );

let dialogId = 0,
    dialogService;

export function setDialogService ( service ) {
    dialogService = service;
}

function showDialog ( dialog ) {
    return new Promise( resolve => {
        dialogs.push( {
            "id": ++dialogId,
            ...dialog,
            resolve,
        } );
    } );
}

export function alert ( message, { title, width = 350, iconCls } = {} ) {
    return new Promise( resolve => {
        dialogService.open( AlertDialog, {
            "props": {
                "header": title ?? l10n( "Warning" ),
                "modal": true,
                "draggable": false,
                "style": { "width": `${ width }px` },
            },
            "data": {
                message,
                "iconCls": iconCls ?? "fa-solid fa-triangle-exclamation",
                "okText": "Ok",
            },
            "onClose": () => resolve(),
        } );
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
