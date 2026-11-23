$(document).ready(function () {
    //GetDefaultLighting();
    GetAnimationFromHWForMacroPad();
});

//----------------Settings---------------------|
function GetMacroPadSetting() {
    var url = 'MacroPad/GetSetting'
    CallMethodGETDefault(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $('#macropad_settings_t').empty();
                $('#macropad_settings_t').html(result);
            }
        },
        function (result, status, xhr) {
        },
    )
}

//Save settings data
function SaveMacroPadSettings(iskeyboardUpdated = false) {
    debugger;
    var url = 'MacroPad/SaveSettings'
    var frm = $("#frmMacroPadSetting");
    var data = new FormData(frm[0]);
    data.set('KeyboardLayout', $("#frmMacroPadSetting .language_dd #basic").children("option:selected").attr('value'));
    CallMethodPost(url, data,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                if (iskeyboardUpdated) {
                    UpdateKeyBindingsOnLayoutChangeMacroPad();
                }
            }
        },
        function (result, status, xhr) {
        },
    )
}

function UpdateKeyBindingsOnLayoutChangeMacroPad() {
    var keyboard = $("#macropad_SettingLayoutOption").val();
    var url = 'MacroPad/DeleteOnLayoutSettingChange'
    var data = new FormData();
    data.set('layout', keyboard);
    CallMethodPost(url, data,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                if (result.isBetaProgram == true) {
                    OpenFeedbackFormModal(true);
                    BindFeedbackFormModal(result.data)
                }
            }
        },
        function (result, status, xhr) {
        },
    )
}

//reset to default settings
//reset selection
function ResetUserDragSelectionForMacroPad() {
    $('#dvMacroPadMultiSelectKeyBoardContainer span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
    $('#dvMacroPadMultiSelectKeyBoardContainer .keylight-1').removeAttr("data-keyselectioncolor");
    $('.setBordercolrEffect li[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
}

function MacroPadResettoDefault() {
    var url = 'MacroPad/ResetSettings'
    var frm = $("#frmMacroPadSetting");
    var data = new FormData(frm[0]);
    CallMethodPost(url, data,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                if ($("#pills-tab #li_macrokeydock_tab").is(":visible")) {
                    $("#macrokeydock_tab").trigger('click');
                }
                else if ($("#pills-tab #ddl_li_macrokeydock_tab").is(":visible")) {
                    var deviceid = $("#hdnActiveDeviceId").val();
                    deviceid = parseInt(deviceid);
                    if (deviceid && deviceid > 0) {
                        $("#macrokeydock_tab_" + deviceid).trigger('click');
                    }
                    else {
                        $("#macrokeydock_tab_1").trigger('click');
                    }
                }

            }
        },
        function (result, status, xhr) {
        },
    )
}

//---------------------------------------------|

function GetDefaultLightingForMacroPad() {
    //
    //StopSyncEffectTimer();
    var url = 'MacroPad/GetDefaultLighting'
    CallMethodGETDefault(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $('.macroPadLighting .effcet-contentmacropad').empty();
                $(".macroPadLighting .colorpicker-default").remove();
                $('.macroPadLighting .effcet-contentmacropad').html(result);
                $('.macroPadLighting .effects a').removeClass("active");
                var effectName = $(result).find('input[name="EffectName"]').val();
                var linktoactivate = $('.effects a[data-id="' + effectName + '"]');
                $(linktoactivate).addClass("active");
                ChangeHoverEffectonKeyboardForMacroPad(effectName);
                LoadLightingKeyboardForMacroPad();
                ChangeKeyboardLightingEffectForMacroPad();
            }
        },
        function (result, status, xhr) {
        },
    )
}

function ChangeHoverEffectonKeyboardForMacroPad(effectName) {
    //if (effectName === "Custom") {
    //	$('.macroPadLighting #dvMacroPadMultiSelectKeyBoardContainer').addClass("hoverEffect");
    //	$(".macroPadLighting #dvMacroPadMultiSelectKeyBoardContainer").addClass("IsSelectable");
    //	$('.macroPadLighting #dvMacroPadMultiSelectKeyBoardContainer').css({ 'pointer-events': 'auto' });
    //}
    //else {
    //	$('.macroPadLighting #dvMacroPadMultiSelectKeyBoardContainer').removeClass("hoverEffect");
    //	$(".macroPadLighting #dvMacroPadMultiSelectKeyBoardContainer").removeClass("IsSelectable");
    //	$('.macroPadLighting #dvMacroPadMultiSelectKeyBoardContainer').css({ 'pointer-events': 'none' });
    //}
    if (effectName === "Custom") {
        $('.macroPadLighting .unique_keyboard').addClass("hoverEffect");
        $(".macroPadLighting #dvMacroPadMultiSelectKeyBoardContainer").addClass("IsSelectable");

        var selectedcustomeffect = $('#frmMacroPad #SelectedCustomEffect').val();
        if (selectedcustomeffect === "Static") {
            $('.effcet-contentmacropad').css('margin-top', '1rem');
            $('.macroPadLighting .ui-container').css({ "margin-left": "-19px" });
        }
        else {
            $('.effcet-contentmacropad').css('margin-top', '0.25rem');
            $('.macroPadLighting .ui-container').css({ "margin-left": "0px" });
        }
    }
    else {
        $('.macroPadLighting .unique_keyboard').removeClass("hoverEffect");
        $(".macroPadLighting #dvMacroPadMultiSelectKeyBoardContainer").removeClass("IsSelectable");
        $('.macroPadLighting .unique_keyboard').css({ "margin-left": "" });
        $('.effcet-contentmacropad').css('margin-top', '2rem');
    }
}

//Sets the layout on lighting page
function LoadLightingKeyboardForMacroPad() {
    var languageCode = $('#frmMacroPad #KeyboardLayoutMacroPad').val();
    //$(".macroPadLighting .keyboard_english").hide();
    //$(".macroPadLighting .keyboard_french").hide();
    //$(".macroPadLighting .keyboard_german").hide();
    //$(".macroPadLighting .keyboard_italian").hide();
    //$(".macroPadLighting .keyboard_norwegian").hide();
    //$(".macroPadLighting .keyboard_spanish").hide();
    //$(".macroPadLighting .keyboard_EnglishUK").hide();

    //if (languageCode == "French") {
    //	$(".macroPadLighting .keyboard_french").show();
    //}
    //else if (languageCode == "German") {
    //	$(".macroPadLighting .keyboard_german").show();
    //}
    //else if (languageCode == "Italian") {
    //	$(".macroPadLighting .keyboard_italian").show();
    //}
    //else if (languageCode == "Nordic") {
    //	$(".macroPadLighting .keyboard_norwegian").show();
    //}
    //else if (languageCode == "Spanish") {
    //	$(".macroPadLighting .keyboard_spanish").show();
    //}
    //else if (languageCode == "UK") {
    //	$(".macroPadLighting .keyboard_EnglishUK").show();
    //}
    //else {
    $(".macroPadLighting .keyboard_english").show();
    //}

}

function GetAnimationFromHWForMacroPad() {
    var getWebSocketMessagesFromMacroPad = function (onMessageReceived) {
        var scheme = document.location.protocol == "https:" ? "wss" : "ws";
        var url = `` + scheme + `://${location.host}/MacroPad/GetAnimationFromHW`
        //console.log('url is: ' + url);

        var webSocket = new WebSocket(url);

        webSocket.onmessage = onMessageReceived;
        webSocket.onclose = (event) => {
            webSocket = null;
        };
    };

    getWebSocketMessagesFromMacroPad(function (message) {
        if (message != null && message.data != null) {
            if (!document.hidden && (($("#pills-tab #macrokeydock_tab").hasClass("active") && $("#tab-macrokeydock #macropad_lighting_tab").hasClass("active"))
                || ($("#pills-tab #ddl_li_macrokeydock_tab a").hasClass("active") && $("#tab-macrokeydock #macropad_lighting_tab").hasClass("active")))) {
                var arrcolors = JSON.parse(message.data);
                SetAllKeyColorsForMacroPad(arrcolors);
            }
        }

    });
}

function SetAllKeyColorsForMacroPad(arrColors) {

    var colors = arrColors;
    $.each(colors, function (i, val) {
        var red = val.r ? val.r++ : val.r = 0;
        var green = val.g ? val.g++ : val.g = 0;
        var blue = val.b ? val.b++ : val.b = 0;
        //console.log(red + " ," + green + " ," + blue);
        var colour = "rgba(" + red + ", " + green + ", " + blue + ", 0.5)";
        var keySpan = $("#dvMacroPadMultiSelectKeyBoardContainer span[data-matrixId='" + i + "']");

        if (keySpan.length > 0) {//keyboard key color
            var $keyitem = keySpan.parent().find("key");
            $keyitem.css('background-color', colour);
            $keyitem.css('margin-top', '4px');
        }
        //else {//side panel led color
        //	keySpan = $(".macroPadLighting .unique_keyboard li[data-matrixid='" + i + "']");
        //	if (keySpan.length > 0) {
        //		$(keySpan).find(".led_color").css('background-color', colour);
        //		customLIColorBindingForMacroPad(keySpan, colour);
        //	}
        //}
    });
}

function ChangeSyncColorFlagForMacroPad(Start) {
    $.post(
        "/MacroPad/SyncColorFlagChanged?startSync=" + Start,
        function () {
        }
    );
}

function GetLightingEffectDataForMacroPad(effect) {
    //console.log("trigger");
    //StopSyncEffectTimer();
    var url = 'MacroPad/GetSelectedLighting?_effectName=' + effect;

    CallMethodGETDefault(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $('.macroPadLighting .effcet-contentmacropad').empty();
                $(".macroPadLighting .colorpicker-default").remove();
                $('.macroPadLighting .effcet-contentmacropad').html(result);
                ChangeKeyboardLightingEffectForMacroPad();
            }
        },
        function (result, status, xhr) {
        },
    )
}

function ChangeKeyboardLightingEffectForMacroPad() {
    customLightingForMacroPad();
    //StopSyncEffectTimer();
    var effectName = $('#frmMacroPad input[name="EffectName"]').val();
    if (!effectName) { return; }
    //reset the key selection
    ResetUserDragSelectionForMacroPad();
    ChangeHoverEffectonKeyboardForMacroPad(effectName);
    if (effectName !== "Off") {

        if (effectName === "Static") {
            ChangeSyncColorFlagForMacroPad(false);
            var colour = $('#macropad_dc_single .colorpicker-circle-anchor__color').css("background");
            //alert(colour);
            if (colour.includes("rgb")) {
                colour = extractRgbForMacroPad(colour);
            }
            else {
                colour = extractRgbForMacroPad(hexToRgbAForMacroPad(colour));
            }
            if (colour[0] == 0 && colour[1] == 0 && colour[2] == 0) {
                colour = $("#macropad_LightingSingleColour").val();
                if (colour.includes("rgb")) {
                    colour = extractRgbForMacroPad(colour);
                }
                else {
                    colour = extractRgbForMacroPad(hexToRgbAForMacroPad(colour));
                }
            }
            var brightness = $('#macropad_Brightness').val();
            colour = "rgba(" + colour[0] + ", " + colour[1] + ", " + colour[2] + ", " + ((brightness / 102) - 0.2) + ")";
            $('.macroPadLighting .unique_keyboard key').css('background-color', colour);
            $('.macroPadLighting .unique_keyboard key').css('margin-top', '4px');
        }
        else {
            ChangeSyncColorFlagForMacroPad(true);
        }
    }
    else {
        ChangeSyncColorFlagForMacroPad(false);
        //for off
        setTimeout(function () {
            $('.macroPadLighting .unique_keyboard key').css('background-color', '');
        },1000)
       

    }
}

//Everest Keybinding-End
// Custom Everest Lighting Mode Start
//https://cdpn.io/Mobius1/debug/qRxaqQ
//https://mobius1.github.io/Selectable/api/methods/enable.html
var selectableMacroPad = null;
function customLightingForMacroPad() {
    var effectName = $('#frmMacroPad input[name="EffectName"]').val();
    if (!effectName) { return; }
    var languageCode = $('#KeyboardLayoutMacroPad').val();
    //reset the object if layout is changed
    if (selectableMacroPad != null) {
        if (effectName.toLowerCase() == 'custom') {
            if (selectableMacroPad.container.getAttribute("data-language") != languageCode) {
                selectableMacroPad.disable();
                selectableMacroPad = null;
            }
        }
    }

    if (selectableMacroPad != null) {
        if (effectName.toLowerCase() == 'custom') {
            selectableMacroPad.enable();
        }
        else {
            selectableMacroPad.disable();
        }
        return;
    }
    else {
        if (effectName.toLowerCase() != 'custom') {
            return;
        }
    }
    //var container = document.getElementById("dvkeyboardLeftContent");
    //var container = document.getElementById("dvMultiSelectKeyBoard");

    var container;


    container = document.getElementById("dvMacroPadMultiSelectKeyBoardContainer");
    var rect = container.getBoundingClientRect();
    //var boxes = [].slice.call(container.getElementsByClassName("box"));
    var filter = "selectable";
    /* INIT SELECTABLE */

    selectableMacroPad = new Selectable({
        filter: ".keylight-1",
        appendTo: container,
        autoScroll: {
            increment: 15,
            threshold: 0
        },

        lasso: {
            border: "3px dotted",
            borderColor: "rgba(0, 68, 255, 1)",
            backgroundColor: "rgba(0, 68, 255, 0.5)"
        }
    });

    selectableMacroPad.on("end", function (e, selected, unselected) {

        if (effectName !== "Custom") {
            return;
        }
        //reset selection
        ResetUserDragSelectionForMacroPad();

        $.each(selected, function (key, value) {
            if (value.node.localName == "li") {
                $(value.node).attr('data-keyselectioncolor', 'selected');

            }
            else {
                var keySpan = $(value.node).find("span[data-id]");
                $(keySpan).attr('data-keyselectioncolor', 'selected');
                $(keySpan).closest(".keylight-1").attr('data-keyselectioncolor', 'selected');
                //$(keySpan).css('border', '10px solid #fff!important');
            }
        });

        var MatrixIds = getSelectedKeyIdsForMacroPad();

        if (MatrixIds !== "") {
            SaveMacroPadLightingEffect(false, MatrixIds);
        }
        //console.log(MatrixIds);
    });
}

