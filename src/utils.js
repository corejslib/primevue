import ToastEventBus from "primevue/toasteventbus";
import AlertDialog from "#src/components/alert.dialog";
import ConfirmDialog from "#src/components/confirm.dialog";
import PromptDialog from "#src/components/prompt.dialog";

export * from "@corejslib/vue/utils";

let dialogService;

export function setDialogService ( service ) {
    dialogService = service;
}

// resolves with the value passed to dialogRef.close( value )
export function openDialog ( component, { header, width = 350, data, props } = {} ) {
    return new Promise( resolve => {
        dialogService.open( component, {
            "props": {
                header,
                "modal": true,
                "draggable": false,
                "style": { "width": `${ width }px` },
                ...props,
            },
            data,
            "onClose": options => resolve( options?.data ),
        } );
    } );
}

export function alert ( message, { title, width, iconCls } = {} ) {
    return openDialog( AlertDialog, {
        "header": title ?? l10n( "Warning" ),
        width,
        "data": {
            message,
            "iconCls": iconCls ?? "fa-solid fa-triangle-exclamation",
            "okText": "Ok",
        },
    } );
}

export async function confirm ( message, { title, width, iconCls, okText } = {} ) {
    const res = await openDialog( ConfirmDialog, {
        "header": title ?? l10n( "Confirmation" ),
        width,
        "data": {
            message,
            "iconCls": iconCls ?? "fa-solid fa-circle-question",
            "okText": okText || "Ok",
            "cancelText": l10n( "Cancel" ),
        },
    } );

    return !!res;
}

export async function prompt ( message, { title, width = 450 } = {} ) {
    const res = await openDialog( PromptDialog, {
        "header": title,
        width,
        "data": {
            message,
            "okText": "Ok",
            "cancelText": l10n( "Cancel" ),
        },
    } );

    return res ?? null;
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