//Return selected matrix ids
function getSelectedKeyIdsForMacroPad() {
    var MatrixIds = $('#dvMacroPadMultiSelectKeyBoardContainer span[data-keyselectioncolor="selected"]').map(function () {
        return $(this).attr("data-matrixId");
    }).get().join();

    return MatrixIds;
}

function customLIColorBindingForMacroPad(lielement, colour) {

    var classes = $(lielement).parents('.setBordercolrEffect').attr("class");

    if (classes != '') {

        //if (classes.indexOf('led_lights_top') > -1) {
        //	$(lielement).find(".led_bdr").css('border-bottom', '2px solid ' + colour);
        //}
        //else if (classes.indexOf('led_lights_left') > -1) {
        //	$(lielement).find(".led_bdr").css('border-right', '2px solid ' + colour);
        //}
        //else if (classes.indexOf('led_lights_bottom') > -1) {
        //	$(lielement).find(".led_bdr").css('border-bottom', '2px solid ' + colour);
        //}
        //else if (classes.indexOf('led_lights_right') > -1) {
        //	$(lielement).find(".led_bdr").css('border-left', '2px solid ' + colour);
        //}
    }

}

function extractRgbForMacroPad(css) {
    return css.match(/[0-9.]+/gi)
}

function hexToRgbAForMacroPad(hex) {
    var c;
    if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
        c = hex.substring(1).split('');
        if (c.length == 3) {
            c = [c[0], c[0], c[1], c[1], c[2], c[2]];
        }
        c = '0x' + c.join('');
        return 'rgba(' + [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') + ',1)';
    }
    throw new Error('Bad Hex');
}

function runProgramKeyBindingMacroPad() {
	const { ipcRenderer } = require("electron");
	ipcRenderer.send("select-mp-run-program");	
}

function openFolderKeyBindingMacroPad() {
	const { ipcRenderer } = require("electron");
	ipcRenderer.send("select-mp-open-folder");
}

function GetCustomEffectDataForMacroPad(effect) {
    var url = 'MacroPad/GetSelectedCustomEffect?_effectName=' + effect;

    CallMethodGETDefault(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $('.effcet-contentmacropad').empty();
                $(".colorpicker-default").remove();
                $('.effcet-contentmacropad').html(result);

                if (effect === "Static") {
                    $('.effcet-contentmacropad').css('margin-top', '1rem');
                    $('.macroPadLighting .ui-container').css({ "margin-left": "-19px" });
                }
                else {
                    $('.effcet-contentmacropad').css('margin-top', '0.25rem');
                    $('.macroPadLighting .ui-container').css({ "margin-left": "0px" });
                }
            }

        },
        function (result, status, xhr) {
        },
    )
}

$(document).on('click', '.macroPadKeybinding .keycolor', function (e) {
    $(this).next().trigger('click');
});

$(document).on('click', '.macroPadKeybinding .unique_keyboard span[data-id]', function (e) {
    var KeyId;
    if ($(e.target).is('img')) {
        KeyId = $(e.target).parent().attr('data-id');
    }
    else if ($(e.target).is('d')) {
        KeyId = $(e.target).parent().attr('data-id');
    }
    else {
        KeyId = $(e.target).attr('data-id');
    }
    var $element = $(".macroPadKeybinding .ev_keybindingmacropad_tab a[data-keyid='" + KeyId + "']");
    $(".macroPadKeybinding .ev_keybindingmacropad_tab a").removeClass('active');
    $element.addClass('active');
    $(".macroPadKeybinding .ev_keybindingmacropad_tab a[data-keyid='" + KeyId + "']").trigger('click');
});


// MacroPad Keybinding-Start--------------------------------------------------------------

function DeleteKeyBindingForMacroPad(id) {
    var KeyId = id;
    var url = 'MacroPad/DeleteMacroPadKeyBinding?KeyId=' + KeyId;
    CallMethodGET(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $("#dv_MacroPad_DeleteKeyBinding .modal").modal('hide');
                $('body').removeClass('modal-open');
                $('.modal-backdrop').remove();
                GetAllKeyboardBindingForMacroPad();
            }
        },
        function (result, status, xhr) {
        },
    )
}

function SetBindedKeyColorForMacroPad() {

    $('.macroPadKeybinding .ev_keybindingmacropad_tab a').each(function () {
        var $keyTab = $(this);
        var keyId = $keyTab.attr('data-keyid');

        //selects the keyboard key

        var $keySpan = $(".macroPadKeybinding .unique_keyboard span[data-id='" + keyId + "']");
        //if ($keySpan.length == 0) {
        //	$keySpan = $(".macroPadKeybinding .unique_keyboard a[data-id='" + keyId + "']");
        //}

        if ($keyTab.attr('data-keyassigned').toLowerCase() == ("True").toLowerCase()) {
            if ($keyTab.attr('data-function') == 'Default') {
                //$keySpan.attr('data-keycolor', 'gery');
            } else if ($keyTab.attr('data-function') == 'Disable') {
                $keySpan.attr('data-keycolor', 'red');
            } else {
                $keySpan.attr('data-keycolor', 'blue');
            }
            $keySpan.parent().attr("draggable", true);
        } else {
            $keySpan.attr('data-keycolor', '');
            $keySpan.parent().attr("draggable", false);
        }

    });
}

function GetAllKeyboardBindingForMacroPad() {
    var url = 'MacroPad/GetAllKeyboardBinding';
    CallMethodGETDefaultAsync(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $('.macroPadKeybinding .sidebar_mini').empty();
                $('.macroPadKeybinding .sidebar_mini').html(result);
                //setTimeout(function () { SetEverestBindedKeyColor(); }, 2000);
                SetBindedKeyColorForMacroPad();
                //var linkKey = $('.macroPadKeybinding .ev_keybindingmacropad_tab a')[0];
                //$(linkKey).trigger('click');

                $('.macroPadKeybinding .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
                $('.macroPadKeybinding .unique_keyboard .keylight-1').removeAttr("data-keyselectioncolor");
                //GetSelectedKeyboardBinding(0);
                $('.macroPadKeybinding .macropad_kb_edit').empty();
                LoadKeyboardForMacroPad();
                //$('.macroPadKeybinding .macropad_kb_edit').html(null);;
            }
        },
        function (result, status, xhr) {
        },
    )
}

function LoadKeyboardForMacroPad() {

    var languageCode = $('.macroPadKeybinding #KeyboardLayoutMacroPad').val();
    //$("#keyboard_english").hide();
    //$("#keyboard_french").hide();
    //$("#keyboard_german").hide();
    //$("#keyboard_italian").hide();
    //$("#keyboard_norwegian").hide();
    //$("#keyboard_spanish").hide();
    //$("#keyboard_EnglishUK").hide();

    //if (languageCode == "French") {
    //	$("#keyboard_french").show();
    //}
    //else if (languageCode == "German") {
    //	$("#keyboard_german").show();
    //}
    //else if (languageCode == "Italian") {
    //	$("#keyboard_italian").show();
    //}
    //else if (languageCode == "Nordic") {
    //	$("#keyboard_norwegian").show();
    //}
    //else if (languageCode == "Spanish") {
    //	$("#keyboard_spanish").show();
    //}
    //else if (languageCode == "UK") {
    //	$("#keyboard_EnglishUK").show();
    //}
    //else {
    $("#keyboard_english").show();
    //}

}

function GetSelectedKeyboardBindingForMacroPad(id) {

    var selectedKeyid = $(".frmMacroPadKeyBinding #KeyId").val();
    var functionval = $('.frmMacroPadKeyBinding #cmb_MacroPad_kb_FunctionValue').val();
    var functionType = $('.frmMacroPadKeyBinding #cmb_MacroPad_kb_FunctionType').val();
    if (selectedKeyid == -1) {
        $(".frmMacroPadKeyBinding #KeyId").val(id);
        //$.ajaxSetup({ async: false });
        SaveMacroPadKeyBinding();
        //$.ajaxSetup({ async: true });
    }

    var KeyId = id;
    var url = 'MacroPad/GetSelectedKeyboardBinding?KeyId=' + KeyId;
    CallMethodGETDefault(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $('.macroPadKeybinding .macropad_kb_edit').empty();
                $('.macroPadKeybinding .macropad_kb_edit').html(result);
                $('.macroPadKeybinding .ev_keybindingmacropad_tab a').each(function () {

                    var $keyTab = $(this);
                    var keyId = $keyTab.attr('data-keyid');

                    if ($keyTab.attr('data-function') == 'Default') {
                        $('.macroPadKeybinding .ev_keybindingmacropad_tab a[data-keyid="' + keyId + '"]').css('display', 'none');
                    }
                });
                var $currentTab = $('.macroPadKeybinding .ev_keybindingmacropad_tab a[data-keyid="' + KeyId + '"]');
                $currentTab.css('display', '');

                if (selectedKeyid == -1) {
                    $currentTab.attr('data-keyassigned', true);
                    $currentTab.attr('data-function', functionType);
                    var spanFuntype = $('.macroPadKeybinding .key-tabs a.active').find('span.key_title');
                    spanFuntype.text(functionval);
                }


                //selects the keyboard key      
                $('.macroPadKeybinding .unique_keyboard .keylight-1').removeAttr("data-keyselectioncolor");
                $('.macroPadKeybinding .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
                var keySpan;
                keySpan = $(".macroPadKeybinding .unique_keyboard span[data-id='" + id + "']");
                $(keySpan).attr('data-keyselectioncolor', 'selected');
                $(keySpan).closest('.keylight-1').attr('data-keyselectioncolor', 'selected');

                //Show hide delete button.
                if (KeyId != 0 && $('#frmMacroPad_KeyBinding #FunctionValue').val() != '')
                    $(".macroPadKeybinding #btnDeleteMacroPadKeyBinding").css('display', 'block');
                else
                    $(".macroPadKeybinding #btnDeleteMacroPadKeyBinding").css('display', 'none');

            }

        },
        function (result, status, xhr) {
        },
    )

}

function customMacroPadLIColorBinding(lielement, colour) {

    var classes = $(lielement).parents('.setBordercolrEffect').attr("class");

    if (classes != '') {

        if (classes.indexOf('led_lights_top') > -1) {
            $(lielement).find(".led_bdr").css('border-bottom', '2px solid ' + colour);
        }
        else if (classes.indexOf('led_lights_left') > -1) {
            $(lielement).find(".led_bdr").css('border-right', '2px solid ' + colour);
        }
        else if (classes.indexOf('led_lights_bottom') > -1) {
            $(lielement).find(".led_bdr").css('border-bottom', '2px solid ' + colour);
        }
        else if (classes.indexOf('led_lights_right') > -1) {
            $(lielement).find(".led_bdr").css('border-left', '2px solid ' + colour);
        }
    }

}

$(document).on('click', '.MacroPad-color-type a, .MacroPad-direction a', function () {
    //ChangeKeyboardLightingEffect();
    SaveMacroPadLightingEffect(false);
});

$(document).on('change', '#macropadSyncDisplay, #macropadBsyncdevice, #macropadBsyncprofile', function () {
    //$('#Bsyncprofile').change(function () {
    SaveMacroPadLightingEffect(false);
});

//drag drop key data update
function updateKeyBindingForMP(fromId, toId) {
    if (fromId != toId) {
        var url = 'MacroPad/UpdateSelectedKeyBinding?FromId=' + fromId + '&ToId=' + toId;
        CallMethodGETAsync(url,
            function (result, status, xhr) {
                if (result.isBetaProgram == true) {
                    OpenFeedbackFormModal(true);
                    BindFeedbackFormModal(result.data)
                } else {
                    $('#hfDragToId').val('');
                    $('#hfDragFromId').val('')
                    $('#macropad_key_tab').trigger("click");
                    $(".macroPadKeybinding .ev_keybindingmacropad_tab a[data-newkeyid='" + toId + "']").trigger("click");
                }
            },
            function (result, status, xhr) {
                $('#hfDragToId').val('');
                $('#hfDragFromId').val('')
            },
        )
    }
    else {
        $('#hfDragToId').val('');
        $('#hfDragFromId').val('')
    }
}

//hotkey switch---------------------------------------------------------------------------------

var IsMacroPadFNValuecalled2 = true;

function MacroPadOpenKeyboardShorcut2() {
    $('#_MacroPadKeyBinding #dv_macropad_kb_KeyBoardShorcut2 #ShortcutPopupMacroPad2').show();
    GetFNLayerBinding2ForMP();
}

function GetFNLayerBinding2ForMP() {
    //debugger;
    var functionType = "Keyboard Function";
    if ($("#cmb_macropad_kb_FunctionType").val() == "Hotkey Switch") {
        functionType = "Hotkey Switch";
    }
    $.ajax({
        type: "GET",
        url: "MacroPad/GetMacroPadFunctionTypeValues",
        data: { "functionType": functionType },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $("#cmb_macropad_Fn_Shortcut2").empty();
                $.each(result, function () {
                    var transFunctionValue = this.functionValue;
                    if (this.functionValueTranslable != null && this.functionValueTranslable != '' && this.functionValueTranslable != undefined)
                        transFunctionValue = this.functionValueTranslable;
                    $("#cmb_macropad_Fn_Shortcut2").append('<option value="' + this.functionValue + '" data-content="' + this.functionImage + ' ' + transFunctionValue + '">' + this.functionValue + '</option>');
                });
                $("#cmb_macropad_Fn_Shortcut2").selectpicker("refresh");

                $('select[id=cmb_macropad_Fn_Shortcut2]').val($("#_MacroPadKeyBinding #lblKeyboardShortcut2").text());
                $('#cmb_macropad_Fn_Shortcut2').selectpicker('refresh');

                var cmbFNValue = $("#cmb_macropad_Fn_Shortcut2").val();
                if (cmbFNValue == null || cmbFNValue == "") {
                    IsMacroPadFNValuecalled2 = false;
                    //$('select[id=cmb_everest_Fn_Shortcut]').val(getMessageByKey('selectkeyboardFN'));
                    $('select[id=cmb_macropad_Fn_Shortcut2]').prop("selectedIndex", 0).change();
                    //$('#cmb_everest_Fn_Shortcut').selectpicker('refresh');
                    IsMacroPadFNValuecalled2 = true;
                }
                else {
                    $('#_MacroPadKeyBinding #txtMPKeyboardKey2').val('');
                }

            }
        },
        error: function (xhr, status, error) {
        }
    });
}


function ChangeMacroPadFNValue2(element) {
    if (IsMacroPadFNValuecalled2) {
        clearcheckboxandtextboxforKBSortcut2MP();
        var functionValue = $(element).val();
        if (functionValue == "Select Keyboard Function") {
            $("#_MacroPadKeyBinding #lblKeyboardShortcut2").text(getMessageByKey('selectkeyboard'));
            $('#_MacroPadKeyBinding #txtMPKeyboardKey2').val('');
        }
        else {
            $("#_MacroPadKeyBinding #lblKeyboardShortcut2").text(functionValue);
        }
        SaveMacroPadtKeyBinding();
    }
}

function MacroPadCloseKeyboardShorcut2() {
    $('#dv_macropad_kb_KeyBoardShorcut2 #ShortcutPopupMacroPad2').hide();
}

function MacroPadKeyboardKeyEnter2(e) {
    if (e.keyCode == 13) {
        MacroPadCloseKeyboardShorcut2();
        return false;
    }
}

function MacroPadKBShortcutKeyDown2(e) {
    clearFNSelectforKBSortcut2ForMP();
    $("#_MacroPadKeyBinding #shortcutkeycode").val(e.keyCode);
    //console.log("keyCode: " + e.keyCode);
    if (!e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey && e.key != "ContextMenu") {
        //For Space
        if (e.keyCode == 32 || e.keyCode == 96 || e.keyCode == 97 || e.keyCode == 98 || e.keyCode == 99 || e.keyCode == 100
            || e.keyCode == 101 || e.keyCode == 102 || e.keyCode == 103 || e.keyCode == 104 || e.keyCode == 105 || e.keyCode == 111
            || e.keyCode == 106 || e.keyCode == 109 || e.keyCode == 107 || e.keyCode == 110) {
            $(e.target).val(e.code);
        }
        else {
            $(e.target).val(e.key);
        }
        MacroPadCreateKeyBoardShortcutLabel2();
        //$(e.target).val('');
        e.stopPropagation();
        return true;
    }
    return false
}

//Only for PrtScreen
function MacroPadKBShortcutKeyUP2(e) {

    $("#_MacroPadKeyBinding #shortcutkeycode").val(e.keyCode);
    //console.log("keyCode: " + e.keyCode);
    if (e.keyCode == 44) {
        if (!e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey && e.key != "ContextMenu") {
            $(e.target).val(e.key);
            MacroPadCreateKeyBoardShortcutLabel2();
            //$(e.target).val('');
            e.stopPropagation();
            return true;
        }
    }
    return false
}

function clearcheckboxandtextboxforKBSortcut2MP() {
    $('#_MacroPadKeyBinding #txtMPKeyboardKey2').val('');
    $('#_MacroPadKeyBinding #ShortcutPopupMacroPad2 input[type="checkbox"]').prop('checked', false);
}

function clearFNSelectforKBSortcut2ForMP() {
    $('#cmb_macropad_Fn_Shortcut2').val('Select Keyboard Function');
    $('#cmb_macropad_Fn_Shortcut2').selectpicker('refresh');
    $('#_MacroPadKeyBinding #txtMPKeyboardKey2').val('');
    MacroPadCreateKeyBoardShortcutLabel2();
    return false;
}

function MacroPadApplyKeyboardKey2(e) {
    MacroPadCreateKeyBoardShortcutLabel2()
}

function MacroPadCaptureKeyboardShortcutCheckBox2(e) {
    clearFNSelectforKBSortcut2ForMP();
    var str = e.nextElementSibling.textContent;
    MacroPadCreateKeyBoardShortcutLabel2();
    if ($(e).is(':checked') == false) {
        $(e).blur();
    }
    return false;
}

function MacroPadCreateKeyBoardShortcutLabel2() {
    var CTRL = '', SHIFT = '', ALT = '', WIN = '';

    if ($("#_MacroPadKeyBinding #ctrl_ks_mp2")[0].checked) CTRL = ' CTRL +';
    if ($("#_MacroPadKeyBinding #shift_ks_mp2")[0].checked) SHIFT = ' SHIFT +';
    if ($("#_MacroPadKeyBinding #alt_ks_mp2")[0].checked) ALT = ' ALT +';
    if ($("#_MacroPadKeyBinding #win_ks_mp2")[0].checked) WIN = ' WIN +';

    var key = $("#_MacroPadKeyBinding #txtMPKeyboardKey2").val().toUpperCase();
    var controlKey = (CTRL + SHIFT + ALT + WIN).trim();

    if (key == '' && controlKey == '') {
        $("#_MacroPadKeyBinding #lblKeyboardShortcut2").text(getMessageByKey("selectkeyboard"));
    } else {
        if (key != '' && controlKey != '') {
            $("#_MacroPadKeyBinding #lblKeyboardShortcut2").text(controlKey.slice(0, -1) + " + " + key);
            $('.macropadKeybinding .key-tabs a.active').find('span.key_title').text(controlKey.slice(0, -1) + " + " + key);
        } else if (controlKey != '') {
            $("#_MacroPadKeyBinding #lblKeyboardShortcut2").text(controlKey.slice(0, -1));
            $('.macroPadKeybinding .key-tabs a.active').find('span.key_title').text(controlKey.slice(0, -1));
        }
        else {
            $("#_MacroPadKeyBinding #lblKeyboardShortcut2").text(key);
            $('.macroPadKeybinding .key-tabs a.active').find('span.key_title').text(key);
        }
    }
    SaveMacroPadKeyBinding();
}

//Multi Action

function checkIsMultiActionIsSelectedMacroPad() {
    if ($('#cmb_macropad_kb_FunctionType').val() == 'Multi Action') {
        return true;
    } else {
        return false;
    }

}

function ChangeMacroPadMultiActionFunctionType(element, isSaveFunctionCall) {
    //debugger;
    $("#dv_macropad_multiaction_delay").hide();
    $("#dv_multiaction_macropad").hide();
    //$("#dv_multiaction_btnadd_macropad").hide();
    $("#dv_macropad_kb_Sub_FunctionType").css('display', 'none');
    $("#dv_macropad_MacroEdit").css('display', 'none');
    $("#dv_macropad_Zoom_tooltip").css('display', 'none');
    $("#spanMacroPadTwitchMessageValidator").hide();
    $("#spanMacroPadTwitchStreamGameValidator").hide();
    $(".twitchMPSubFunctionDuration").hide();
    $(".twitchMPSubFunctionMessage").hide();
    $(".twitchMPSubFunctionStream").hide();
    $(".youtubeMPSubFunctionMessage").hide();

    $(".macropadSpotifySubFunctionDevice").hide();
    $(".macropadSpotifySubFunctionFormat").hide();
    $(".macropadSpotifySubFunctionSongInfo").hide();
    $(".macropadSpotifySubFunctionPlaylist").hide();
    $(".macropadSpotifySubFunctionPlaylist1").hide();
    $(".macropadSpotifyPlayURI").hide();
    $(".macropadSpotifyVolume").hide();
    $(".macropadSpotifySubFunctionCheckbox").hide();
    //$("#dv_everest_multi_action").css('display', 'none');
    var functionType = $(element).val();
    if (functionType == "Select Multi Action Function") {
        functionType = "";
    }
    var KeyId = $("#_MacroPadKeyBinding #KeyId").val();
    KeyId = parseInt(KeyId);

    if (functionType == "OBS") {
        $('#obsMPdivwidth').css('display', 'block');
        ValidateExistingOBSConnection();
    }
    else if (functionType == "Multi Action") {
        $("#dv_multiaction_macropad").show();
    }
    else if (functionType == "Twitch") {
        GetTwitchAccountDetails(true);
    }
    else if (functionType == "Youtube") {
        GetYoutubeAccountDetails(true);
    }
    else if (functionType == "Spotify") {
        GetSpotifyAccountDetails(true);
    }
    else {
        $('#obsMPdivwidth').css('display', 'block');
        $("#dv_mak_kb_FunctionValue_OBS_MacroPad_MacroPad").hide();
        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume_MacroPad").hide();
        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume_MacroPad").hide();
    }
    if (functionType != "Keyboard Shortcuts") {
        $('#_MacroPadKeyBinding #ShortcutPopup input:checkbox').prop('checked', false);
        $('#txtMacroPadKeyboardKey').val('');
        $("#_MacroPadKeyBinding #lblKeyboardShortcut").text(getMessageByKey("selectkeyboard"));
    }

    $.ajax({
        type: "GET",
        url: "MacroPad/GetMacroPadFunctionTypeValues",
        data: { "functionType": functionType },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                if (functionType == null || functionType == '' || functionType == undefined) {
                    $("#dv_macropad_kb_FunctionValue .m_detail_title").text('');
                    $("#dv_macropad_kb_FunctionValue").css('display', 'none');
                    $("#dv_macropad_kb_OpenFolder").css('display', 'none');
                    $("#dv_macropad_kb_RunProgram").css('display', 'none');
                    $("#dv_macropad_kb_KeyBoardShorcut").css('display', 'none');
                    $("#dv_macropad_kb_KeyBoardShorcut2").css('display', 'none');
                    $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                    $("#dv_macropad_kb_Sub_FunctionValue .m_detail_title").text('');
                }
                else {
                    if (functionType == "Delay") {
                        $("#dv_macropad_kb_KeyBoardShorcut").css('display', 'none');
                        $("#dv_macropad_kb_KeyBoardShorcut2").css('display', 'none');
                        $("#dv_macropad_kb_FunctionValue").css('display', 'none');
                        $("#dv_macropad_kb_RunProgram").css('display', 'none');
                        $("#dv_macropad_kb_OpenFolder").css('display', 'none');
                        $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                        $("#dv_macropad_CustomURLEdit").hide();
                        $("#dv_macropad_multiaction_delay").show();
                        $('#txtDelay_macropad').val('');
                        $('#spanMacroPadDelayValidator').hide();
                        if (!isSaveFunctionCall) {
                            var objData = getMultiActionFunctionValueObjMacroPad();
                            if ('FunctionValue' in objData) {
                                $('#txtDelay_macropad').val(objData['FunctionValue']);
                            }
                        }
                    }
                    else {

                        $("#cmb_macropad_kb_FunctionValue").empty();
                        $.each(result, function () {
                            var transFunctionValue = this.functionValue;
                            if (this.functionValueTranslable != null && this.functionValueTranslable != '' && this.functionValueTranslable != undefined)
                                transFunctionValue = this.functionValueTranslable;
                            $("#cmb_macropad_kb_FunctionValue").append('<option data-macroid="' + this.macroId + '" value="' + this.functionValue + '" data-content="' + this.functionImage + ' ' + transFunctionValue + '" data-macropadKeyImage="' + this.displayPadKeyImage + '" data-macropadKeySecondImage="' + this.displayPadKeySecondImage + '">' + this.functionValue + '</option>');
                        });
                        //$("#cmb_mak_kb_FunctionValue").data('header', 'New Macro');
                        $("#cmb_macropad_kb_FunctionValue").selectpicker("refresh");

                        if (functionType == 'Default' || functionType == 'Disable') {
                            $("#dv_macropad_kb_FunctionValue .m_detail_title").text('');
                            $("#dv_macropad_kb_FunctionValue").css('display', 'none');
                            //$("#dv_everest_kb_ONPressRelease").css('display', 'none');
                            $("#dv_macropad_kb_OpenFolder").css('display', 'none');
                            $("#dv_macropad_kb_RunProgram").css('display', 'none');
                            $("#dv_macropad_kb_KeyBoardShorcut").css('display', 'none');
                            $("#dv_macropad_kb_KeyBoardShorcut2").css('display', 'none');
                            $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                            $("#dv_macropad_kb_Sub_FunctionValue .m_detail_title").text('');
                            //$("#dv_everest_multi_action").css('display', 'none');
                        }
                        else {
                            var transValue = getTranlableTextfromKeyBindingDDL($('#cmb_macropad_multi_action option:selected').attr("data-content"));
                            //transValue = transValue.substr(transValue.indexOf(">") + 1).replace('</option>', '').trim()
                            if (transValue != null && transValue != '' && transValue != undefined)
                                $("#dv_macropad_kb_FunctionValue .m_detail_title").text(transValue);
                            else
                                $("#dv_macropad_kb_FunctionValue .m_detail_title").text(functionType);


                            //$("#dv_everest_kb_FunctionValue .m_detail_title").text(getMessageByKey(functionType));
                            if (functionType == 'Run Program') {
                                $("#dv_macropad_kb_RunProgram").css('display', 'block');
                                $("#dv_macropad_kb_OpenFolder").css('display', 'none');
                                $("#dv_macropad_kb_KeyBoardShorcut").css('display', 'none');
                                $("#dv_macropad_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#dv_macropad_kb_FunctionValue").css('display', 'none');
                                $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                                if (isSaveFunctionCall) {
                                    $("#_MacroPadKeyBinding #spanmacropadFunctionValueExe").text("");
                                    $("#_MacroPadKeyBinding #hdnmacropadFunctionValue").val("");
                                    //Fix the issue related to switching from the binded options
                                    $("#_MacroPadKeyBinding #macropadFunctionValueExe").val("");
                                }
                            }
                            else if (functionType.toLowerCase() == "run browser") {
                                $("#dv_macropad_kb_RunProgram").css('display', 'none');
                                $("#dv_macropad_kb_OpenFolder").css('display', 'none');
                                $("#dv_macropad_kb_KeyBoardShorcut").css('display', 'none');
                                $("#dv_macropad_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#dv_macropad_kb_FunctionValue").css('display', 'none');
                                $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                                $("#dv_macropad_CustomURLEdit").show();
                                $("#spanMacroPadRunBrowserValidator").hide();
                                $("#spanMacroPadRunBrowserURLValidator").hide();
                                $("#dv_macropad_kb_OpenFolder").hide();
                                if (!isSaveFunctionCall) {
                                    var objData = getMultiActionFunctionValueObjMacroPad();
                                    if ('FunctionValue' in objData) {
                                        $('#txtMacroPadRunBrowser').val(objData['FunctionValue']);
                                    }
                                }
                            }
                            else if (functionType == 'Open Folder') {
                                $("#dv_macropad_kb_RunProgram").css('display', 'none');
                                $("#dv_macropad_kb_OpenFolder").css('display', 'block');
                                $("#dv_macropad_kb_KeyBoardShorcut").css('display', 'none');
                                $("#dv_macropad_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#dv_macropad_kb_FunctionValue").css('display', 'none');
                                $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                                if (isSaveFunctionCall) {
                                    $("#spanmacropadFunctionValueOpenFolder").text("");
                                    $("#hdnmacropadFunctionValueOpenFolder").val("");
                                    //Fix the issue related to switching from the binded options
                                    $("#macropadFunctionValueOpenFolder").val("");
                                }
                                else {
                                    var objData = getMultiActionFunctionValueObjEverest();
                                    if ('FunctionValue' in objData) {
                                        var filename = objData['FunctionValue'].replace(/^.*[\\/]/, '');
                                        $("#hdnmacropadFunctionValueOpenFolder").val(objData['FunctionValue']);
                                        $('#macropadFunctionValueOpenFolder').val(objData['FunctionValue']);
                                        $('#spanmacropadFunctionValueOpenFolder').text(filename);
                                    }
                                }
                            }
                            else if (functionType == 'Keyboard Shortcuts') {
                                $("#dv_macropad_kb_KeyBoardShorcut").css('display', 'block');
                                $("#dv_macropad_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#spMPHotkeyTittle").css('display', 'none');
                                $("#spMPKSTittle").css('display', 'block');
                                $("#dv_macropad_kb_FunctionValue").css('display', 'none');
                                $("#dv_macropad_kb_RunProgram").css('display', 'none');
                                $("#dv_macropad_kb_OpenFolder").css('display', 'none');
                                $("#dv_macropad_kb_OpenFolder").css('display', 'none');
                                $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                                if (isSaveFunctionCall)
                                    $("#_MacroPadKeyBinding #lblKeyboardShortcut").text(getMessageByKey("selectkeyboard"));

                                if (!isSaveFunctionCall) {
                                    var objData = getMultiActionFunctionValueObjMacroPad();
                                    if ('FunctionValue' in objData) {
                                        var kbvalue = objData['FunctionValue'];
                                        $('#_MacroPadKeyBinding #lblKeyboardShortcut').text(kbvalue);
                                        if (kbvalue.includes('CTRL')) {
                                            $('#ctrl_ks').prop('checked', true);
                                        }
                                        else {
                                            $('#ctrl_ks').prop('checked', false);
                                        }
                                        if (kbvalue.includes('SHIFT')) {
                                            $('#shift_ks').prop('checked', true);
                                        }
                                        else {
                                            $('#shift_ks').prop('checked', false);
                                        }
                                        if (kbvalue.includes('ALT')) {
                                            $('#alt_ks').prop('checked', true);
                                        }
                                        else {
                                            $('#alt_ks').prop('checked', false);
                                        }
                                        if (kbvalue.includes('WIN')) {
                                            $('#win_ks').prop('checked', true);
                                        }
                                        else {
                                            $('#win_ks').prop('checked', false);
                                        }
                                        var pieces = kbvalue.split(/[\s+]+/);
                                        var last = pieces[pieces.length - 1];
                                        if (last == 'CTRL' || last == 'SHIFT' || last == 'ALT' || last == 'WIN') {
                                            $("#txtMacroPadKeyboardKey").val('');
                                        }
                                        else {
                                            $("#txtMacroPadKeyboardKey").val(last);
                                        }
                                    }
                                }
                            }
                            else {
                                $("#dv_macropad_kb_FunctionValue").css('display', 'block');
                                $("#dv_macropad_kb_RunProgram").css('display', 'none');
                                $("#dv_macropad_kb_OpenFolder").css('display', 'none');
                                $("#dv_macropad_kb_KeyBoardShorcut").css('display', 'none');
                                $("#dv_macropad_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');

                                if (!isSaveFunctionCall) {
                                    var objData = getMultiActionFunctionValueObjMacroPad();
                                    if ('FunctionType' in objData) {
                                        if (objData['FunctionType'] == "Spotify" || objData['FunctionType'] == "Youtube" || objData['FunctionType'] == "Twitch" || objData['FunctionType'] == "Adobe" || objData['FunctionType'] == "DaVinci" || objData['FunctionType'] == "OBS" || objData['FunctionType'] == "PC Info" || objData['FunctionType'] == "Clock") {
                                            if ('SubFunctionType' in objData) {
                                                $('select[id=cmb_macropad_kb_FunctionValue]').val(objData['SubFunctionType']);
                                                $('#cmb_macropad_kb_FunctionValue').selectpicker('refresh');
                                            }
                                            if (objData['FunctionType'] == "OBS" && objData['FunctionValue'] == "Set Current Scene") {
                                                if ('FunctionValue' in objData) {
                                                    $('select[id=cmb_macropad_kb_Sub_FunctionValue]').val(objData['FunctionValue']);
                                                    $('#cmb_macropad_kb_Sub_FunctionValue').selectpicker('refresh');
                                                }
                                            }
                                        } else {
                                            if ('SubFunctionType' in objData) {
                                                $('select[id=cmb_macropad_kb_FunctionValue]').val(objData['SubFunctionType']);
                                                $('#cmb_macropad_kb_FunctionValue').selectpicker('refresh');
                                            }
                                        }
                                        $('#cmb_macropad_kb_FunctionValue').selectpicker('refresh');
                                        if (objData['FunctionType'] == "Run Macro") {
                                            $("#dv_macropad_MacroEdit").css('display', 'block');
                                            var macroid = $('#cmb_macropad_kb_FunctionValue option:selected').attr("data-macroid");
                                            $("#dv_macropad_MacroEdit").attr('macroid', macroid);
                                        }
                                        if (functionType == "Zoom") {
                                            if (objData['SubFunctionType'] == "Alt + S" || objData['SubFunctionType'] == "Alt + Shift + S" || objData['SubFunctionType'] == "Alt + T") {
                                                $("#dv_macropad_Zoom_tooltip").css('display', 'block');
                                                $("#spTooltipZoomMeeting_Control_macropad").css('display', 'block');
                                                $("#spTooltipZoomMeeting_Host_macropad").css('display', 'none');
                                            } else if (objData['SubFunctionType'] == "Alt + M") {
                                                $("#dv_macropad_Zoom_tooltip").css('display', 'block');
                                                $("#spTooltipZoomMeeting_Control_macropad").css('display', 'none');
                                                $("#spTooltipZoomMeeting_Host_mcropad").css('display', 'block');
                                            } else {
                                                $("#dv_macropad_Zoom_tooltip").css('display', 'none');
                                            }
                                        } else {
                                            $("#dv_macropad_Zoom_tooltip").css('display', 'none');
                                        }
                                    }
                                }
                                $('#cmb_macropad_kb_FunctionValue').selectpicker('refresh');
                                var objData = getMultiActionFunctionValueObjMacroPad();
                                if ('FunctionType' in objData) {
                                    if ($('#_MacroPadKeyBinding #FunctionType').val() == "Twitch") {
                                        loadMPTwitchSectionBaseOnTwitchFunction(true);
                                    }
                                    if ($('#_MacroPadKeyBinding #FunctionType').val() == "Youtube") {
                                        loadYoutubeSectionBaseOnYoutubeFunctionForMP(true);
                                    }
                                    if ($('#_MacroPadKeyBinding #FunctionType').val() == "Spotify") {
                                        loadSpotifySectionBaseOnSpotifyFunctionMP(true);
                                    }
                                }
                            }
                            var functionValue = $('#_MacroPadKeyBinding #cmb_macropad_kb_FunctionValue').val();
                            if ((functionType == "Adobe" || functionType == "DaVinci" || functionType == "OBS") && (functionValue.toLowerCase() != "select adobe tool" && functionValue.toLowerCase() != "select davinci tool" && functionValue.toLowerCase() != "select obs function")) {
                                GetMacroPadMultiActionSubFunctionTypeValueBiding(functionValue);
                            }
                            //$("#dv_everest_kb_ONPressRelease").css('display', 'block');
                        }
                        if (isSaveFunctionCall) {
                            SaveMacroPadMultiActionKeyBinding();
                        }

                        var functionValue = $('#_MacroPadKeyBinding #cmb_macropad_kb_FunctionValue').val();
                        //if (functionType.toLowerCase() == "mouse" && functionValue != null && functionValue.toLowerCase() == "dpi sniper") {
                        //    $("#dv_mak_kb_FunctionValue_DPI_Snipper").show();
                        //}
                        //else {
                        //    $("#dv_mak_kb_FunctionValue_DPI_Snipper").hide();

                        //}
                        if (functionType.toLowerCase() == "run browser") {
                            $("#dv_macropad_CustomURLEdit").show();
                            $("#spanMacroPadRunBrowserValidator").hide();
                            $("#spanMacroPadRunBrowserURLValidator").hide();
                        }
                        else {
                            $("#dv_macropad_CustomURLEdit").hide();
                            $("#spanMacroPadRunBrowserValidator").hide();
                            $("#spanMacroPadRunBrowserURLValidator").hide();
                        }
                        if (functionType == 'Profile') {
                            loadProfileImageList(functionType);
                        }
                    }
                }
            }
        },
        error: function (xhr, status, error) {
        }
    });
}

function SaveMacroPadMultiActionKeyBinding(btnclick) {
    if (btnclick) {
        $("#hfMultiAcctionSelectedIdMacroPad").val('');
    }
    var id1 = $("#hfMultiAcctionSelectedIdMacroPad").val();
    id1 = parseInt(id1);
    if ($('#dv_macropad_multi_action').is(':visible')) {
        if (id1 > 0 && !isNaN(id1)) {
            $("#dv_multiaction_btnadd_macropad").hide();
        }
        else {
            $("#dv_multiaction_btnadd_macropad").show();
        }
    }
    $("#multiactionsortableMacroPad li").removeClass('multiactionActiveLi');

    if (btnclick || (id1 > 0 && !isNaN(id1))) {
        var isDefaultimage = $("#_MacroPadKeyBinding #IsDefaultTouchKeyImage").val();
        //var isSecondDefaultimage = $("#frmEverest_KeyBinding #IsSecondDefaultTouchKeyImage").val();
        var frm = $("#_MacroPadKeyBinding");
        var data = new FormData(frm[0]);
        var multiActionFunctionType = $('#cmb_macropad_kb_FunctionType').val();
        var functionType = $('#cmb_macropad_multi_action').val();
        var subFunctionType = '';
        var subFunctionValue = '';
        var functionValue = '';
        var functionEnterValue = '';
        var keyAlternateName = '';
        var ShortCutKeycode = $("#_MacroPadKeyBinding #shortcutkeycode").val();
        var transValue = getTranlableTextfromKeyBindingDDL($('#cmb_macropad_kb_FunctionValue option:selected').attr("data-content"));
        var IsKeyAssigned = true;
        if (functionType == 'Select Multi Action Function') {
            IsKeyAssigned = false;
            functionType = '';
            functionValue = '';
            functionEnterValue = '';
            transValue = '';
            subFunctionType = '';
        }
        else if (functionType == "Delay") {
            transValue = '';
            if ($("#txtDelay_macropad").val().trim()) {
                functionValue = $("#txtDelay_macropad").val();
                subFunctionType = functionType;
            }
        }
        else if (functionType == 'Run Program') {
            transValue = '';
            functionValue = $("#macropadFunctionValueExe").val();

            if ($("#macropadFunctionValueExe").length > 0) {
                var full_filePath = $("#macropadFunctionValueExe").val();    //will work in Electron only
                if (typeof (full_filePath) !== "undefined") {
                    functionValue = full_filePath;
                }
            }

            // functionValue = $('#frmEverest_KeyBinding #spanEverestFunctionValueExe').text();
        }
        else if (functionType == 'Run browser') {
            transValue = '';
            var customURL = $("#txtMacroPadRunBrowser").val();
            if (!customURL) {
                $("#spanMacroPadRunBrowserValidator").show();
                $("#spanMacroPadRunBrowserURLValidator").hide();
                return;
            }
            else if (!validURL(customURL)) {
                $("#spanMacroPadRunBrowserURLValidator").show();
                $("#spanMacroPadRunBrowserValidator").hide();
                return;
            }
            if ($("#_MacroPadKeyBinding #FunctionValue").val() || customURL) {
                functionValue = customURL;
            }
        }
        else if (functionType.toLowerCase() == "adobe" || functionType.toLowerCase() == "davinci" || functionType.toLowerCase() == "obs") {
            transValue = '';
            var selected = $("#cmb_macropad_kb_Sub_FunctionValue").find('option:selected');
            keyAlternateName = selected.data('foo');
            subFunctionType = $("#cmb_macropad_kb_FunctionValue").val();
            subFunctionValue = $("#cmb_macropad_kb_Sub_FunctionType").val();
            functionValue = $("#cmb_macropad_kb_Sub_FunctionValue").val();
            if ((subFunctionType == 'Select Adobe Tool' || subFunctionType == 'Select DaVinci Tool' || subFunctionType == 'Select OBS Function') || (functionValue == 'Select Keyboard Shortcuts' || functionValue == 'Select OBS Function')) {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            }
            else if (functionType.toLowerCase() == "obs" && subFunctionType == 'Source' && (subFunctionValue == 'Select OBS Function' || functionValue == 'Select OBS Function')) {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            }
            else if (functionType.toLowerCase() == "obs" && subFunctionType == 'Source' && subFunctionValue != 'Select OBS Function' && functionValue != 'Select OBS Function') {
                functionValue = $("#cmb_macropad_kb_Sub_FunctionValue").val();
            }
        }
        else if (functionType == 'Open Folder') {
            transValue = '';
            functionValue = $("#macropadFunctionValueOpenFolder").val();

            if ($("#macropadFunctionValueOpenFolder").length > 0) {
                var full_filePath = $("#macropadFunctionValueOpenFolder").val();    //will work in Electron only
                if (typeof (full_filePath) !== "undefined") {
                    functionValue = full_filePath;
                }
            }
        }
        else if (functionType == 'Zoom') {
            transValue = '';
            //subFunctionType = $("#cmb_displaypad_kb_FunctionValue").val();
            subFunctionType = $("#cmb_macropad_kb_FunctionValue").val();
            if (subFunctionType == 'Select Zoom Function') {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            } else {
                transValue = getTranlableTextfromKeyBindingDDL($('#cmb_macropad_kb_FunctionValue option:selected').attr("data-content"));
                keyAlternateName = transValue
                functionValue = subFunctionType;
            }
        }
        else if (functionType == 'Twitch') {
            transValue = '';
            //subFunctionType = $("#cmb_displaypad_kb_FunctionValue").val();
            subFunctionType = $("#cmb_macropad_kb_FunctionValue").val();
            if (subFunctionType == 'Select Twitch Function') {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            }
            else if (subFunctionType == "Chat Message") {
                functionValue = $('#txtMacroPadTwitchMessage').val();
                //data.set('FunctionEnteredValue', $('#txtEverestTwitchMessage').val());
            }
            else if (subFunctionType == "Play Ad" || subFunctionType == "Slow Chat" || subFunctionType == "Followers Chat") {
                functionValue = $('#cmb_macropad_kb_TwitchDuration').val();
                //data.set('FunctionEnteredValue', $('#cmb_everest_kb_TwitchDuration').val());

            }
            else if (subFunctionType == "Stream Title / Game") {
                functionValue = $("#txtMacropadTwitchStreamTitle").val();
                //data.set('FunctionEnteredValue', $('#txtEverestTwitchStreamGame').val());
            }
            else if (subFunctionType == "Viewers" || subFunctionType == "Sub Chat" || subFunctionType == "Emote Chat" || subFunctionType == "Open Last Clip"
                || subFunctionType == "Create Stream Marker" || subFunctionType == "Clear Chat" || subFunctionType == "Create Clip") {
                functionValue = subFunctionType;
            }
        }
        else if (functionType == 'Youtube') {
            transValue = '';
            subFunctionType = $("#cmb_macropad_kb_FunctionValue").val();
            if (subFunctionType == 'Select Youtube Function') {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            }
            else if (subFunctionType == "Chat Message") {
                functionValue = $('#txtMacroPadYoutubeMessage').val();
            }
            else if (subFunctionType == "Viewers") {
                functionValue = subFunctionType;
            }
        }
        else if (functionType == 'Spotify') {
            transValue = '';
            subFunctionType = $("#cmb_macropad_kb_FunctionValue").val();
            if (subFunctionType == 'Select Spotify Function') {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            }
            else if (subFunctionType == "Previous track" || subFunctionType == "Next Track" || subFunctionType == "Liked Song Toggle"
                || subFunctionType == "Repeat Mode" || subFunctionType == "Shuffle Mode" || subFunctionType == "Volume Mute/Unmute" || subFunctionType == "Song Info") {
                functionValue = subFunctionType;
            }
            else if (subFunctionType == "Play/Pause" || subFunctionType == "Change Playback Device" || subFunctionType == "Play URI" || subFunctionType == "Playlist Start") {
                functionValue = $('#cmb_macropad_kb_SpotifyDevice').val();
                if (functionValue == "Select Spotify Device") {
                    functionType = 'Default';
                    subFunctionType = '';
                    functionValue = '';
                    keyAlternateName = '';
                    IsKeyAssigned = false;
                }
                if (subFunctionType == "Play URI") {
                    var Value = $('#txtMacroPadSpotifyPlayURI').val();
                    if (!Value.trim()) {
                        functionType = 'Default';
                        subFunctionType = '';
                        functionValue = '';
                        keyAlternateName = '';
                        IsKeyAssigned = false;
                    }
                }
                if (subFunctionType == "Playlist Start") {
                    var value = $('#cmb_macropad_kb_Spotify_Playlist1').val();
                    if (value.trim() == "" || value.trim() == "Select Spotify Playlist") {
                        functionType = 'Default';
                        subFunctionType = '';
                        functionValue = '';
                        keyAlternateName = '';
                        IsKeyAssigned = false;
                    }
                }
            }
            else if (subFunctionType == "Remove Song From Playlist" || subFunctionType == "Save Song To Playlist") {
                functionValue = subFunctionType;
                var Value = $('#cmb_macropad_kb_Spotify_Playlist').val();
                if (Value.trim() == "" || Value.trim() == "Select Spotify Playlist") {
                    functionType = 'Default';
                    subFunctionType = '';
                    functionValue = '';
                    keyAlternateName = '';
                    IsKeyAssigned = false;
                }
            }
            else if (subFunctionType == "Volume up" || subFunctionType == "Volume down" || subFunctionType == "Volume Set") {
                functionValue = subFunctionType;
                var Value = $('#txtMacroPadSpotifyVolume').val();
                if (!Value.trim()) {
                    functionType = 'Default';
                    subFunctionType = '';
                    functionValue = '';
                    keyAlternateName = '';
                    IsKeyAssigned = false;
                }
            }
        }
        else {
            if (functionType == 'Keyboard Shortcuts') {
                transValue = '';
                functionValue = $("#_MacroPadKeyBinding #lblKeyboardShortcut").text();
                if (functionValue == getMessageByKey('selectkeyboard'))
                    functionValue = '';
            }
            else if (functionType == 'Hotkey Switch') {
                transValue = functionType;
                keyAlternateName = functionType;
                functionValue = $("#_MacroPadKeyBinding #lblKeyboardShortcut").text();
                if (functionValue == getMessageByKey('selectkeyboard'))
                    functionValue = '';

                functionEnterValue = $("#_MacroPadKeyBinding #lblKeyboardShortcut2").text();
                if (functionEnterValue == getMessageByKey('selectkeyboard'))
                    functionEnterValue = '';
            }
            else if (functionType == 'Disable') {
                functionValue = 'Disable';
                transValue = getTranlableTextfromKeyBindingDDL($('#cmb_macropad_kb_FunctionType option:selected').attr("data-content"));
            }
            else {
                functionValue = $('#_MacroPadKeyBinding #cmb_macropad_kb_FunctionValue').val();
            }
            $("#hdnmacropadFunctionValue").val('')
            $("#macropadFunctionValueExe").val('');

            $("#hdnmacropadFunctionValueOpenFolder").val('')
            $("#macropadFunctionValueOpenFolder").val('');
        }



        if (functionValue == null) {
            functionValue = '';
            transValue = '';
        }
        if (functionType == 'Default'
            || (functionType == 'Media' && functionValue == 'Select Media Function')
            || (functionType == 'OS Commands' && functionValue == 'Select OS Commands')
            || (functionType == 'Mouse' && functionValue == 'Select Mouse Function')
            || (functionType == 'Run Macro' && functionValue == 'Select Macro')
            || (functionType == 'Keyboard Shortcuts' && functionValue == '')
            || (functionType == 'Hotkey Switch' && (functionValue == '' || functionEnterValue == ''))
            || (functionType == 'Run Program' && functionValue == '')
            || (functionType == 'Run browser' && functionValue == '')
            || (functionType == 'Open Folder' && functionValue == '')
            || (functionType == 'OBS' && functionValue == 'Select OBS Function')
            || (functionType == 'Profile' && functionValue == 'Select Profile')
            || (functionType == 'Delay' && functionValue == '')
            || (functionType == "DaVinci" && functionValue == 'Select Keyboard Shortcuts')
        ) {
            IsKeyAssigned = false;
            functionType = '';
            functionValue = '';
            functionEnterValue = '';
            transValue = '';
            subFunctionType = '';
        } else if (functionType == 'Run Program' || functionType == 'Run browser' || functionType == 'Open Folder' ||
            functionType == 'Create Folder' || functionType == 'Hotkey Switch' || functionType == 'Keyboard Shortcuts' || functionType == 'OS Commands' ||
            functionType == 'Media' || functionType == 'Run Macro' || functionType == 'Mouse' || functionType == 'Profile') {
            if (functionType == 'OS Commands' || functionType == 'Media' || functionType == 'Run Macro' || functionType == 'Mouse' || functionType == 'Profile') {
                subFunctionType = $("#cmb_macropad_kb_FunctionValue").val();;
            }
            //else if (functionType == 'Hotkey Switch') {
            //    subFunctionType = functionType;
            //}
            else {
                subFunctionType = functionValue;
            }
        }
        var objdata;
        //if (functionType == 'Run browser') {
        //    //data.set('CustomURL', $("#txtDisplaypadRunBrowser").val());
        //    objdata = $("#txtDisplaypadRunBrowser").val();
        //}
        //if (functionType.toLowerCase() == "mouse" && functionValue.toLowerCase() == "dpi sniper") {
        //    //data.set('FunctionEnteredValue', $('#txtDPISnipper_dp').val());
        //    objdata = $('#txtDPISnipper').val();
        //}
        if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() == "set transition duration") {
            //data.set('FunctionEnteredValue', $('#txtOBSTransition_dp').val());
            objdata = $('#txtOBSTransition_mp').val();
        } else if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() == "set desktop volume") {
            //data.set('FunctionEnteredValue', pos_to_neg($('#txtOBSSetDesktopVolume_dp').val()));
            objdata = pos_to_neg($('#txtOBSSetDesktopVolume_mp').val());
        } else if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() == "set mic volume") {
            //data.set('FunctionEnteredValue', pos_to_neg($('#txtOBSSetMicVolume_dp').val()));
            objdata = pos_to_neg($('#txtOBSSetMicVolume_mp').val());
        } else if (functionType.toLowerCase() == "obs" && (functionValue.toLowerCase() == "set current transitionname" || functionValue.toLowerCase() == "set current scene" || functionValue.toLowerCase() == "set current profile" || functionValue.toLowerCase() == "set current source")) {
            if (functionValue.toLowerCase() == "set current source") {
                //data.set('FunctionEnteredValue', $('#cmb_displaypad_kb_Sub_FunctionType option:selected').attr("data-foo") + "," + $("#cmb_displaypad_kb_Sub_FunctionValue option:selected").attr("data-foo"));
                objdata = $('#cmb_macropad_kb_Sub_FunctionType option:selected').attr("data-foo") + "," + $("#cmb_macropad_kb_Sub_FunctionValue option:selected").attr("data-foo");
            } else {
                objdata = $('#cmb_macropad_kb_Sub_FunctionValue option:selected').attr("data-foo");
            }
        } else if (functionType.toLowerCase() == "twitch" && subFunctionType == "Stream Title / Game") {
            //data.set('FunctionEnteredValue', $('#txtDisplaypadTwitchStreamGame').val());
            objdata = $('#txtMacroPadTwitchStreamGame').val();
        } else if (functionType.toLowerCase() == "spotify") {
            if (subFunctionType == "Play/Pause") {
                objdata = {
                    'Format': "",
                    'SongName': false,
                    'CoverImage': false
                    //'CoverImage': $('#dp_cover_image').prop('checked')
                }
                //data.set('FunctionEnteredValue', JSON.stringify(objdata));
            } else if (subFunctionType == "Play URI") {
                var playURI = $("#txtMacroPadSpotifyPlayURI").val();
                var playOptions = $('#cmb_macropad_kb_Spotify_PlayOption').val();
                objdata = {
                    'PlayURI': playURI,
                    'PlayOptions': playOptions
                }
                //data.set('FunctionEnteredValue', JSON.stringify(objdata));
            } else if (subFunctionType == "Playlist Start" || subFunctionType == "Remove Song From Playlist" || subFunctionType == "Save Song To Playlist") {
                if (subFunctionType == "Playlist Start") {
                    objdata = {
                        'Playlist': $("#cmb_macropad_kb_Spotify_Playlist1").val(),
                        'PlaylistImage': false
                        //'PlaylistImage': $('#dp_playlist_image').prop('checked')
                    }
                    //data.set('FunctionEnteredValue', JSON.stringify(objdata));
                } else {
                    objdata = {
                        'Playlist': $("#cmb_macropad_kb_Spotify_Playlist").val(),
                        'PlaylistImage': false
                        //'PlaylistImage': $('#dp_playlist_image').prop('checked')
                    }
                    //data.set('FunctionEnteredValue', JSON.stringify(objdata));
                }
            } else if (subFunctionType == "Volume up" || subFunctionType == "Volume down" || subFunctionType == "Volume Set") {
                functionValue = subFunctionType;
                objdata = {
                    'Volume': $("#txtMacroPadSpotifyVolume").val(),
                    'VolumeLevel': false
                    // 'VolumeLevel': $('#dp_volume_level').prop('checked')
                }
                //data.set('FunctionEnteredValue', JSON.stringify(objdata));
            } else if (subFunctionType == "Song Info") {
                objdata = {
                    'Format': $("#cmb_macropad_kb_Spotify_Format").val(),
                    'SaveTo': $("#cmb_macropad_kb_Spotify_SaveTo").val()
                }
                //data.set('FunctionEnteredValue', JSON.stringify(objdata));
            }
        }
        //else if (functionType.toLowerCase() == "hotkey switch") {
        //    // data.set('FunctionEnteredValue', functionEnterValue);
        //} else {
        //    // data.set('FunctionEnteredValue', '');
        //}
        data.set('KeyId', $('#_MacroPadKeyBinding #KeyId').val());
        data.set('IsKeyAssigned', true);
        data.set('KeyName', $('#_MacroPadKeyBinding #KeyName').val());
        data.set('KeyNameFull', $('#_MacroPadKeyBinding #KeyNameFull').val());
        data.set('OnPressRelease', $('#_MacroPadKeyBinding #OnPressRelease').val());
        //data.set('IsSyncAcrossProfiles', $('#SyncAcrossProfile_MacroPadKeyBinding')[0].checked);
        data.set('OptionalText', $("#_MacroPadKeyBinding #hdnOptionalText").val());
        data.set('KeyCode', ShortCutKeycode);

        if (functionValue) {
            var list = [];
            if ($('#_MacroPadKeyBinding #FunctionValue').val()) {
                if (isJsonStringEverest($('#_MacroPadKeyBinding #FunctionValue').val())) {
                    list = JSON.parse($('#_MacroPadKeyBinding #FunctionValue').val());
                }
            }

            var isNewRecord = false;
            if (id1 > 0 && !isNaN(id1)) {
                id1 = id1;
                isNewRecord = false;
            }
            else {
                if (list.length > 0) {
                    var lastid = list.reduce((max, item) => item.Id > max ? item.Id : max, list[0].Id);
                    id1 = parseInt(lastid + 1);
                }
                else {
                    id1 = 1;
                }
                isNewRecord = true;
            }
            var keyPressDelay = 100;
            var actionDelay = 100;
            if (!isNewRecord) {
                if ($("#txtKeyPressDelayMacroPad").val()) {
                    keyPressDelay = $("#txtKeyPressDelayMacroPad").val();
                    keyPressDelay = parseInt(keyPressDelay);
                }
            }
            if (!isNewRecord) {
                if ($("#txtActionDelayMacroPad").val()) {
                    actionDelay = $("#txtActionDelayMacroPad").val();
                    actionDelay = parseInt(actionDelay);
                }
            }
            var obj_multi_action_data = {
                'Id': id1,
                'FunctionType': functionType,
                'SubFunctionType': subFunctionType,
                'FunctionValue': functionValue,
                'KeyAlternateName': keyAlternateName,
                'KeyPressDelay': keyPressDelay,
                'ActionDelay': actionDelay,
                'FunctionEnteredValue': ((typeof variable === 'object' && variable !== null) ? JSON.stringify(objdata) : objdata)
            }
            data.set('FunctionType', multiActionFunctionType);
            data.set('SubFunctionType', multiActionFunctionType);
            //data.set('FunctionValue', functionValue);
            data.set('KeyAlternateName', keyAlternateName);

            //var list = [];
            if (!isNewRecord) {
                const index = list.findIndex(item => item.Id === id1);
                if (index !== -1) {
                    list.forEach((item, index) => {
                        if (item.Id === id1) {
                            list[index] = obj_multi_action_data;
                        }
                    });
                }
            }
            else {
                list.push(obj_multi_action_data);
            }
            //if (checkIsMultiActionSwitchIsFirst()) {
            data.set('FunctionValue', JSON.stringify(list));
            // } else {
            // data.set('FunctionEnteredValue', JSON.stringify(obj_multi_action_data));
            //}
        }
        else {
            multiActionFunctionType = "Default";
            functionType = "";
            subFunctionType = "";
            //data.set('IsKeyAssigned', false);
            //data.set('FunctionType', multiActionFunctionType);
            //data.set('SubFunctionType', "");
            //data.set('KeyAlternateName', "");
            //if (checkIsMultiActionSwitchIsFirst()) {
            //    data.set('FunctionValue', JSON.stringify(obj_multi_action_data));
            //} else {
            //    data.set('FunctionEnteredValue', JSON.stringify(obj_multi_action_data));
            //}
        }
        //var KeyId = $('#_MacroPadKeyBinding #KeyId').val();
        //KeyId = parseInt(KeyId);
        //if (KeyId == 257 || KeyId == 258 || KeyId == 259 || KeyId == 260) {
        //    if (multiActionFunctionType.toLowerCase() == "multi action") {
        //        if (functionType != $('#_MacroPadKeyBinding #FunctionType').val()) {
        //            data.set('ImageFilePath', '/images/default-profile/Multi_Action black-01.png');
        //        } else {
        //            if (!$('#ImageFilePath').val()) {
        //                data.set('ImageFilePath', '/images/default-profile/Multi_Action black-01.png');
        //            }
        //        }
        //    }
        //}
        //else {
        //    data.set('ImageFilePath', "");
        //    data.set('base64Image', "");
        //}
        data.set('ImageFilePath', "");
        data.set('base64Image', "");
        if (functionValue) {
            var list1 = [];
            if ($('#_MacroPadKeyBinding #FunctionValue').val()) {
                if (isJsonStringEverest($('#_MacroPadKeyBinding #FunctionValue').val())) {
                    list1 = JSON.parse($('#_MacroPadKeyBinding #FunctionValue').val());
                }
            }
            if (list1.length <= 50) {
                var url = 'MacroPad/SaveMacroPadKeyBinding';
                CallMethodPostAsync(url, data,
                    function (result, status, xhr) {
                        if (result.isBetaProgram == true) {
                            OpenFeedbackFormModal(true);
                            BindFeedbackFormModal(result.data)
                        } else {
                            functionValue = result.data.functionValue;
                            $('#_MacroPadKeyBinding #ImageFilePath').val(result.data.imageFilePath);
                            $('#_MacroPadKeyBinding #FunctionValue').val(functionValue);
                            $('#_MacroPadKeyBinding #FunctionType').val(result.data.functionType);
                            $('#_MacroPadKeyBinding #SubFunctionType').val(result.data.subFunctionType);
                            $('#_MacroPadKeyBinding #FunctionEnteredValue').val(result.data.functionEnteredValue);
                            var spanFuntype = $('.macroPadKeybinding .key-tabs a.active').find('span.key_title');
                            var textFuntype = $('#editabletext-' + result.data.id);
                            //if (result.data.functionType == "Zoom") {
                            //  functionValue  = result.data.subFunctionType;
                            //}
                            if (result.data.functionType.toLowerCase() == "adobe" || result.data.functionType.toLowerCase() == "davinci" || result.data.functionType.toLowerCase() == "obs") {
                                transValue = result.data.keyAlternateName;
                            }
                            else if (result.data.functionType.toLowerCase() == "twitch" || result.data.functionType.toLowerCase() == "youtube"
                                || result.data.functionType.toLowerCase() == "spotify") {
                                transValue = result.data.subFunctionType;
                            }
                            if (transValue != null && transValue != '' && transValue != undefined) {
                                if (functionType == 'Default')
                                    transValue = '';
                                $(spanFuntype).text(transValue);
                                $(spanFuntype).attr('data-oldvalue', functionValue);
                                $(textFuntype).val(transValue);
                            }
                            else {
                                if (functionType == 'Default')
                                    transValue = '';
                                $(spanFuntype).text(transValue);
                                $(spanFuntype).attr('data-oldvalue', functionValue);
                                $(textFuntype).val(transValue);
                            }
                            //if (functionType == 'Run Program' || functionType == 'Open Folder') {
                            //    $(spanFuntype).attr('data-oldvalue', functionValue);
                            //    $(spanFuntype).text(functionValue.split('\\').pop());
                            //    $(textFuntype).val(functionValue.split('\\').pop());
                            //}
                            var $ActiveTab = $(".macroPadtKeybinding .key-tabs a.active");
                            $ActiveTab.attr('data-function', functionType);
                            $ActiveTab.attr('data-keyassigned', IsKeyAssigned);

                            var $keySpan;
                            var KeyId = result.data.keyId;
                            if (KeyId == 177 || KeyId == 176 || KeyId == 179 || KeyId == 173 || KeyId == 262 || KeyId == 263) {
                                $keySpan = $(".macroPadKeybinding .unique_keyboard a[data-id='" + KeyId + "']");
                            }
                            else {
                                $keySpan = $(".macroPadKeybinding .unique_keyboard span[data-id='" + KeyId + "']");
                            }

                            if (result.data.isKeyAssigned == true || result.data.isKeyAssigned == 'true') {
                                if ($ActiveTab.attr('data-function') == 'Default') {
                                    $keySpan.attr('data-keycolor', '');
                                } else if ($ActiveTab.attr('data-function') == 'Disable') {
                                    $keySpan.attr('data-keycolor', 'red');
                                } else {
                                    $keySpan.attr('data-keycolor', 'blue');
                                }
                            }
                            else {
                                $keySpan.attr('data-keyselectioncolor', 'selected');
                                $keySpan.attr('data-keycolor', '');
                            }

                            //Set delete button visibility for keybinding
                            if (functionValue != '') {
                                $(".macroPadKeybinding #btnDeleteMacroPadKeyBinding").css('display', 'block');
                            }

                            ////Set delete button visibility for image
                            //if (result.data.isDefaultTouchKeyImage) {
                            //    $("#_MacroPadKeyBinding #btnDeleteImage").css('display', 'none');
                            //}
                            //else {
                            //    $("#_MacroPadKeyBinding #btnDeleteImage").css('display', '');
                            //}


                            ////reset the ui if binding changes
                            //if (result.data.isTouchKey == true && (functionType != 'Run Program' || functionType.toLowerCase() != 'run browser')) {
                            //    if (result.data.isDefaultTouchKeyImage) {
                            //        UpdateUIOnDeleteIamge(KeyId, result.data.isDefaultTouchKeyImage);
                            //    }
                            //}

                            ////upload image if it is a touch key and bunded to a program
                            //if (result.data.isTouchKey == true && functionValue != '') {

                            //    if (functionType.toLowerCase() == "zoom" || functionType.toLowerCase() == "spotify" || functionType.toLowerCase() == "youtube" || functionType.toLowerCase() == "twitch" || functionType.toLowerCase() == "media" || functionType.toLowerCase() == "os commands" || functionType == 'Run Program' || functionType.toLowerCase() == 'run browser' || functionType.toLowerCase() == "obs" || functionType.toLowerCase() == "davinci" || functionType.toLowerCase() == "adobe") {
                            //        if (result.uploadImage == true) {
                            //            if (result.data.imageFilePath != null && result.data.imageFilePath != '') {
                            //                $('#frmEverest_KeyBinding #touchKeyImg').attr('src', result.data.base64Image);
                            //                $('#frmEverest_KeyBinding #touchKeyImg').attr('alt', result.data.imageFilePath);
                            //                $('#frmEverest_KeyBinding #ImageFilePath').val(result.data.imageFilePath);
                            //                $('#frmEverest_KeyBinding #base64Image').val(result.data.base64Image);

                            //                $("#hdnFunctionValue").val(functionValue)
                            //                $keySpan.find('img').attr('src', result.data.base64Image);
                            //                setTimeout(function () { UploadEverestKeyBindingImage(); }, 500);
                            //            }
                            //        }
                            //    }
                            //    else if (functionType == 'Open Folder') {
                            //        $("#hdneverestFunctionValueOpenFolder").val(functionValue)
                            //    }
                            //}
                            if (functionType == "Run Macro") {
                                $("#dv_macropad_MacroEdit").css('display', 'block');
                                var macroid = $('#cmb_macropad_kb_FunctionValue option:selected').attr("data-macroid");
                                $("#dv_macropad_MacroEdit").attr('macroid', macroid);
                            }
                            setTimeout(function () {
                                if (functionType == 'Profile' || functionType == 'OBS') {
                                    loadProfileImageList(functionType);
                                }
                            }, 1000);
                            $("#delayMultiActionKBMacroPad").hide();
                            if (result.data.functionValue) {
                                var result1 = JSON.parse(result.data.functionValue);
                                $("#lblMultiActionCountsMacroPad").text(result1.length);
                                AddContentToMultiActionMacroPad(result1);
                                setTimeout(function () {
                                    $("#multiactionsortableMacroPad li").removeClass('multiactionActiveLi');
                                    $("#multiactionsortableMacroPad li[data-id='" + id1 + "']").addClass('multiactionActiveLi');
                                }, 500);

                            }
                            if (!btnclick) {

                            }
                            else {
                                $('#cmb_macropad_kb_FunctionType').val("Multi Action");
                                $("#cmb_macropad_kb_FunctionType").selectpicker("refresh");
                                $('#cmb_macropad_kb_FunctionType').trigger('change');
                                setTimeout(function () {
                                    $("#btnMacroPadMultiActionList").trigger('click');
                                }, 600);
                            }
                        }
                    },
                    function (result, status, xhr) { },
                );
            }
            else {
                $('#ProfileExceedModalHeader').text(getMessageByKey('MultiAction'));
                $('#ProfileExceedModalMessage').text(getMessageByKey('MultiActionLimitExceeded'));
                $('#ProfileExceedModal').modal('show');
            }
        }
    }
}

function getMultiActionFunctionValueObjMacroPad() {
    var objData = {};
    var list = [];
    if ($('#_MacroPadKeyBinding #FunctionValue').val()) {
        if (isJsonStringEverest($('#_MacroPadKeyBinding #FunctionValue').val())) {
            list = JSON.parse($('#_MacroPadKeyBinding #FunctionValue').val());
        }
        var id = $("#hfMultiAcctionSelectedIdMacroPad").val();
        id = parseInt(id);
        const index = list.findIndex(item => item.Id === id);
        if (index !== -1) {
            objData = list.find(item => item.Id === id);
        }           
    }
    return objData;
}

function cmb_macropad_kb_MultiActionFunctionValue_Change() {

    $("#dvAddTextPopupMP").css("display", "inline-flex");
    $("#dv_macropad_kb_Sub_FunctionType").css('display', 'none');
    $("#dv_macropad_CustomURLEdit").hide();
    var functionType = $('#cmb_macropad_multi_action').val();
    var functionValue = $('#cmb_macropad_kb_FunctionValue').val();
    //$("#dv_mak_kb_FunctionValue_DPI_Snipper").hide();
    $("#dv_mak_kb_FunctionValue_OBS_MacroPad").hide();
    $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume_MacroPad").hide();
    $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume_MacroPad").hide();

    $("#spanMacroPadTwitchMessageValidator").hide();
    $("#spanMacroPadTwitchStreamGameValidator").hide();
    $(".twitchMPSubFunctionDuration").hide();
    $(".twitchMPSubFunctionMessage").hide();
    $(".twitchMPSubFunctionStream").hide();
    $(".youtubeMPSubFunctionMessage").hide();

    $(".macropadSpotifySubFunctionDevice").hide();
    $(".macropadSpotifySubFunctionFormat").hide();
    $(".macropadSpotifySubFunctionSongInfo").hide();
    $(".macropadSpotifySubFunctionPlaylist").hide();
    $(".macropadSpotifySubFunctionPlaylist1").hide();
    $(".macropadSpotifyPlayURI").hide();
    $(".macropadSpotifyVolume").hide();
    $(".macropadSpotifySubFunctionCheckbox").hide();
    if (functionType == 'Multi Action') {
        cmb_macropad_kb_MultiActionFunctionValue_Change();
    }
    else {
        //if (functionType.toLowerCase() == "mouse" && functionValue.toLowerCase() == "dpi sniper") {
        //    $("#dv_mak_kb_FunctionValue_DPI_Snipper").show();
        //}
        //else if (functionType.toLowerCase() == "run browser")
        //{
        //    openCustomURLPopUP();
        //    return;
        //}
        //else
        if (functionType.toLowerCase() == "adobe" || functionType.toLowerCase() == "davinci" || functionType.toLowerCase() == "obs") {

            if ((functionType.toLowerCase() == "adobe" && functionValue.toLowerCase() != "select adobe tool")
                || (functionType.toLowerCase() == "davinci" && functionValue.toLowerCase() != "select davinci tool")
                || (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() != "select obs function")) {
                GetSubFunctionTypeValueBiding(functionValue);
                return;
            } else {
                $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                $("#dv_macropad_kb_Sub_FunctionValue .m_detail_title").text('');
            }
        }
        else if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() != "set transition duration") {
            if (functionValue != 'Select OBS Function') {
                var isSuccess = ValidateExistingOBSConnection();
                if (isSuccess) {
                    SaveMacroPadKeyBinding();
                }
                else {
                    $('#dv_KBconfigOBS input[id="obs_port"]').val("");
                    $('#dv_KBconfigOBS input[id="obs_password"]').val("");
                    return false;
                }
            }
        }
        else if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() == "set transition duration") {
            var isSuccess = ValidateExistingOBSConnection();
            if (isSuccess) {
                $("#dv_mak_kb_FunctionValue_OBS_MacroPad").show();
                $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume_MacroPad").hide();
                $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume_MacroPad").hide();
            } else {
                $('#dv_KBconfigOBS input[id="obs_port"]').val("");
                $('#dv_KBconfigOBS input[id="obs_password"]').val("");
                return false;
            }
        }
        else if (functionType.toLowerCase() == "twitch") {
            loadTwitchSectionBaseOnTwitchFunction(false)
        }
        else if (functionType.toLowerCase() == "youtube") {
            loadYoutubeSectionBaseOnYoutubeFunctionForMacroPad(false)
        }
        else if (functionType.toLowerCase() == "spotify") {
            loadSpotifySectionBaseOnSpotifyFunctionMacroPad(false)
        }
        else {
            if (functionType == "Zoom") {
                if (functionValue == "Alt + S" || functionValue == "Alt + Shift + S" || functionValue == "Alt + T") {
                    $("#dv_macropad_Zoom_tooltip_macropad").css('display', 'block');
                    $("#spTooltipZoomMeeting_Control_macropad").css('display', 'block');
                    $("#spTooltipZoomMeeting_Host_macropad").css('display', 'none');
                }
                else if (functionValue == "Alt + M") {
                    $("#dv_macropad_Zoom_tooltip").css('display', 'block');
                    $("#spTooltipZoomMeeting_Control_macropad").css('display', 'none');
                    $("#spTooltipZoomMeeting_Host_macropad").css('display', 'block');
                } else {
                    $("#dv_macropad_Zoom_tooltip").css('display', 'none');
                }
            }
            SaveMacroPadMultiActionKeyBinding();
        }
    }
}

function GetMacroPadMultiActionSubFunctionTypeValueBiding(functionTypeValue) {
    var url = 'MacroPad/GetMacroPadSubFunctionTypeValues?functionType=' + functionTypeValue;
    CallMethodGET(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                var functionType1 = '';//$('#cmb_everest_kb_FunctionValue').val();
                var functionValue = '';//$('#cmb_everest_kb_FunctionValue').val();
                var subFunctionType = '';//$('#cmb_everest_kb_FunctionValue').val();
                var functionEnteredValue = '';
                var objData = getMultiActionFunctionValueObjMacroPad();
                if ('FunctionValue' in objData) {
                    functionValue = objData['FunctionValue'];
                }
                if ('FunctionType' in objData) {
                    functionType1 = objData['FunctionType'];
                }
                if ('SubFunctionType' in objData) {
                    subFunctionType = objData['SubFunctionType'];
                }
                if ('FunctionEnteredValue' in objData) {
                    functionEnteredValue = objData['FunctionEnteredValue'];
                }
                if (functionTypeValue == "Source") {
                    $("#dv_mak_kb_FunctionValue_OBS").hide();
                    $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume").hide();
                    $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume").hide();
                    $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'none');
                    bindMacroPadSub_FunctionTyp(result);
                } else {
                    $("#dv_macropad_kb_Sub_FunctionValue").css('display', 'block');
                    var transValue = getTranlableTextfromKeyBindingDDL(functionTypeValue.trim());
                    if (transValue != null && transValue != '' && transValue != undefined)
                        $("#dv_macropad_kb_Sub_FunctionValue .m_detail_title").text(transValue);
                    else
                        $("#dv_macropad_kb_Sub_FunctionValue .m_detail_title").text(functionTypeValue);

                    $("#cmb_macropad_kb_Sub_FunctionValue").empty();
                    $.each(result, function () {
                        var transFunctionValue = this.functionValue;
                        if (this.functionValueTranslable != null && this.functionValueTranslable != '' && this.functionValueTranslable != undefined)
                            transFunctionValue = this.functionValueTranslable;
                        $("#cmb_macropad_kb_Sub_FunctionValue").append('<option value="' + this.functionValue + '" data-content="' + this.functionImage + ' ' + transFunctionValue + '" data-foo="' + transFunctionValue + '" data-displayPadKeyImage="' + this.displayPadKeyImage + '" data-displayPadKeySecondImage="' + this.displayPadKeySecondImage + '">' + this.functionValue + '</option>');
                    });
                    if (functionType1 == "Adobe" || functionType1 == "DaVinci" || functionType1 == "OBS" || functionType1 == "PC Info" || functionType1 == "Clock") {
                        if (functionType1 == "OBS") {
                            if ((functionValue.toLowerCase() == "set current transitionname" || functionValue.toLowerCase() == "set current scene" || functionValue.toLowerCase() == "set current profile" || functionValue.toLowerCase() == "set current source")) {
                                $('select[id=cmb_macropad_kb_Sub_FunctionValue]').each(function () { // Loop through elements
                                    $(this).children().each(function () { //Loop through the child elements (options)
                                        if ($(this).attr('data-foo') == functionEnteredValue) {
                                            $("select[id=cmb_macropad_kb_Sub_FunctionValue] option[data-foo='" + $(this).attr('data-foo') + "']").prop('selected', true);
                                        }
                                    });
                                });
                            } else {
                                if (subFunctionType == functionTypeValue) {
                                    $('select[id=cmb_macropad_kb_Sub_FunctionValue]').val(functionValue);
                                    if (functionValue == "Set Transition Duration") {
                                        $("#dv_mak_kb_FunctionValue_OBS_Macropad").show();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume_MacoPad").hide();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume_MacroPad").hide();
                                        $("#txtOBSTransition_mp").val(functionEnteredValue);

                                    }
                                    if (functionValue == "Set Mic Volume") {
                                        $("#dv_mak_kb_FunctionValue_OBS_MacroPad").hide();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume_MacroPad").hide();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume_MacroPad").show();
                                        $("#txtOBSSetMicVolume_mp").val(neg_to_pos(functionEnteredValue));

                                    }
                                    if (functionValue == "Set Desktop Volume") {
                                        $("#dv_mak_kb_FunctionValue_OBS_MacroPad").hide();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume_MacroPad").show();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume_MacroPad").hide();
                                        $("#txtOBSSetDesktopVolume_mp").val(neg_to_pos(functionEnteredValue));

                                    }
                                }
                            }
                        } else {
                            if (subFunctionType == functionTypeValue) {
                                $('select[id=cmb_macropad_kb_Sub_FunctionValue]').val(functionValue);
                            }
                        }
                    }
                    $("#cmb_macropad_kb_Sub_FunctionValue").selectpicker("refresh");


                    var functionType = $('#cmb_macropad_multi_action').val();

                    if (functionType == "OBS") {
                        ValidateExistingOBSConnection();
                        loadProfileImageList(functionType)
                    } else {
                        $("#dv_mak_kb_FunctionValue_OBS_MacroPad").hide();
                        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume_MacroPad").hide();
                        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume_MacroPad").hide();
                    }
                    var newfunctionType = $('#cmb_macropad_multi_action').val();
                    var newsubFunctionType = $('#cmb_macropad_kb_FunctionValue').val();
                    if (functionType1 == "Default") {
                        if ((newfunctionType == "PC Info" || newfunctionType == "Clock") && (newsubFunctionType != "Select PC Info" && newsubFunctionType != "Select Clock")) {
                            $("select[id=cmb_macropad_kb_Sub_FunctionValue]").val($('select[id=cmb_macropad_kb_Sub_FunctionValue] option:first').val());
                            $("select[id=cmb_macropad_kb_Sub_FunctionValue]").selectpicker('refresh');
                            $("select[id=cmb_macropad_kb_Sub_FunctionValue]").trigger('change');
                        }
                    } else if (functionType1 == "PC Info" || functionType1 == "Clock") {
                        if ((newfunctionType == "PC Info" || newfunctionType == "Clock") &&
                            (newsubFunctionType != "Select PC Info" && newsubFunctionType != "Select Clock") &&
                            (newsubFunctionType != subFunctionType)) {
                            $("select[id=cmb_macropad_kb_Sub_FunctionValue]").val($('select[id=cmb_macropad_kb_Sub_FunctionValue] option:first').val());
                            $("select[id=cmb_macropad_kb_Sub_FunctionValue]").selectpicker('refresh');
                            $("select[id=cmb_macropad_kb_Sub_FunctionValue]").trigger('change');
                        }
                    }
                }
            }
        },
        function (result, status, xhr) { },
    );
}

function delayMacroPadMultiActionChange() {

    var delayvalue = parseInt($("#txtDelay_macropad").val());
    if ($("#txtDelay_macropad").val() == "") {
        $('#spanMacroPadDelayValidator').show();
        return;
    } else if (isNaN(delayvalue)) {
        $('#spanMacroPadDelayValidator').show();
        $("#txtDelay_macropad").val('');
        return;
    }
    else if (delayvalue > 600000) {
        $("#txtDelay_macropad").val(600000);
    }
    else if (delayvalue <= 0) {
        $("#txtDelay_macropad").val(1);
    }
    $('#spanMacroPadDelayValidator').hide();
    SaveMacroPadKeyBinding();
}

function AddContentToMultiActionMacroPad(data) {


    var html = "";
    for (var j = 0; j < data.length; j++) {
        var isDelay = false;
        var RowNumber = j + 1;
        var objdata = data[j];
        var titletext = '';
        var customdelaytext = '';
        customdelaytext = '<a class="" title="' + GetKeyBindingTranslation("Customize delays") + '" href="#" onclick="bindMultiActionInputValueMacroPad(' + objdata['Id'] + ',' + true + ',this)" style="margin-right:10px;" id="btnMultiActionDelayMacroPad" ><img src="/images/clock.png" alt="clock"></a>';
        if (objdata['KeyAlternateName']) {
            titletext = objdata['FunctionType'] + ": " + objdata['KeyAlternateName'];
        }
        else {
            if (objdata['FunctionType'] == "OS Commands"
                || objdata['FunctionType'] == "Media"
                || objdata['FunctionType'] == "Mouse"
                || objdata['FunctionType'] == "Profile") {
                titletext = objdata['FunctionType'] + ": " + objdata['FunctionValue'];
            }
            else if (objdata['FunctionType'] == "OBS"
                || objdata['FunctionType'] == "Twitch"
                || objdata['FunctionType'] == "Youtube"
                || objdata['FunctionType'] == "Spotify"
                || objdata['FunctionType'] == "Adobe"
                || objdata['FunctionType'] == "DaVinci"
                || objdata['FunctionType'] == "Zoom") {
                titletext = objdata['FunctionType'] + ": " + objdata['SubFunctionType'];
            }
            else if (objdata['FunctionType'] == "Delay") {
                customdelaytext = "";
                titletext = getMessageByKey('Multi Action') + ": " + objdata['FunctionType'] + ' - ' + objdata['FunctionValue'];
            }
            else {
                titletext = getMessageByKey('Multi Action') + ": " + objdata['FunctionType'];
            }
        }
        html += '<li class="ui-state-default" data-id="' + objdata['Id'] + '" style="padding-left:40px;">'
            + '<div>'
            + '<span class="number">' + RowNumber + '</span>'
            + '<span class="ui-icon ui-icon-arrowthick-2-n-s"></span>'
            //+ '<a href="#!"> <span class="caret-down"><i class="fas fa-sort-down"></i> </span></a>'
            //+ '<a href="#!"><img src="images/keyboard-tab.png" alt=""></a>'
            + '<a data-id="' + objdata['Id'] + '" style="width:85%;cursor: pointer;" onclick="bindMultiActionInputValueMacroPad(' + objdata['Id'] + ',' + false + ',this)"><span class="name">' + titletext + '</span></a>'
            + '<span class="float-right">'
            + customdelaytext
            + '<a class="delete" title=' + getMessageByKey('Delete') + ' href="#!" id="del-' + objdata['Id'] + '" data-id="' + objdata['Id'] + '" data-toggle="modal" onclick="ShowDeleteMacroPadMultiActionRecordModal(' + objdata['Id'] + ')"><img src="/images/delete.png" alt=""></a>'
            //+ '<img title="@Loc.GetLocalizedString("Insert above")" src="/images/macro-up-arrow.svg" alt="" onclick="InsertMacroContent(0,' + RowNumber + ')" style="margin-left: 5px;cursor: pointer;height: 20px;">'
            //+ '<img title="Insert Down" src="/images/import.png" alt="" onclick="InsertMacroContent(1,' + RowNumber + ')" style="margin-left: 5px;cursor: pointer;">'
            //+ '<img src="/images/grabber.png" alt="" style="cursor: pointer;"></span>'
            + '</span>'
            + '</div>'
            //+ delayHtml
            + '</li>';
    }



    $('#multiactionsortableMacroPad').html(html);
    $('#multiactionsortableMacroPad').sortable({
        containment: 'parent',
        axis: 'y',
        connectWith: '#multiactionsortableMacroPad',
        tolerance: 'pointer',
        update: function (event, ui) {
            var idsArray = [];

            $('#multiactionsortableMacroPad li').each(function () {
                var Id = $(this).attr('data-id');
                idsArray.push(parseInt(Id));
            });
            var list = [];
            if (isJsonStringEverest($('#_MacroPadKeyBinding #FunctionValue').val())) {
                list = JSON.parse($('#_MacroPadKeyBinding #FunctionValue').val());
            }
            const sortedItems = idsArray.map(id => {
                const item = list.find(item => item.Id === id);
                return item;
            });
            $('#_MacroPadKeyBinding #FunctionValue').val(JSON.stringify(sortedItems));
            SaveDeletedMultiActionMAcroPadKeyBinding(false, false);
        }
    });
    $('#multiactionsortableMacroPad').sortable("refresh");
}

function ShowDeleteMacroPadMultiActionRecordModal(RowNumber) {
    $("#dv_MultiActionDeleteMacroPad .ConfirmBoxYes").attr('data-id', RowNumber);
    $('#dv_MultiActionDeleteMacroPad #dvMacroPadMultiActionKeyBindgPopup').modal('show');
}

function SaveDeletedMultiActionMacroPadKeyBinding(isfromfunctionchange, issynccrossprofile = false) {
    var frm = $("#_MacroPadKeyBinding");
    var data = new FormData(frm[0]);
    if (isfromfunctionchange) {
        var multiActionFunctionType = $('#cmb_macropad_kb_FunctionType').val();
        var functionType = multiActionFunctionType;
        data.set('FunctionType', multiActionFunctionType);
        data.set('IsKeyAssigned', true);
        data.set('SubFunctionType', multiActionFunctionType);
        var KeyId = $('#_MacroPadKeyBinding #KeyId').val();
        KeyId = parseInt(KeyId);
        //if (KeyId == 257 || KeyId == 258 || KeyId == 259 || KeyId == 260) {
        //    if (multiActionFunctionType.toLowerCase() == "multi action") {
        //        data.set('ImageFilePath', '/images/default-profile/Multi_Action black-01.png');
        //    }
        //}
        //else {
        //    data.set('ImageFilePath', "");
        //    data.set('base64Image', "");
        //}
    }
    if (issynccrossprofile) {
        data.set('IsSyncAcrossProfiles', $('#SyncAcrossProfile_macropadKeyBinding')[0].checked);
    }
    var url = 'MacroPad/SaveMacroPadKeyBinding';
    CallMethodPostAsync(url, data,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                var result1 = [];
                if (result.data.functionValue) {
                    if (isJsonStringEverest(result.data.functionValue)) {
                        if (isJsonStringEverest(result.data.functionValue)) {
                            result1 = JSON.parse(result.data.functionValue);
                        }
                    }
                }
                $("#lblMultiActionCountsMacroPad").text(result1.length);
                AddContentToMultiActionMacroPad(result1);

                $('#ImageFilePath').val(result.data.imageFilePath);
                $('#IsFirstImageSelected').val(result.data.isFirstImageSelected);
                $('#IsDefaultTouchKeyImage').val(result.data.isDefaultTouchKeyImage);
                $('#base64Image').val(result.data.base64Image);
                functionValue = result.data.functionValue;
                $('#_MacroPadKeyBinding #FunctionValue').val(functionValue);
                $('#_MacroPadKeyBinding #FunctionType').val(result.data.functionType);
                $('#_MacroPadKeyBinding #SubFunctionType').val(result.data.subFunctionType);
                $('#_MacroPadKeyBinding #FunctionEnteredValue').val(result.data.functionEnteredValue);
                var spanFuntype = $('.macroPadKeybinding .ev_keybindingmacropad_tab a.active').find('span.key_title');
                transValue = result.data.functionType;

                if (transValue != null && transValue != '' && transValue != undefined) {
                    $(spanFuntype).text(GetKeyBindingTranslation(transValue));
                }
                else {
                    $(spanFuntype).text(result.data.functionType);
                }

                var $ActiveTab = $(".macroPadKeybinding .key-tabs a.active");
                $ActiveTab.attr('data-function', functionType);
                $ActiveTab.attr('data-keyassigned', IsKeyAssigned);

                var $keySpan;
                var KeyId = result.data.keyId;
                if (KeyId == 177 || KeyId == 176 || KeyId == 179 || KeyId == 173 || KeyId == 262 || KeyId == 263) {
                    $keySpan = $(".macroPadKeybinding .unique_keyboard a[data-id='" + KeyId + "']");
                }
                else {
                    $keySpan = $(".macroPadKeybinding .unique_keyboard span[data-id='" + KeyId + "']");
                }

                if (result.data.isKeyAssigned == true) {
                    if ($ActiveTab.attr('data-function') == 'Default') {
                        $keySpan.attr('data-keycolor', '');
                    } else if ($ActiveTab.attr('data-function') == 'Disable') {
                        $keySpan.attr('data-keycolor', 'red');
                    } else {
                        $keySpan.attr('data-keycolor', 'blue');
                    }
                }
                else {
                    $keySpan.attr('data-keyselectioncolor', 'selected');
                    $keySpan.attr('data-keycolor', '');
                }

                if (!isfromfunctionchange) {
                    if (!issynccrossprofile) {
                        $('#cmb_macropad_kb_FunctionType').val("Multi Action");
                        $("#cmb_macropad_kb_FunctionType").selectpicker("refresh");
                        $('#cmb_macropad_kb_FunctionType').trigger('change');
                        setTimeout(function () {
                            $("#btnMacroPadMultiActionList").trigger('click');
                        }, 600);
                    }
                }
                else {
                    ////Set delete button visibility for keybinding
                    //if (functionValue != '') {
                    //    $("#btnDeleteMacroPadKeyBinding").css('display', 'block');
                    //}

                    ////Set delete button visibility for image
                    //if (result.data.isDefaultTouchKeyImage) {
                    //    $("#btnDeleteImage").css('display', 'none');
                    //} else {
                    //    $("#btnDeleteImage").css('display', '');
                    //}
                    //if (result.data.isTouchKey == true && (functionType != 'Run Program' || functionType.toLowerCase() != 'run browser')) {
                    //    if (result.data.isDefaultTouchKeyImage) {
                    //        UpdateUIOnDeleteIamge(KeyId, result.data.isDefaultTouchKeyImage, result.data.isSecondDefaultTouchKeyImage, false, result.data.parentId);
                    //    }
                    //}

                    //var isDpFirstImage = checkIsFirstImageSelect();

                    //if (result.data.imageFilePath && result.data.base64Image) {
                    //    $("#_MacroPadKeyBinding #ImageFilePath").val(result.data.imageFilePath);
                    //    $("#_MacroPadKeyBinding #base64Image").val(result.data.base64Image);

                    //    if (isDpFirstImage) {


                    //        $("#_MacroPadKeyBinding #touchKeyImg").attr('src', result.data.base64Image).attr('alt', result.data.imageFilePath);

                    //        $("#dvAddTextPopupEV").css('display', 'inline-flex');
                    //    }
                    //} else {
                    //    $("#dvAddTextPopupEV").css('display', 'inline-flex');
                    //    //$(".everestKeybinding .imagebtn__sub2[data-id='" + result.data.keyId + "']").find("img").remove();
                    //    //$("#frmEverest_KeyBinding #touchKeyImg").attr('src', '/images/noprofileimage_add.png').attr('alt', '/images/noprofileimage_add.png');
                    //}


                    //$('#btnEditImageEverest').show();
                    if (IsKeyAssigned) {
                        $keySpan.find(".draggableDiv").attr("draggable", true);
                    } else {
                        if (result.data.imageFilePath) {
                            $keySpan.find(".draggableDiv").attr("draggable", true);
                        } else {
                            $keySpan.find(".draggableDiv").attr("draggable", false);
                        }
                    }
                    setTimeout(function () {
                        var id1 = $("#hfMultiAcctionSelectedIdMacroPad").val();
                        id1 = parseInt(id1);
                        $("#multiactionsortableMacroPad li").removeClass('multiactionActiveLi');
                        $("#multiactionsortableMacroPad li[data-id='" + id1 + "']").addClass('multiactionActiveLi');
                    }, 500);
                    //}
                }
            }
        },
        function (result, status, xhr) { },
    );
}

function bindMultiActionInputValueMacroPad(id, iscustomdelay, element) {
    id = parseInt(id);
    $("#multiactionsortableMacroPad li").removeClass('multiactionActiveLi');
    $(element).closest("li").addClass(' multiactionActiveLi');
    $("#delayMultiActionKBMacroPad").hide();
    $("#hfMultiAcctionSelectedIdMacroPad").val(id);
    var objData = getMultiActionFunctionValueObjMacroPad();
    if ('FunctionType' in objData) {
        $('select[id=cmb_macropad_multi_action]').val(objData['FunctionType']);
        $('#cmb_macropad_multi_action').selectpicker('refresh');
        if (objData['FunctionType'] == 'Delay') {
            $("#dvIsMultiActionDelayMacroPad").hide();
        }
        else {
            $("#dvIsMultiActionDelayMacroPad").show();
        }
    }
    GetSelectedMultiActionKeyBindingDelayMacroPad();
    if (iscustomdelay) {
        $('#delayMultiActionKBMacroPad').show();
    }
    else {
        $('#delayMultiActionKBMAcroPad').hide();
    }
    ChangeMacroPadMultiActionFunctionType($('#cmb_macropad_multi_action'), false);
    $("#dv_multiaction_btnadd_macropad").hide();
}

function GetSelectedMultiActionKeyBindingDelayMacroPad() {
    var url = 'MacroPad/GetSelectedMultiActionKeyBindingDelay';
    CallMethodGETDefaultAsynctWithoutSpinner(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $("#delayMultiActionKBMacroPad").empty();
                $("#delayMultiActionKBMacroPad").html(result);
                var objData = getMultiActionFunctionValueObjMacroPad();
                if ('KeyPressDelay' in objData) {
                    $('#txtKeyPressDelayMacroPad').val(objData['KeyPressDelay']);
                }
                if ('ActionDelay' in objData) {
                    $('#txtActionDelayMacroPad').val(objData['ActionDelay']);
                }
            }
        },
        function (result, status, xhr) {
            console.log(result);
        },
    )
}

function keypressDelayMacroPadMultiAction() {

    var delayvalue = parseInt($("#txtKeyPressDelayMacroPad").val());
    if ($("#txtKeyPressDelayMacroPad").val() == "") {
        $("#txtKeyPressDelayMacroPad").val(1);
    } else if (isNaN(delayvalue)) {
        $("#txtKeyPressDelayMacroPad").val(1);
    }
    else if (delayvalue > 100) {
        $("#txtKeyPressDelayMacroPad").val(100);
    }
    else if (delayvalue <= 0) {
        $("#txtKeyPressDelayMacroPad").val(1);
    }
    var list = [];
    if ($('#_MacroPadKeyBinding #FunctionValue').val()) {
        if (isJsonStringEverest($('#_MacroPadKeyBinding #FunctionValue').val())) {
            list = JSON.parse($('#_MacroPadKeyBinding #FunctionValue').val());
        }
    }
    var id1 = $("#hfMultiAcctionSelectedIdMacroPad").val();
    id1 = parseInt(id1);
    if (id1 > 0 && !isNaN(id1)) {
        const index = list.findIndex(item => item.Id === id1);
        if (index !== -1) {
            list.forEach((item, index) => {
                if (item.Id === id1) {
                    list[index]['KeyPressDelay'] = parseInt($("#txtKeyPressDelayMacroPad").val());
                }
            });
        }
    }
    $('#_MacroPadKeyBinding #FunctionValue').val(JSON.stringify(list));
    SaveDeletedMultiActionMacroPadKeyBinding(true);
}

function actionDelayMacroPadMultiAction() {

    var delayvalue = parseInt($("#txtActionDelayMacroPad").val());
    if ($("#txtActionDelayMacroPad").val() == "") {
        $("#txtActionDelayMacroPad").val(1);
    } else if (isNaN(delayvalue)) {
        $("#txtActionDelayMacroPad").val(1);
    }
    else if (delayvalue > 100) {
        $("#txtActionDelayMacroPad").val(100);
    }
    else if (delayvalue <= 0) {
        $("#txtActionDelayMacroPad").val(1);
    }
    var list = [];
    if ($('#_MacroPadKeyBinding #FunctionValue').val()) {
        if (isJsonStringEverest($('#_MacroPadKeyBinding #FunctionValue').val())) {
            list = JSON.parse($('#_MacroPadKeyBinding #FunctionValue').val());
        }
    }
    var id1 = $("#hfMultiAcctionSelectedIdMacroPad").val();
    id1 = parseInt(id1);
    if (id1 > 0 && !isNaN(id1)) {
        const index = list.findIndex(item => item.Id === id1);
        if (index !== -1) {
            list.forEach((item, index) => {
                if (item.Id === id1) {
                    list[index]['ActionDelay'] = parseInt($("#txtActionDelayMacroPad").val());
                }
            });
        }
    }
    $('#_MacroPadKeyBinding #FunctionValue').val(JSON.stringify(list));
    SaveDeletedMultiActionMacroPadKeyBinding(true);
}

function closeMultiActionCustomDelayPopUpMacroPad() {
    $('#delayMultiActionKBMacroPad').hide();
    return false;
}

function convertToBooleanForMacroPad(value) {
    if (typeof value === 'boolean') {
        return value;
    } else if (typeof value === 'string') {
        if (value.toLowerCase() === 'true') {
            return true;
        } else if (value.toLowerCase() === 'false') {
            return false;
        } else {
            return false;
        }
    } else {
        return false; // or throw new Error('Invalid boolean value');
    }
}

function widthAdjustBaseOnImageSectionHideShow() {
    var KeyId = $('#_MacroPadKeyBinding #KeyId').val();
    KeyId = parseInt(KeyId);
    if (KeyId == 257 || KeyId == 258 || KeyId == 259 || KeyId == 260) {
        if ($("#dv_multiaction_btnadd_macropad").hasClass('col-lg-12')) {
            $("#dv_multiaction_btnadd_macropad").removeClass('col-lg-12')
            $("#dv_multiaction_btnadd_macropad").addClass('col-lg-10')
        }
    }
    else {
        if ($("#dv_multiaction_btnadd_macropad").hasClass('col-lg-10')) {
            $("#dv_multiaction_btnadd_macropad").removeClass('col-lg-10')
            $("#dv_multiaction_btnadd_macropad").addClass('col-lg-12')
        }
    }
}

// MacroPad Keybinding-End----------------------------------------------------------------------------