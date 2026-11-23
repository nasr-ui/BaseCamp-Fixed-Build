/////%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

// Everest Lighting

$(document).ready(function () {
    //GetDefaultLighting();
    GetAnimationFromHW();
});

function GetRazerSync() {
    $.ajax({
        type: "GET",
        url: 'Home/GetRazerSyncEnabled',
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                if (result == true) {
                    $("#razersycEnable").val(true);
                }
                else {
                    $("#razersycEnable").val(false);
                }

            }
        },
        error: function (xhr, status, error) {
        }
    });
}


function GetDefaultLighting() {

    //
    //StopSyncEffectTimer();
    $.ajax({
        type: "GET",
        url: 'Everest/GetDefaultLighting',
        //data: { "_effectName": effect },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $('.effcet-content').empty();
                $(".colorpicker-default").remove();
                $('.effcet-content').html(result);
                $('.effects a').removeClass("active");
                var effectName = $(result).find('input[name="EffectName"]').val();
                var linktoactivate = $('.effects a[data-id="' + effectName + '"]');
                $(linktoactivate).addClass("active");
                //$(linktoactivate).trigger('click');
                //GetLightingEffectData(result.effectName);
                ChangeHoverEffectonKeyboard(effectName);
                LoadLightingKeyboard();

            }
        },
        error: function (xhr, status, error) {
            //console.log("error: " + error);
            stopAjaxLoader();
        },
        beforeSend: function () {
            startAjaxLoader();
        },
        complete: function () {
            stopAjaxLoader();
            ChangeKeyboardLightingEffect();
        }
    });
}

//Sets the layout on lighting page
function LoadLightingKeyboard() {

    var languageCode = $('#frmEverest #KeyboardLayout').val();
    $(".everestLighting .keyboard_english").addClass('d-none').hide();
    $(".everestLighting .keyboard_french").addClass('d-none').hide();
    $(".everestLighting .keyboard_german").addClass('d-none').hide();
    $(".everestLighting .keyboard_italian").addClass('d-none').hide();
    $(".everestLighting .keyboard_norwegian").addClass('d-none').hide();
    $(".everestLighting .keyboard_spanish").addClass('d-none').hide();
    $(".everestLighting .keyboard_EnglishUK").addClass('d-none').hide();
    $(".everestLighting .keyboard_hebrew").addClass('d-none').hide();
    $(".everestLighting .keyboard_korean").addClass('d-none').hide();
    $(".everestLighting .keyboard_portuguese").addClass('d-none').hide();
    
    if (languageCode == "French") {
        $(".everestLighting .keyboard_french").removeClass('d-none').show();
    }
    else if (languageCode == "German") {
        $(".everestLighting .keyboard_german").removeClass('d-none').show();
    }
    else if (languageCode == "Italian") {
        $(".everestLighting .keyboard_italian").removeClass('d-none').show();
    }
    else if (languageCode == "Nordic") {
        $(".everestLighting .keyboard_norwegian").removeClass('d-none').show();
    }
    else if (languageCode == "Spanish") {
        $(".everestLighting .keyboard_spanish").removeClass('d-none').show();
    }
    else if (languageCode == "UK") {
        $(".everestLighting .keyboard_EnglishUK").removeClass('d-none').show();
    }
    else if (languageCode == "Hebrew") {
        $(".everestLighting .keyboard_hebrew").removeClass('d-none').show();
    }
    else if (languageCode == "Korean") {
        $(".everestLighting .keyboard_korean").removeClass('d-none').show();
    }
    else if (languageCode == "Portugues") {
        $(".everestLighting .keyboard_portuguese").removeClass('d-none').show();
    }
    else {
        $(".everestLighting .keyboard_english").removeClass('d-none').show();
    }

}

function GetLightingEffectData(effect) {
    //console.log("trigger");
    //StopSyncEffectTimer();
    $.ajax({
        type: "GET",
        url: 'Everest/GetSelectedLighting',
        data: { "_effectName": effect },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $('.effcet-content').empty();
                $(".colorpicker-default").remove();
                $('.effcet-content').html(result);
                //loadSlider(); 
            }
        },
        error: function (xhr, status, error) {
            //console.log("error: "+ error);
            stopAjaxLoader();
        },
        beforeSend: function () {
            startAjaxLoader();
        },
        complete: function () {
            stopAjaxLoader();
            ChangeKeyboardLightingEffect();
        }
    });
}

function GetCustomEffectData(effect) {
    $.ajax({
        type: "GET",
        url: 'Everest/GetSelectedcustomEffect',
        data: { "_effectName": effect },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $('.effcet-content').empty();
                $(".colorpicker-default").remove();
                $('.effcet-content').html(result);

                if (effect === "Static") {
                    $('.effcet-content').css('margin-top', '2rem');
                    $('.everestLighting .ui-container').css({ "margin-left": "-19px" });
                }
                else {
                    $('.effcet-content').css('margin-top', '1rem');
                    $('.everestLighting .ui-container').css({ "margin-left": "0px" });
                }

            }
        },
        error: function (xhr, status, error) {
            stopAjaxLoader();
        },
        beforeSend: function () {
            //ResetUserDragSelection();
            startAjaxLoader();
        },
        complete: function () {
            stopAjaxLoader();
        }
    });
}

//sets the display key image
function SetDisplayKeyImage() {

    $.ajax({
        type: "GET",
        url: 'Everest/GetDisplayKeyImages',
        //data: { "ProfileId": "ProfileId" },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                var $keySpan = $(".everestLighting .unique_keyboard span[data-id='257']");
                $keySpan.find('img').attr('src', result.data.sW1ImgURL);

                $keySpan = $(".everestLighting .unique_keyboard span[data-id='258']");
                $keySpan.find('img').attr('src', result.data.sW2ImgURL);

                $keySpan = $(".everestLighting .unique_keyboard span[data-id='259']");
                $keySpan.find('img').attr('src', result.data.sW3ImgURL);

                $keySpan = $(".everestLighting .unique_keyboard span[data-id='260']");
                $keySpan.find('img').attr('src', result.data.sW4ImgURL);

            }
        },
        error: function (xhr, status, error) {
            //console.log("error: " + error);
        }
    });
}

$(document).on('click', '.color-type a, .direction a', function () {
    //ChangeKeyboardLightingEffect();
    SaveEverestLightingEffect(false);
});


$(document).on('change', '#Bsyncprofile, #Bsyncdevice', function () {
    //$('#Bsyncprofile').change(function () {
    SaveEverestLightingEffect(false);
});


$(document).on('blur', '#dc_single, #dc_dual1, #dc_dual2', function () {
    //ChangeKeyboardLightingEffect();
    //console.log('called from blur');
    //setTimeout(SaveEverestLightingEffect, 500, false);
    //SaveEverestLightingEffect(false);
});



function ChangeKeyboardLightingEffect() {

    everestCustomLighting();
    //StopSyncEffectTimer();
    var effectName = $('#frmEverest input[name="EffectName"]').val();
    var selectedcustomeffect = $('#frmEverest #SelectedCustomEffect').val();
    //reset the key selection
    if (effectName === "Custom") {
        //ResetUserDragSelection();
    }
    else {
        ResetUserDragSelection();
    }
    ChangeHoverEffectonKeyboard(effectName);
    if (effectName === "Custom" && selectedcustomeffect === "Static") {

        //ChangeSyncColorFlag(false);

        //Hide the MMd doc for custom only
        $("#e_lighting_t #dvkeyboardDispalyDial").hide();

        //hide the sarrounding led
        $('#e_lighting_t #dvkeyboardLeftContent .led_lights_top').show();
        $('#e_lighting_t #dvkeyboardLeftContent .led_lights_bottom').show();
        $('#e_lighting_t #dvkeyboardLeftContent .led_lights_left').show();
        $('#e_lighting_t #dvkeyboardLeftContent .led_lights_right').show();

        $('#e_lighting_t #dvkeyboardRightContent .led_lights_top').show();
        $('#e_lighting_t #dvkeyboardRightContent .led_lights_bottom').show();
        $('#e_lighting_t #dvkeyboardRightContent .led_lights_left').show();
        $('#e_lighting_t #dvkeyboardRightContent .led_lights_right').show();

        //var customcolors = $.parseJSON(($("#frmEverest #CustomLightings").val()).replace(/&quot;/g, '"'));

        //customcolors.forEach(function (obj) {
        //    setCustomColor(obj.KeyCode, obj.ColorHex);
        //});


        //function setCustomColor(keyCode, hexColor) {
        //    var brightness = $('#EV_Brightness').val();
        //    var keySpan = $(".everestLighting .unique_keyboard span[data-matrixid='" + keyCode + "']");
        //    if (keySpan.length > 0) {
        //        var $keyitem = $(keySpan).parent().find("key");
        //        var colour = "";
        //        if (hexColor.includes("rgb")) {
        //            colour = extractRgb(hexColor);
        //        }
        //        else {
        //            colour = extractRgb(hexToRgbA(hexColor));
        //        }
        //        colour = "rgba(" + colour[0] + ", " + colour[1] + ", " + colour[2] + ", " + ((brightness / 102) - 0.2) + ")";
        //        $keyitem.css('background-color', colour);
        //    }
        //    else {
        //        keySpan = $(".everestLighting .unique_keyboard li[data-matrixid='" + keyCode + "']");
        //        if (keySpan.length > 0) {
        //            var colour = "";
        //            if (hexColor.includes("rgb")) {
        //                colour = extractRgb(hexColor);
        //            }
        //            else {
        //                colour = extractRgb(hexToRgbA(hexColor));
        //            }
        //            colour = "rgba(" + colour[0] + ", " + colour[1] + ", " + colour[2] + ", 1)";
        //            $(keySpan).find(".led_color").css('background-color', colour);
        //            //$(keySpan).find(".led_bdr").css('border-bottom', '2px solid ' + colour);
        //            customEverestLIColorBinding(keySpan, colour);
        //        }
        //    }
        //}

    }
    else {

        //reset the key color
        //$('.everestLighting .unique_keyboard key').css('background-color', "rgba(0, 0, 0, 0)");

        $('#e_lighting_t #dvkeyboardLeftContent .led_lights_top').hide();
        $('#e_lighting_t #dvkeyboardLeftContent .led_lights_bottom').hide();
        $('#e_lighting_t #dvkeyboardLeftContent .led_lights_left').hide();
        $('#e_lighting_t #dvkeyboardLeftContent .led_lights_right').hide();

        $('#e_lighting_t #dvkeyboardRightContent .led_lights_top').hide();
        $('#e_lighting_t #dvkeyboardRightContent .led_lights_bottom').hide();
        $('#e_lighting_t #dvkeyboardRightContent .led_lights_left').hide();
        $('#e_lighting_t #dvkeyboardRightContent .led_lights_right').hide();
    }

    if (effectName !== "Off") {
        if (effectName === "Static") {
            ChangeSyncColorFlag(false);
            var colour = $('#dc_single .colorpicker-circle-anchor__color').css("background-color");
            if (colour.includes("rgb")) {
                colour = extractRgb(colour);
            }
            else {
                colour = extractRgb(hexToRgbA(colour));
            }
            if (colour[0] == 0 && colour[1] == 0 && colour[2] == 0) {
                colour = $("#EverestLightingSingleColour").val();
                if (colour.includes("rgb")) {
                    colour = extractRgb(colour);
                }
                else {
                    colour = extractRgb(hexToRgbA(colour));
                }
            }
            var brightness = $('#EV_Brightness').val();
            colour = "rgba(" + colour[0] + ", " + colour[1] + ", " + colour[2] + ", " + ((brightness / 102) - 0.2) + ")";
            $('.everestLighting .unique_keyboard key').css('background-color', colour);
        }
        else {
            //StartSyncEffect(500);
            //GetAnimationFromHW();
            ChangeSyncColorFlag(true);
        }
    }
    else {
        //for off
        $('.everestLighting .unique_keyboard key').css('background-color', '');
        ChangeSyncColorFlag(false);
    }
}

function ChangeHoverEffectonKeyboard(effectName) {
    if (effectName === "Custom") {
        $('.everestLighting .unique_keyboard').addClass("hoverEffect");
        $(".everestLighting #dvMultiSelectKeyBoard").addClass("IsSelectable");

        var selectedcustomeffect = $('#frmEverest #SelectedCustomEffect').val();
        if (selectedcustomeffect === "Static") {
            $('.effcet-content').css('margin-top', '2rem');
            $('.everestLighting .ui-container').css({ "margin-left": "-19px" });
        }
        else {
            $('.effcet-content').css('margin-top', '1rem');
            $('.everestLighting .ui-container').css({ "margin-left": "0px" });
        }
    }
    else {
        $('.everestLighting .unique_keyboard').removeClass("hoverEffect");
        $(".everestLighting #dvMultiSelectKeyBoard").removeClass("IsSelectable");
        $('.everestLighting .unique_keyboard').css({ "margin-left": "" });
        $('.effcet-content').css('margin-top', '3rem');
    }
}

//Sync timer
var SyncTimer;

//start sysnc timer
//function StartSyncEffect(interval) {
//    try {

//        if ($("#pills-tab #everest_tab").hasClass("active") && $("#tab-everest #lighting_tab").hasClass("active")) {
//            //ipcRenderer.removeAllListeners('asynchronous-reply');
//            const { BrowserWindow } = require('electron').remote;
//            // Retrieve focused window
//            var theWindow = BrowserWindow.getFocusedWindow();
//            //console.log(theWindow.isMinimized());
//            SyncTimer = setInterval(function () { if (theWindow.isMinimized() == false) { ipcRenderer.send("async-msg", 'ping'); } }, interval);

//            ipcRenderer.on('asynchronous-reply', (event, arg) => {
//                if ($("#pills-tab #everest_tab").hasClass("active") && $("#tab-everest #lighting_tab").hasClass("active")) {
//                    //const message = `Asynchronous message reply: ${arg}`;
//                    if (arg != "0") {
//                        SetAllKeyColors(arg);
//                    }
//                    //console.log(arg[0].r);
//                }
//                else {
//                    StopSyncEffectTimer();
//                }
//            });
//        }
//    }
//    catch
//    {
//        console.log("Electron ex");
//    }
//}

//Reset timer
//function StopSyncEffectTimer() {
//    try {
//        //ipcRenderer.removeAllListeners('asynchronous-reply');
//        if (typeof (SyncTimer) !== "undefined") clearInterval(SyncTimer);
//    }
//    catch
//    {
//    }
//}

//sets the color code on all the keys
function SetAllKeyColors(arrColors) {

    var colors = arrColors;
    $.each(colors, function (i, val) {
        var red = val.r ? val.r++ : val.r = 0;
        var green = val.g ? val.g++ : val.g = 0;
        var blue = val.b ? val.b++ : val.b = 0;
        //console.log(red + " ," + green + " ," + blue);
        var colour = "rgba(" + red + ", " + green + ", " + blue + ", 0.5)";
        var keySpan = $(".everestLighting .unique_keyboard span[data-matrixId='" + i + "']");

        if (keySpan.length > 0) {//keyboard key color
            var $keyitem = keySpan.parent().find("key");
            $keyitem.css('background-color', colour);
        }
        else {//side panel led color
            keySpan = $(".everestLighting .unique_keyboard li[data-matrixid='" + i + "']");
            if (keySpan.length > 0) {
                $(keySpan).find(".led_color").css('background-color', colour);
                customEverestLIColorBinding(keySpan, colour);
            }
        }
    });
}

//const { ipcRenderer } = require("electron");

//Get all key colors from Hw
//function GetKeyColorsAsync() {
//    if ($("#pills-tab #everest_tab").hasClass("active") && $("#tab-everest #lighting_tab").hasClass("active")) {

//        ipcRenderer.removeAllListeners('asynchronous-reply');

//        ipcRenderer.send("async-msg", 'ping');

//        ipcRenderer.on('asynchronous-reply', (event, arg) => {
//            //const message = `Asynchronous message reply: ${arg}`;
//            if (arg != "0") {
//                SetAllKeyColors(arg);
//            }
//            //console.log(arg[0].r);
//        });
//    }
//}

function GetAnimationFromHW() {

    var getWebSocketMessagesFromeverest = function (onMessageReceived) {
        var scheme = document.location.protocol == "https:" ? "wss" : "ws";
        var url = `` + scheme + `://${location.host}/Everest/GetAnimationFromHW`
        //console.log('url is: ' + url);

        var webSocket = new WebSocket(url);

        webSocket.onmessage = onMessageReceived;
        webSocket.onclose = (event) => {
            webSocket = null;
        };
        //setInterval(function () {
        //    //console.log('it works' + new Date());
        //    if ($("#pills-tab #everest_tab").hasClass("active") && $("#tab-everest #lighting_tab").hasClass("active")) {
        //        var webSocket = new WebSocket(url);

        //        webSocket.onmessage = onMessageReceived;
        //    }
        //}, 300);
    };

    getWebSocketMessagesFromeverest(function (message) {
        if (message != null && message.data != null) {
            if (!document.hidden && $("#pills-tab #everest_tab").hasClass("active") && $("#tab-everest #lighting_tab").hasClass("active")) {
                var arrcolors = JSON.parse(message.data);
                SetAllKeyColors(arrcolors);
            }
        }

    });
}

function ChangeSyncColorFlag(Start) {
    $.post(
        "/everest/SyncColorFlagChanged?startSync=" + Start,
        function () {
        }
    );
}



//$(document).on('click', '.everestLighting .unique_keyboard span[data-id], a[data-id]', function (e) {
//    var KeyId;
//    if ($(e.target).is('img')) {
//        KeyId = $(e.target).parent().attr('data-id');
//    }
//    else {
//        KeyId = $(e.target).attr('data-id');
//    }

//    $('.everestLighting .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
//    var keySpan = $(".everestLighting .unique_keyboard span[data-id='" + KeyId + "']");
//    $(keySpan).attr('data-keyselectioncolor', 'selected');

//});

/////%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

// Everest Setting

//Gets the _Settings  partial view
function GetSettings() {
    $.ajax({
        type: "GET",
        url: 'Everest/GetSetting',
        //data: { "ProfileId": "ProfileId" },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $('#e_settings_t').empty();
                $('#e_settings_t').html(result);
            }

        },
        error: function (xhr, status, error) {
            console.log("error: " + error);
            stopAjaxLoader();
        },
        beforeSend: function () {
            startAjaxLoader();
        },
        complete: function () {
            stopAjaxLoader();
        }
    });
}

/////%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

// Everest Display Dial

//Gets the _DisplayDial  partial view
function GetDisplayDial() {
    checkMinFirmwareForSpecificDevice('Everest');
    $.ajax({
        type: "GET",
        url: 'Everest/GetDisplayDial',
        //data: { "ProfileId": "ProfileId" },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $('#e_display_t').empty();
                $('#e_display_t').html(result);
            }
        },
        error: function (xhr, status, error) {
            //console.log("error: " + error);
            stopAjaxLoader();
        },
        beforeSend: function () {
            startAjaxLoader();
        },
        complete: function () {
            stopAjaxLoader();
        }
    });
}

/////%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

// Everest Keybinding-Start

function DeleteEverestKeyBinding(id) {
    var KeyId = id;
    $.ajax({
        type: "GET",
        url: "Everest/DeleteEverestKeyBinding",
        data: { "KeyId": KeyId },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $("#dv_Everest_DeleteKeyBinding .modal").modal('hide');
                $('body').removeClass('modal-open');
                $('.modal-backdrop').remove();
                GetAllKeyboardBinding();

            }
        },
        error: function (xhr, status, error) {

        }
    });
}


function SetEverestBindedKeyColor() {

    $('.everestKeybinding .ev_keybinding_tab a').each(function () {
        var $keyTab = $(this);
        var keyId = $keyTab.attr('data-keyid');

        //selects the keyboard key

        var $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='" + keyId + "']");
        if ($keySpan.length == 0) {
            $keySpan = $(".everestKeybinding .unique_keyboard a[data-id='" + keyId + "']");
        }

        if ($keyTab.attr('data-keyassigned').toLowerCase() == ("True").toLowerCase()) {
            if ($keyTab.attr('data-function') == 'Default') {
                //$keySpan.attr('data-keycolor', 'gery');
            } else if ($keyTab.attr('data-function') == 'Disable') {
                $keySpan.attr('data-keycolor', 'red');
            } else {
                $keySpan.attr('data-keycolor', 'blue');
            }
        } else {
            $keySpan.attr('data-keycolor', '');
        }

        if ($keyTab.attr('data-touchkey').toLowerCase() == ("True").toLowerCase()) {
            if ($keyTab.attr('data-keyimage') != "" && $keyTab.attr('data-keyimage') != null) {
                $keySpan.find('img').attr('src', $keyTab.attr('data-keyimage'));
            }
            else {
                if (keyId == 257) {
                    $keySpan.find('img').attr('src', "/images/default-profile/2_dlogo.png");
                }
                else if (keyId == 258) {
                    $keySpan.find('img').attr('src', "/images/default-profile/4_explorer.png");
                }
                else if (keyId == 259) {
                    $keySpan.find('img').attr('src', "/images/default-profile/6_sleep.png");
                }
                else if (keyId == 260) {
                    $keySpan.find('img').attr('src', "/images/default-profile/3_electic.png");
                }
            }
        }
    });
}

function GetAllKeyboardBinding() {
    $.ajax({
        type: "GET",
        url: 'Everest/GetAllKeyboardBinding',
        async: false,
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $('.everestKeybinding .sidebar_mini').empty();
                $('.everestKeybinding .sidebar_mini').html(result);
                //setTimeout(function () { SetEverestBindedKeyColor(); }, 2000);
                SetEverestBindedKeyColor();
                //var linkKey = $('.everestKeybinding .ev_keybinding_tab a')[0];
                //$(linkKey).trigger('click');

                $('.everestKeybinding .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
                $('.everestKeybinding .unique_keyboard a[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
                //GetSelectedKeyboardBinding(0);
                $('.everestKeybinding .everest_kb_edit').empty();
                LoadKeyboard();
                //$('.everestKeybinding .everest_kb_edit').html(null);;

            }
        },
        error: function (xhr, status, error) {
            stopAjaxLoader();
        },
        beforeSend: function () {
            startAjaxLoader();
        },
        complete: function () {
            stopAjaxLoader();
        }
    });
}

function LoadKeyboard() {
    var languageCode = $('.everestKeybinding #KeyboardLayout').val();
    $(".everestKeybinding #keyboard_english").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_french").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_german").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_italian").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_norwegian").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_spanish").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_EnglishUK").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_hibru").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_kr").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_portuges").addClass('d-none').hide();
    
    if (languageCode == "French") {
        $(".everestKeybinding #keyboard_french").removeClass('d-none').show();
    }
    else if (languageCode == "German") {
        $(".everestKeybinding #keyboard_german").removeClass('d-none').show();
    }
    else if (languageCode == "Italian") {
        $(".everestKeybinding #keyboard_italian").removeClass('d-none').show();
    }
    else if (languageCode == "Nordic") {
        $(".everestKeybinding #keyboard_norwegian").removeClass('d-none').show();
    }
    else if (languageCode == "Spanish") {
        $(".everestKeybinding #keyboard_spanish").removeClass('d-none').show();
    }
    else if (languageCode == "UK") {
        $(".everestKeybinding #keyboard_EnglishUK").removeClass('d-none').show();
    }
    else if (languageCode == "Hebrew") {
        $(".everestKeybinding #keyboard_hibru").removeClass('d-none').show();
    }
    else if (languageCode == "Korean") {
        $(".everestKeybinding #keyboard_kr").removeClass('d-none').show();
    }
    else if (languageCode == "Portugues") {
        $(".everestKeybinding #keyboard_portuges").removeClass('d-none').show();
    }
    else {
        $(".everestKeybinding #keyboard_english").removeClass('d-none').show();
    }

}

function GetSelectedKeyboardBinding(id) {
    LoadKeyboardForMultiAction(false);
    var selectedKeyid = $("#frmEverest_KeyBinding #KeyId").val();
    var functionval = $('#frmEverest_KeyBinding #cmb_everest_kb_FunctionValue').val();
    var functionType = $('#frmEverest_KeyBinding #cmb_everest_kb_FunctionType').val();
    if (selectedKeyid == -1) {
        $("#frmEverest_KeyBinding #KeyId").val(id);
        //$.ajaxSetup({ async: false });
        SaveEverestKeyBinding();
        //$.ajaxSetup({ async: true });
    }

    var KeyId = id;
    $.ajax({
        type: "GET",
        url: "Everest/GetSelectedKeyboardBinding",
        data: { "KeyId": KeyId },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $('.everestKeybinding .everest_kb_edit').empty();
                $('.everestKeybinding .everest_kb_edit').html(result);
                $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                $("#dv_everest_kb_Sub_FunctionValue .m_detail_title").text('');
                $('.everestKeybinding .ev_keybinding_tab a').each(function () {

                    var $keyTab = $(this);
                    var keyId = $keyTab.attr('data-keyid');

                    if ($keyTab.attr('data-function') == 'Default') {
                        $('.everestKeybinding .ev_keybinding_tab a[data-keyid="' + keyId + '"]').css('display', 'none');
                    }
                });
                var $currentTab = $('.everestKeybinding .ev_keybinding_tab a[data-keyid="' + KeyId + '"]');
                $currentTab.css('display', '');

                if (selectedKeyid == -1) {
                    $currentTab.attr('data-keyassigned', true);
                    $currentTab.attr('data-function', functionType);
                    var spanFuntype = $('.everestKeybinding .key-tabs a.active').find('span.key_title');
                    spanFuntype.text(functionval);
                }

                //$(".everestKeybinding #dv_everest_kb_ONPressRelease a").removeClass('active');
                //$(".everestKeybinding #dv_everest_kb_ONPressRelease a[data-on='" + $('#frmEverest_KeyBinding #OnPressRelease').val() + "']").addClass('active');

                //selects the keyboard key      
                $('.everestKeybinding .unique_keyboard a[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
                $('.everestKeybinding .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
                var keySpan;
                if (KeyId == 177 || KeyId == 176 || KeyId == 179 || KeyId == 173 || KeyId == 262 || KeyId == 263) {
                    keySpan = $(".everestKeybinding .unique_keyboard a[data-id='" + id + "']");
                    $(keySpan).attr('data-keyselectioncolor', 'selected');                    
                }
                else {
                    keySpan = $(".everestKeybinding .unique_keyboard span[data-id='" + id + "']");
                    $(keySpan).attr('data-keyselectioncolor', 'selected');
                }

                //Show hide delete button.
                if (KeyId != 0 && $('#frmEverest_KeyBinding #FunctionValue').val() != '')
                    $(".everestKeybinding #btnDeleteEverestKeyBinding").css('display', 'block');
                else
                    $(".everestKeybinding #btnDeleteEverestKeyBinding").css('display', 'none');

                if ($('#frmEverest_KeyBinding #IsTouchKey').val() == "True" && $('#frmEverest_KeyBinding #base64Image').val() == "") {
                    var currentKeyImg = $(keySpan).find('img').attr('src');
                    $('#frmEverest_KeyBinding #touchKeyImg').attr('src', currentKeyImg);
                    $('#frmEverest_KeyBinding #touchKeyImg').attr('alt', currentKeyImg);
                }

                //show hide the image option
                if (KeyId == 257 || KeyId == 258 || KeyId == 259 || KeyId == 260) {
                    if ($(".ddlCustomeWidth").hasClass('col-lg-4')) {
                        $(".ddlCustomeWidth").removeClass('col-lg-4');
                    }
                    $(".ddlCustomeWidth").addClass('col-lg-3');
                    //if ($(".ddlSecCustomeWidth").hasClass('col-lg-5')) {
                    //    $(".ddlSecCustomeWidth").removeClass('col-lg-5');
                    //}
                    //$(".ddlSecCustomeWidth").addClass('col-lg-3');
                    $("#frmEverest_KeyBinding #dv_everest_kb_ProfileImg").show();
                } else {
                    if ($(".ddlCustomeWidth").hasClass('col-lg-3')) {
                        $(".ddlCustomeWidth").removeClass('col-lg-3');
                    }
                    $(".ddlCustomeWidth").addClass('col-lg-4');
                    //if ($(".ddlSecCustomeWidth").hasClass('col-lg-4')) {
                    //    $(".ddlSecCustomeWidth").removeClass('col-lg-4');
                    //}
                    //$(".ddlSecCustomeWidth").addClass('col-lg-4');
                    $("#frmEverest_KeyBinding #dv_everest_kb_ProfileImg").hide();
                }

            }
        },
        error: function (xhr, status, error) {
        }
    });
}


$(document).on('click', '.everestKeybinding .unique_keyboard span[data-id], a[data-id]', function (e) {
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
    $(".everestKeybinding .ev_keybinding_tab a[data-keyid='" + KeyId + "']").trigger('click');
});


//Everest Keybinding-End


// Custom Everest Lighting Mode Start
//https://cdpn.io/Mobius1/debug/qRxaqQ
//https://mobius1.github.io/Selectable/api/methods/enable.html
var selectable = null;
function everestCustomLighting() {
    var effectName = $('#frmEverest input[name="EffectName"]').val();
    var languageCode = $('#KeyboardLayout').val();
    //reset the object if layout is changed
    if (selectable != null) {
        if (effectName.toLowerCase() == 'custom') {
            if (selectable.container.getAttribute("data-language") != languageCode) {
                selectable.disable();
                selectable = null;
            }
        }
    }

    if (selectable != null) {
        if (effectName.toLowerCase() == 'custom') {
            selectable.enable();
        }
        else {
            selectable.disable();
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


    if (languageCode == "French") {
        container = document.getElementById("fr_dvMultiSelectKeyBoardContainer");
    }
    else if (languageCode == "German") {
        container = document.getElementById("de_dvMultiSelectKeyBoardContainer");
    }
    else if (languageCode == "Italian") {
        container = document.getElementById("it_dvMultiSelectKeyBoardContainer");
    }
    else if (languageCode == "Nordic") {
        container = document.getElementById("nr_dvMultiSelectKeyBoardContainer");
    }
    else if (languageCode == "Spanish") {
        container = document.getElementById("es_dvMultiSelectKeyBoardContainer");
    }
    else if (languageCode == "UK") {
        container = document.getElementById("uk_dvMultiSelectKeyBoardContainer");
    }
    else if (languageCode == "Hebrew") {
        container = document.getElementById("he_dvMultiSelectKeyBoardContainer");
    }
    else if (languageCode == "Korean") {
        container = document.getElementById("ko_dvMultiSelectKeyBoardContainer");
    }
    else if (languageCode == "Portugues") {
        container = document.getElementById("pt_dvMultiSelectKeyBoardContainer");
    }
    else {
        container = document.getElementById("dvMultiSelectKeyBoardContainer");
    }

    //var container = document.getElementById("dvMultiSelectKeyBoardContainer");
    var rect = container.getBoundingClientRect();
    //var boxes = [].slice.call(container.getElementsByClassName("box"));
    var filter = "selectable";
    /* INIT SELECTABLE */

    selectable = new Selectable({
        filter: ".keylight-1",
        appendTo: container,
        autoScroll: {
            increment: 15,
            threshold: 0
        },

        lasso: {
            border:"3px dotted",
            borderColor: "rgba(0, 68, 255, 1)",
            backgroundColor: "rgba(0, 68, 255, 0.5)"
        }
    });

    selectable.on("end", function (e, selected, unselected) {

        if (effectName !== "Custom") {
            return;
        }
        //reset selection
        ResetUserDragSelection();

        $.each(selected, function (key, value) {
            //var colour = extractRgb($("#EverestLightingSingleColour").css("background-color"));
            ////colour = "rgba(" + colour[0] + ", " + colour[1] + ", " + colour[2] + ", 1)";
            if (value.node.localName == "li") {
                //colour = "rgba(" + colour[0] + ", " + colour[1] + ", " + colour[2] + ", 1)";
                $(value.node).attr('data-keyselectioncolor', 'selected');
                //$(value.node).find(".led_color").css('background-color', colour);
                ////$(value.node).find(".led_bdr").css('border-bottom', '2px solid ' + colour);
                //customEverestLIColorBinding(value.node, colour);

            }
            else {
                //colour = "rgba(" + colour[0] + ", " + colour[1] + ", " + colour[2] + ", 0.5)";
                //$(value.node).find("span").css("background-color", $("#tab-everest #everest-custom .colorpicker-circle-anchor__color").css("background-color"));
                var keySpan = $(value.node).find("span[data-id]");
                $(keySpan).attr('data-keyselectioncolor', 'selected');
                //var $keyitem = $(keySpan).parent().find("key");

                //$keyitem.css('background-color', colour);
            }
        });

        var MatrixIds = getSelectedKeyIds();

        if (MatrixIds !== "") {
            SaveEverestLightingEffect(false, MatrixIds);
        }
        //console.log(MatrixIds);
    });


}

//Return selected matrix ids
function getSelectedKeyIds() {
    var MatrixIds = $('.everestLighting .unique_keyboard span[data-keyselectioncolor="selected"],.everestLighting .unique_keyboard li[data-keyselectioncolor="selected"]').map(function () {
        return $(this).attr("data-matrixId");
    }).get().join();

    return MatrixIds;
}

//reset selection
function ResetUserDragSelection() {
    $('.everestLighting .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
    $('.setBordercolrEffect li[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
}

function customEverestLIColorBinding(lielement, colour) {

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


function extractRgb(css) {
    return css.match(/[0-9.]+/gi)
}

function hexToRgbA(hex) {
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
function runProgramKeyBindingEverest() {
    const { ipcRenderer } = require("electron");
    ipcRenderer.send("select-ev-run-program");
    //try {
    //    startAjaxLoader();

    //    let options = {
    //        //Placeholder 1
    //        title: "Run Program",

    //        //Placeholder 4
    //        buttonLabel: "Save",

    //        //Placeholder 3
    //        filters: [
    //            { name: 'All Files', extensions: ['*'] },
    //        ],
    //        properties: ['openFile']
    //    }
    //    showOpenDialog_returnFilePath(options).then(path => {
    //        if (path != undefined && path != "") {
    //            $('#EverestFunctionValueExe').val(path);
    //            $('#spanEverestFunctionValueExe').text(path);
    //            SaveEverestKeyBinding();
    //        }
    //    });

    //} catch (e) {
    //    console.log(e);
    //}
    //finally {
    //    stopAjaxLoader();
    //}
}

////// Common everest image Edit Modal script
function GetAllImageByTypeForEverest(type) {
    var url = 'Profile/GetAllImageByType?type=' + type;
    CallMethodGETAsyncWithoutSpinner(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $("#everestdefaultImagesList").empty();
                if (result.data.length > 0) {
                    for (const item of result.data) {
                        $("#everestdefaultImagesList").append('<li><a href="#!"><img src="' + item.base64Image + '" alt="' + item.imagePath + '" onclick="setImageEditImage(this, true)">&nbsp; </a></li>');
                    }
                }

            }
        },
        function (result, status, xhr) {
        },
    )
}

function openFolderKeyBindingEverest() {
    const { ipcRenderer } = require("electron");
    ipcRenderer.send("select-ev-open-folder");
    //try {
    //    startAjaxLoader();

    //    let options = {
    //        title: "Open Folder",

    //        //Placeholder 4
    //        buttonLabel: "Save",

    //        properties: ['openDirectory']
    //    }
    //    showOpenDialog_returnFilePath(options).then(path => {
    //        if (path != undefined && path != "") {
    //            $('#everestFunctionValueOpenFolder').val(path);
    //            $('#spaneverestFunctionValueOpenFolder').text(path);
    //            SaveEverestKeyBinding();
    //        }
    //    });

    //} catch (e) {
    //    console.log(e);
    //}
    //finally {
    //    stopAjaxLoader();
    //}
}

function BrowseImageForDisplayDialOrKeyBinding() {
    const { ipcRenderer } = require("electron");
    ipcRenderer.send("select-everest-image");
}


function SetSpotifyImageForKeyBindingForEverestMax(obj) {
    var keyid = $(".ev_keybinding_tab a.active").attr("data-keyid");
    keyid = parseInt(keyid);
    if (obj && obj.KeyId > 0) {
        if (obj.KeyId == keyid) {
            if (obj.ImageFilePath && obj.base64Image) {
                $("#frmEverest_KeyBinding #ImageFilePath").val(obj.ImageFilePath);
                $("#frmEverest_KeyBinding #base64Image").val(obj.base64Image);
                var $keySpan;
                if (obj.KeyId == 257) {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='257']");
                }
                else if (obj.KeyId == 258) {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='258']");
                }
                else if (obj.KeyId == 259) {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='259']");
                }
                else if (obj.KeyId == 260) {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='260']");
                }
                $keySpan.find('img').attr('src', obj.base64Image);
                $("#frmEverest_KeyBinding #touchKeyImg").attr('src', obj.base64Image).attr('alt', obj.ImageFilePath);
            }
        }
        else {
            if (obj.ImageFilePath && obj.base64Image) {
                var $keySpan;
                if (obj.KeyId == 257) {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='257']");
                }
                else if (obj.KeyId == 258) {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='258']");
                }
                else if (obj.KeyId == 259) {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='259']");
                }
                else if (obj.KeyId == 260) {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='260']");
                }
                $keySpan.find('img').attr('src', obj.base64Image);
            }
        }
    }
}

// hotkey switch
function EverestOpenKeyboardShorcut2() {
    $('#frmEverest_KeyBinding #dv_everest_kb_KeyBoardShorcut2 #ShortcutPopupEV2').show();
    GetFNLayerBinding2();
}

function GetFNLayerBinding2() {
    var functionType = "Keyboard Function";
    if ($("#cmb_everest_kb_FunctionType").val() == "Hotkey Switch") {
        functionType = "Hotkey Switch";
    }
    $.ajax({
        type: "GET",
        url: "Everest/GetEverestFunctionTypeValues",
        data: { "functionType": functionType },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                $("#cmb_EV_Fn_Shortcut2").empty();
                $.each(result, function () {
                    var transFunctionValue = this.functionValue;
                    if (this.functionValueTranslable != null && this.functionValueTranslable != '' && this.functionValueTranslable != undefined)
                        transFunctionValue = this.functionValueTranslable;
                    $("#cmb_EV_Fn_Shortcut2").append('<option value="' + this.functionValue + '" data-content="' + this.functionImage + ' ' + transFunctionValue + '">' + this.functionValue + '</option>');
                });
                $("#cmb_EV_Fn_Shortcut2").selectpicker("refresh");

                $('select[id=cmb_EV_Fn_Shortcut2]').val($("#frmEverest_KeyBinding #lblKeyboardShortcut2").text());
                $('#cmb_EV_Fn_Shortcut2').selectpicker('refresh');

                var cmbFNValue = $("#cmb_EV_Fn_Shortcut2").val();
                if (cmbFNValue == null || cmbFNValue == "") {
                    IsEverestFNValuecalled2 = false;
                    //$('select[id=cmb_everest_Fn_Shortcut]').val(getMessageByKey('selectkeyboardFN'));
                    $('select[id=cmb_EV_Fn_Shortcut2]').prop("selectedIndex", 0).change();
                    //$('#cmb_everest_Fn_Shortcut').selectpicker('refresh');
                    IsEverestFNValuecalled2 = true;
                }
                else {
                    $('#frmEverest_KeyBinding #txtEVKeyboardKey2').val('');
                }

            }
        },
        error: function (xhr, status, error) {
        }
    });
}

var IsEverestFNValuecalled2 = true;
function ChangeEverestFNValue2(element) {
    if (IsEverestFNValuecalled2) {
        clearcheckboxandtextboxforKBSortcut2();
        var functionValue = $(element).val();
        if (functionValue == "Select Keyboard Function") {
            $("#frmEverest_KeyBinding #lblKeyboardShortcut2").text(getMessageByKey('selectkeyboard'));
            $('#frmEverest_KeyBinding #txtEVKeyboardKey2').val('');
        }
        else {
            $("#frmEverest_KeyBinding #lblKeyboardShortcut2").text(functionValue);
        }
        SaveEverestKeyBinding();
    }
}

function EverestCloseKeyboardShorcut2() {
    $('#dv_everest_kb_KeyBoardShorcut2 #ShortcutPopupEV2').hide();
}

function EverestKeyboardKeyEnter2(e) {
    if (e.keyCode == 13) {
        EverestCloseKeyboardShorcut2();
        return false;
    }
}

function EverestKBShortcutKeyDown2(e) {
    clearFNSelectforKBSortcut2();
    $("#frmEverest_KeyBinding #shortcutkeycode").val(e.keyCode);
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
        EverestCreateKeyBoardShortcutLabel2();
        //$(e.target).val('');
        e.stopPropagation();
        return true;
    }
    return false
}

//Only for PrtScreen
function EverestKBShortcutKeyUP2(e) {

    $("#frmEverest_KeyBinding #shortcutkeycode").val(e.keyCode);
    //console.log("keyCode: " + e.keyCode);
    if (e.keyCode == 44) {
        if (!e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey && e.key != "ContextMenu") {
            $(e.target).val(e.key);
            EverestCreateKeyBoardShortcutLabel2();
            //$(e.target).val('');
            e.stopPropagation();
            return true;
        }
    }
    return false
}

function clearcheckboxandtextboxforKBSortcut2() {
    $('#frmEverest_KeyBinding #txtEVKeyboardKey2').val('');
    $('#frmEverest_KeyBinding #ShortcutPopupEV2 input[type="checkbox"]').prop('checked', false);
}

function clearFNSelectforKBSortcut2() {
    $('#cmb_EV_Fn_Shortcut2').val('Select Keyboard Function');
    $('#cmb_EV_Fn_Shortcut2').selectpicker('refresh');
    $('#frmEverest_KeyBinding #txtEVKeyboardKey2').val('');
    EverestCreateKeyBoardShortcutLabel2();
    return false;
}

function EverestApplyKeyboardKey2(e) {
    EverestCreateKeyBoardShortcutLabel2()
}

function EverestCaptureKeyboardShortcutCheckBox2(e) {
    clearFNSelectforKBSortcut2();
    var str = e.nextElementSibling.textContent;
    EverestCreateKeyBoardShortcutLabel2();
    if ($(e).is(':checked') == false) {
        $(e).blur();
    }
    return false;
}

function EverestCreateKeyBoardShortcutLabel2() {
    var CTRL = '', SHIFT = '', ALT = '', WIN = '';

    if ($("#frmEverest_KeyBinding #ctrl_ks_EV2")[0].checked) CTRL = ' CTRL +';
    if ($("#frmEverest_KeyBinding #shift_ks_EV2")[0].checked) SHIFT = ' SHIFT +';
    if ($("#frmEverest_KeyBinding #alt_ks_EV2")[0].checked) ALT = ' ALT +';
    if ($("#frmEverest_KeyBinding #win_ks_EV2")[0].checked) WIN = ' WIN +';

    var key = $("#frmEverest_KeyBinding #txtEVKeyboardKey2").val().toUpperCase();
    var controlKey = (CTRL + SHIFT + ALT + WIN).trim();

    if (key == '' && controlKey == '') {
        $("#frmEverest_KeyBinding #lblKeyboardShortcut2").text(getMessageByKey("selectkeyboard"));
    } else {
        if (key != '' && controlKey != '') {
            $("#frmEverest_KeyBinding #lblKeyboardShortcut2").text(controlKey.slice(0, -1) + " + " + key);
            $('.everestKeybinding .key-tabs a.active').find('span.key_title').text(controlKey.slice(0, -1) + " + " + key);
        } else if (controlKey != '') {
            $("#frmEverest_KeyBinding #lblKeyboardShortcut2").text(controlKey.slice(0, -1));
            $('.everestKeybinding .key-tabs a.active').find('span.key_title').text(controlKey.slice(0, -1));
        }
        else {
            $("#frmEverest_KeyBinding #lblKeyboardShortcut2").text(key);
            $('.everestKeybinding .key-tabs a.active').find('span.key_title').text(key);
        }
    }
    SaveEverestKeyBinding();
}

//Multi Action

function checkIsMultiActionIsSelectedEverest() {
    if ($('#cmb_everest_kb_FunctionType').val() == 'Multi Action') {
        return true;
    } else {
        return false;
    }

}

function ChangeEverestMultiActionFunctionType(element, isSaveFunctionCall) {
    $("#dv_everest_multiaction_delay").hide();
    $("#dv_multiaction_everest").hide();
    //$("#dv_multiaction_btnadd_everest").hide();
    $("#dv_everest_kb_Sub_FunctionType").css('display', 'none');
    $("#dv_everest_MacroEdit").css('display', 'none');
    $("#dv_everest_Zoom_tooltip").css('display', 'none');
    $("#spanEverestTwitchMessageValidator").hide();
    $("#spanEverestTwitchStreamGameValidator").hide();
    $(".twitchSubFunctionDuration").hide();
    $(".twitchSubFunctionMessage").hide();
    $(".twitchSubFunctionStream").hide();
    $(".youtubeEverestSubFunctionMessage").hide();

    $(".everestSpotifySubFunctionDevice").hide();
    $(".everestSpotifySubFunctionFormat").hide();
    $(".everestSpotifySubFunctionSongInfo").hide();
    $(".everestSpotifySubFunctionPlaylist").hide();
    $(".everestSpotifySubFunctionPlaylist1").hide();
    $(".everestSpotifyPlayURI").hide();
    $(".everestSpotifyVolume").hide();
    $(".everestSpotifySubFunctionCheckbox").hide();
    //$("#dv_everest_multi_action").css('display', 'none');
    var functionType = $(element).val();
    if (functionType == "Select Multi Action Function") {
        functionType = "";
    }
    var KeyId = $("#frmEverest_KeyBinding #KeyId").val();
    KeyId = parseInt(KeyId);
    
    if (functionType == "OBS") {
        $('#obsEVdivwidth').css('display', 'block');
        ValidateExistingOBSConnection();
    }
    else if (functionType == "Multi Action") {
        $("#dv_multiaction_everest").show();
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
        $('#obsEVdivwidth').css('display', 'block');
        $("#dv_mak_kb_FunctionValue_OBS").hide();
        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume").hide();
        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume").hide();
    }
    if (functionType != "Keyboard Shortcuts") {
        $('#frmEverest_KeyBinding #ShortcutPopup input:checkbox').prop('checked', false);
        $('#txtEVKeyboardKey').val('');
        $("#frmEverest_KeyBinding #lblKeyboardShortcut").text(getMessageByKey("selectkeyboard"));
    }

    $.ajax({
        type: "GET",
        url: "Everest/GetEverestFunctionTypeValues",
        //url: '@Url.Action("GetEverestFunctionTypeValues", "Everest")',
        data: { "functionType": functionType },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                if (functionType == null || functionType == '' || functionType == undefined) {
                    $("#dv_everest_kb_FunctionValue .m_detail_title").text('');
                    $("#dv_everest_kb_FunctionValue").css('display', 'none');
                    //$("#dv_everest_kb_ONPressRelease").css('display', 'none');
                    $("#dv_everest_kb_OpenFolder").css('display', 'none');
                    $("#dv_everest_kb_RunProgram").css('display', 'none');
                    $("#dv_everest_kb_KeyBoardShorcut").css('display', 'none');
                    $("#dv_everest_kb_KeyBoardShorcut2").css('display', 'none');
                    $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                    $("#dv_everest_kb_Sub_FunctionValue .m_detail_title").text('');
                    //$("#dv_everest_multi_action").css('display', 'none');
                }
                else {
                    if (functionType == "Delay") {
                        $("#dv_everest_kb_KeyBoardShorcut").css('display', 'none');
                        $("#dv_everest_kb_KeyBoardShorcut2").css('display', 'none');
                        $("#dv_everest_kb_FunctionValue").css('display', 'none');
                        $("#dv_everest_kb_RunProgram").css('display', 'none');
                        $("#dv_everest_kb_OpenFolder").css('display', 'none');
                        $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                        $("#dv_everest_CustomURLEdit").hide();
                        $("#dv_everest_multiaction_delay").show();
                        $('#txtDelay_everest').val('');
                        $('#spanEverestDelayValidator').hide();
                        if (!isSaveFunctionCall) {
                            var objData = getMultiActionFunctionValueObjEverest();
                            if ('FunctionValue' in objData) {
                                $('#txtDelay_everest').val(objData['FunctionValue']);
                            }
                        }
                    }
                    else {

                        $("#cmb_everest_kb_FunctionValue").empty();
                        $.each(result, function () {
                            var transFunctionValue = this.functionValue;
                            if (this.functionValueTranslable != null && this.functionValueTranslable != '' && this.functionValueTranslable != undefined)
                                transFunctionValue = this.functionValueTranslable;
                            $("#cmb_everest_kb_FunctionValue").append('<option data-macroid="' + this.macroId + '" value="' + this.functionValue + '" data-content="' + this.functionImage + ' ' + transFunctionValue + '" data-displayPadKeyImage="' + this.displayPadKeyImage + '" data-displayPadKeySecondImage="' + this.displayPadKeySecondImage + '">' + this.functionValue + '</option>');
                        });
                        //$("#cmb_mak_kb_FunctionValue").data('header', 'New Macro');
                        $("#cmb_everest_kb_FunctionValue").selectpicker("refresh");

                        if (functionType == 'Default' || functionType == 'Disable') {
                            $("#dv_everest_kb_FunctionValue .m_detail_title").text('');
                            $("#dv_everest_kb_FunctionValue").css('display', 'none');
                            //$("#dv_everest_kb_ONPressRelease").css('display', 'none');
                            $("#dv_everest_kb_OpenFolder").css('display', 'none');
                            $("#dv_everest_kb_RunProgram").css('display', 'none');
                            $("#dv_everest_kb_KeyBoardShorcut").css('display', 'none');
                            $("#dv_everest_kb_KeyBoardShorcut2").css('display', 'none');
                            $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                            $("#dv_everest_kb_Sub_FunctionValue .m_detail_title").text('');
                            //$("#dv_everest_multi_action").css('display', 'none');
                        }
                        else {
                            var transValue = getTranlableTextfromKeyBindingDDL($('#cmb_everest_multi_action option:selected').attr("data-content"));
                            //transValue = transValue.substr(transValue.indexOf(">") + 1).replace('</option>', '').trim()
                            if (transValue != null && transValue != '' && transValue != undefined)
                                $("#dv_everest_kb_FunctionValue .m_detail_title").text(transValue);
                            else
                                $("#dv_everest_kb_FunctionValue .m_detail_title").text(functionType);


                            //$("#dv_everest_kb_FunctionValue .m_detail_title").text(getMessageByKey(functionType));
                            if (functionType == 'Run Program') {
                                $("#dv_everest_kb_RunProgram").css('display', 'block');
                                $("#dv_everest_kb_OpenFolder").css('display', 'none');
                                $("#dv_everest_kb_KeyBoardShorcut").css('display', 'none');
                                $("#dv_everest_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#dv_everest_kb_FunctionValue").css('display', 'none');
                                $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                                if (isSaveFunctionCall) {
                                    $("#frmEverest_KeyBinding #spanEverestFunctionValueExe").text("");
                                    $("#frmEverest_KeyBinding #hdnFunctionValue").val("");
                                    //Fix the issue related to switching from the binded options
                                    $("#frmEverest_KeyBinding #EverestFunctionValueExe").val("");
                                }
                            }
                            else if (functionType.toLowerCase() == "run browser") {
                                $("#dv_everest_kb_RunProgram").css('display', 'none');
                                $("#dv_everest_kb_OpenFolder").css('display', 'none');
                                $("#dv_everest_kb_KeyBoardShorcut").css('display', 'none');
                                $("#dv_everest_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#dv_everest_kb_FunctionValue").css('display', 'none');
                                $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                                $("#dv_everest_CustomURLEdit").show();
                                $("#spanEverestRunBrowserValidator").hide();
                                $("#spanEverestRunBrowserURLValidator").hide();
                                $("#dv_everest_kb_OpenFolder").hide();
                                if (!isSaveFunctionCall) {
                                    var objData = getMultiActionFunctionValueObjEverest();
                                    if ('FunctionValue' in objData) {
                                        $('#txtEverestRunBrowser').val(objData['FunctionValue']);
                                    }
                                }
                            }
                            else if (functionType == 'Open Folder') {
                                $("#dv_everest_kb_RunProgram").css('display', 'none');
                                $("#dv_everest_kb_OpenFolder").css('display', 'block');
                                $("#dv_everest_kb_KeyBoardShorcut").css('display', 'none');
                                $("#dv_everest_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#dv_everest_kb_FunctionValue").css('display', 'none');
                                $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                                if (isSaveFunctionCall) {
                                    $("#spaneverestFunctionValueOpenFolder").text("");
                                    $("#hdneverestFunctionValueOpenFolder").val("");
                                    //Fix the issue related to switching from the binded options
                                    $("#everestFunctionValueOpenFolder").val("");
                                }
                                else {
                                    var objData = getMultiActionFunctionValueObjEverest();
                                    if ('FunctionValue' in objData) {
                                        var filename = objData['FunctionValue'].replace(/^.*[\\/]/, '');
                                        $("#hdneverestFunctionValueOpenFolder").val(objData['FunctionValue']);
                                        $('#everestFunctionValueOpenFolder').val(objData['FunctionValue']);
                                        $('#spaneverestFunctionValueOpenFolder').text(filename);
                                    }
                                }
                            }
                            else if (functionType == 'Keyboard Shortcuts') {
                                $("#dv_everest_kb_KeyBoardShorcut").css('display', 'block');
                                $("#dv_everest_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#spEVHotkeyTittle").css('display', 'none');
                                $("#spEVKSTittle").css('display', 'block');
                                $("#dv_everest_kb_FunctionValue").css('display', 'none');
                                $("#dv_everest_kb_RunProgram").css('display', 'none');
                                $("#dv_everest_kb_OpenFolder").css('display', 'none');
                                $("#dv_everest_kb_OpenFolder").css('display', 'none');
                                $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                                if (isSaveFunctionCall)
                                    $("#frmEverest_KeyBinding #lblKeyboardShortcut").text(getMessageByKey("selectkeyboard"));

                                if (!isSaveFunctionCall) {
                                    var objData = getMultiActionFunctionValueObjEverest();
                                    if ('FunctionValue' in objData) {
                                        var kbvalue = objData['FunctionValue'];
                                        $('#frmEverest_KeyBinding #lblKeyboardShortcut').text(kbvalue);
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
                                            $("#txtEVKeyboardKey").val('');
                                        }
                                        else {
                                            $("#txtEVKeyboardKey").val(last);
                                        }
                                    }
                                }
                            }
                            else {
                                $("#dv_everest_kb_FunctionValue").css('display', 'block');
                                $("#dv_everest_kb_RunProgram").css('display', 'none');
                                $("#dv_everest_kb_OpenFolder").css('display', 'none');
                                $("#dv_everest_kb_KeyBoardShorcut").css('display', 'none');
                                $("#dv_everest_kb_KeyBoardShorcut2").css('display', 'none');
                                $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');

                                if (!isSaveFunctionCall) {
                                    var objData = getMultiActionFunctionValueObjEverest();
                                    if ('FunctionType' in objData) {
                                        if (objData['FunctionType'] == "Spotify" || objData['FunctionType'] == "Youtube" || objData['FunctionType'] == "Twitch" || objData['FunctionType'] == "Adobe" || objData['FunctionType'] == "DaVinci" || objData['FunctionType'] == "OBS" || objData['FunctionType'] == "PC Info" || objData['FunctionType'] == "Clock") {
                                            if ('SubFunctionType' in objData) {
                                                $('select[id=cmb_everest_kb_FunctionValue]').val(objData['SubFunctionType']);
                                                $('#cmb_everest_kb_FunctionValue').selectpicker('refresh');
                                            }
                                            if (objData['FunctionType'] == "OBS" && objData['FunctionValue'] == "Set Current Scene") {
                                                if ('FunctionValue' in objData) {
                                                    $('select[id=cmb_everest_kb_Sub_FunctionValue]').val(objData['FunctionValue']);
                                                    $('#cmb_everest_kb_Sub_FunctionValue').selectpicker('refresh');
                                                }
                                            }
                                        } else {
                                            if ('SubFunctionType' in objData) {
                                                $('select[id=cmb_everest_kb_FunctionValue]').val(objData['SubFunctionType']);
                                                $('#cmb_everest_kb_FunctionValue').selectpicker('refresh');
                                            }
                                        }
                                        $('#cmb_everest_kb_FunctionValue').selectpicker('refresh');
                                        if (objData['FunctionType'] == "Run Macro") {
                                            $("#dv_everest_MacroEdit").css('display', 'block');
                                            var macroid = $('#cmb_everest_kb_FunctionValue option:selected').attr("data-macroid");
                                            $("#dv_everest_MacroEdit").attr('macroid', macroid);
                                        }
                                        if (functionType == "Zoom") {
                                            if (objData['SubFunctionType'] == "Alt + S" || objData['SubFunctionType'] == "Alt + Shift + S" || objData['SubFunctionType'] == "Alt + T") {
                                                $("#dv_everest_Zoom_tooltip").css('display', 'block');
                                                $("#spTooltipZoomMeeting_Control").css('display', 'block');
                                                $("#spTooltipZoomMeeting_Host").css('display', 'none');
                                            } else if (objData['SubFunctionType'] == "Alt + M") {
                                                $("#dv_everest_Zoom_tooltip").css('display', 'block');
                                                $("#spTooltipZoomMeeting_Control").css('display', 'none');
                                                $("#spTooltipZoomMeeting_Host").css('display', 'block');
                                            } else {
                                                $("#dv_everest_Zoom_tooltip").css('display', 'none');
                                            }
                                        } else {
                                            $("#dv_everest_Zoom_tooltip").css('display', 'none');
                                        }
                                    }
                                }
                                $('#cmb_everest_kb_FunctionValue').selectpicker('refresh');
                                var objData = getMultiActionFunctionValueObjEverest();
                                if ('FunctionType' in objData) {
                                    if ($('#frmEverest_KeyBinding #FunctionType').val() == "Twitch") {
                                        loadTwitchSectionBaseOnTwitchFunction(true);
                                    }
                                    if ($('#frmEverest_KeyBinding #FunctionType').val() == "Youtube") {
                                        loadYoutubeSectionBaseOnYoutubeFunctionForEverest(true);
                                    }
                                    if ($('#frmEverest_KeyBinding #FunctionType').val() == "Spotify") {
                                        loadSpotifySectionBaseOnSpotifyFunctionEverest(true);
                                    }
                                }
                            }
                            var functionValue = $('#frmEverest_KeyBinding #cmb_everest_kb_FunctionValue').val();
                            if ((functionType == "Adobe" || functionType == "DaVinci" || functionType == "OBS") && (functionValue.toLowerCase() != "select adobe tool" && functionValue.toLowerCase() != "select davinci tool" && functionValue.toLowerCase() != "select obs function")) {
                                GetEverestMultiActionSubFunctionTypeValueBiding(functionValue);
                            }
                            //$("#dv_everest_kb_ONPressRelease").css('display', 'block');
                        }
                        if (isSaveFunctionCall) {
                            SaveEverestMultiActionKeyBinding();
                        }

                        var functionValue = $('#frmEverest_KeyBinding #cmb_everest_kb_FunctionValue').val();
                        //if (functionType.toLowerCase() == "mouse" && functionValue != null && functionValue.toLowerCase() == "dpi sniper") {
                        //    $("#dv_mak_kb_FunctionValue_DPI_Snipper").show();
                        //}
                        //else {
                        //    $("#dv_mak_kb_FunctionValue_DPI_Snipper").hide();

                        //}
                        if (functionType.toLowerCase() == "run browser") {
                            $("#dv_everest_CustomURLEdit").show();
                            $("#spanEverestRunBrowserValidator").hide();
                            $("#spanEverestRunBrowserURLValidator").hide();
                        }
                        else {
                            $("#dv_everest_CustomURLEdit").hide();
                            $("#spanEverestRunBrowserValidator").hide();
                            $("#spanEverestRunBrowserURLValidator").hide();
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

function SaveEverestMultiActionKeyBinding(btnclick) {
    if (btnclick) {
        $("#hfMultiAcctionSelectedIdEverest").val('');
    }
    var id1 = $("#hfMultiAcctionSelectedIdEverest").val();
    id1 = parseInt(id1);
    if ($('#dv_everest_multi_action').is(':visible')) {
        if (id1 > 0 && !isNaN(id1)) {
            $("#dv_multiaction_btnadd_everest").hide();
        }
        else {
            $("#dv_multiaction_btnadd_everest").show();
        }
    }
    $("#multiactionsortableEverest li").removeClass('multiactionActiveLi');

    if (btnclick || (id1 > 0 && !isNaN(id1))) {
        var isDefaultimage = $("#frmEverest_KeyBinding #IsDefaultTouchKeyImage").val();
        //var isSecondDefaultimage = $("#frmEverest_KeyBinding #IsSecondDefaultTouchKeyImage").val();
        var frm = $("#frmEverest_KeyBinding");
        var data = new FormData(frm[0]);
        var multiActionFunctionType = $('#cmb_everest_kb_FunctionType').val();
        var functionType = $('#cmb_everest_multi_action').val();
        var subFunctionType = '';
        var subFunctionValue = '';
        var functionValue = '';
        var functionEnterValue = '';
        var keyAlternateName = '';
        var ShortCutKeycode = $("#frmEverest_KeyBinding #shortcutkeycode").val();
        var transValue = getTranlableTextfromKeyBindingDDL($('#cmb_everest_kb_FunctionValue option:selected').attr("data-content"));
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
            if ($("#txtDelay_everest").val().trim()) {
                functionValue = $("#txtDelay_everest").val();
                subFunctionType = functionType;
            }
        }
        else if (functionType == 'Run Program') {
            transValue = '';
            functionValue = $("#EverestFunctionValueExe").val();

            if ($("#EverestFunctionValueExe").length > 0) {
                var full_filePath = $("#EverestFunctionValueExe").val();    //will work in Electron only
                if (typeof (full_filePath) !== "undefined") {
                    functionValue = full_filePath;
                }
            }

            // functionValue = $('#frmEverest_KeyBinding #spanEverestFunctionValueExe').text();
        }
        else if (functionType == 'Run browser') {
            transValue = '';
            var customURL = $("#txtEverestRunBrowser").val();
            if (!customURL) {
                $("#spanEverestRunBrowserValidator").show();
                $("#spanEverestRunBrowserURLValidator").hide();
                return;
            }
            else if (!validURL(customURL)) {
                $("#spanEverestRunBrowserURLValidator").show();
                $("#spanEverestRunBrowserValidator").hide();
                return;
            }
            if ($("#frmEverest_KeyBinding #FunctionValue").val() || customURL) {
                functionValue = customURL;
            }
        }
        else if (functionType.toLowerCase() == "adobe" || functionType.toLowerCase() == "davinci" || functionType.toLowerCase() == "obs") {
            transValue = '';
            var selected = $("#cmb_everest_kb_Sub_FunctionValue").find('option:selected');
            keyAlternateName = selected.data('foo');
            subFunctionType = $("#cmb_everest_kb_FunctionValue").val();
            subFunctionValue = $("#cmb_everest_kb_Sub_FunctionType").val();
            functionValue = $("#cmb_everest_kb_Sub_FunctionValue").val();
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
                functionValue = $("#cmb_everest_kb_Sub_FunctionValue").val();
            }
        }
        else if (functionType == 'Open Folder') {
            transValue = '';
            functionValue = $("#everestFunctionValueOpenFolder").val();

            if ($("#everestFunctionValueOpenFolder").length > 0) {
                var full_filePath = $("#everestFunctionValueOpenFolder").val();    //will work in Electron only
                if (typeof (full_filePath) !== "undefined") {
                    functionValue = full_filePath;
                }
            }
        }
        else if (functionType == 'Zoom') {
            transValue = '';
            //subFunctionType = $("#cmb_displaypad_kb_FunctionValue").val();
            subFunctionType = $("#cmb_everest_kb_FunctionValue").val();
            if (subFunctionType == 'Select Zoom Function') {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            } else {
                transValue = getTranlableTextfromKeyBindingDDL($('#cmb_everest_kb_FunctionValue option:selected').attr("data-content"));
                keyAlternateName = transValue
                functionValue = subFunctionType;
            }
        }
        else if (functionType == 'Twitch') {
            transValue = '';
            //subFunctionType = $("#cmb_displaypad_kb_FunctionValue").val();
            subFunctionType = $("#cmb_everest_kb_FunctionValue").val();
            if (subFunctionType == 'Select Twitch Function') {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            }
            else if (subFunctionType == "Chat Message") {
                functionValue = $('#txtEverestTwitchMessage').val();
                //data.set('FunctionEnteredValue', $('#txtEverestTwitchMessage').val());
            }
            else if (subFunctionType == "Play Ad" || subFunctionType == "Slow Chat" || subFunctionType == "Followers Chat") {
                functionValue = $('#cmb_everest_kb_TwitchDuration').val();
                //data.set('FunctionEnteredValue', $('#cmb_everest_kb_TwitchDuration').val());

            }
            else if (subFunctionType == "Stream Title / Game") {
                functionValue = $("#txtEverestTwitchStreamTitle").val();
                //data.set('FunctionEnteredValue', $('#txtEverestTwitchStreamGame').val());
            }
            else if (subFunctionType == "Viewers" || subFunctionType == "Sub Chat" || subFunctionType == "Emote Chat" || subFunctionType == "Open Last Clip"
                || subFunctionType == "Create Stream Marker" || subFunctionType == "Clear Chat" || subFunctionType == "Create Clip") {
                functionValue = subFunctionType;
            }
        }
        else if (functionType == 'Youtube') {
            transValue = '';
            subFunctionType = $("#cmb_everest_kb_FunctionValue").val();
            if (subFunctionType == 'Select Youtube Function') {
                functionType = 'Default';
                subFunctionType = '';
                functionValue = '';
                keyAlternateName = '';
                IsKeyAssigned = false;
            }
            else if (subFunctionType == "Chat Message") {
                functionValue = $('#txtEverestYoutubeMessage').val();
            }
            else if (subFunctionType == "Viewers") {
                functionValue = subFunctionType;
            }
        }
        else if (functionType == 'Spotify') {
            transValue = '';
            subFunctionType = $("#cmb_everest_kb_FunctionValue").val();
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
                functionValue = $('#cmb_everest_kb_SpotifyDevice').val();
                if (functionValue == "Select Spotify Device") {
                    functionType = 'Default';
                    subFunctionType = '';
                    functionValue = '';
                    keyAlternateName = '';
                    IsKeyAssigned = false;
                }
                if (subFunctionType == "Play URI") {
                    var Value = $('#txtEverestSpotifyPlayURI').val();
                    if (!Value.trim()) {
                        functionType = 'Default';
                        subFunctionType = '';
                        functionValue = '';
                        keyAlternateName = '';
                        IsKeyAssigned = false;
                    }
                }
                if (subFunctionType == "Playlist Start") {
                    var value = $('#cmb_everest_kb_Spotify_Playlist1').val();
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
                var Value = $('#cmb_everest_kb_Spotify_Playlist').val();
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
                var Value = $('#txtEverestSpotifyVolume').val();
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
                functionValue = $("#frmEverest_KeyBinding #lblKeyboardShortcut").text();
                if (functionValue == getMessageByKey('selectkeyboard'))
                    functionValue = '';
            }
            else if (functionType == 'Hotkey Switch') {
                transValue = functionType;
                keyAlternateName = functionType;
                functionValue = $("#frmEverest_KeyBinding #lblKeyboardShortcut").text();
                if (functionValue == getMessageByKey('selectkeyboard'))
                    functionValue = '';

                functionEnterValue = $("#frmEverest_KeyBinding #lblKeyboardShortcut2").text();
                if (functionEnterValue == getMessageByKey('selectkeyboard'))
                    functionEnterValue = '';
            }
            else if (functionType == 'Disable') {
                functionValue = 'Disable';
                transValue = getTranlableTextfromKeyBindingDDL($('#cmb_everest_kb_FunctionType option:selected').attr("data-content"));
            }
            else {
                functionValue = $('#frmEverest_KeyBinding #cmb_everest_kb_FunctionValue').val();
            }
            $("#hdnFunctionValue").val('')
            $("#EverestFunctionValueExe").val('');

            $("#hdneverestFunctionValueOpenFolder").val('')
            $("#everestFunctionValueOpenFolder").val('');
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
                subFunctionType = $("#cmb_everest_kb_FunctionValue").val();;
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
        //} else
        if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() == "set transition duration") {
            //data.set('FunctionEnteredValue', $('#txtOBSTransition_dp').val());
            objdata = $('#txtOBSTransition').val();
        } else if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() == "set desktop volume") {
            //data.set('FunctionEnteredValue', pos_to_neg($('#txtOBSSetDesktopVolume_dp').val()));
            objdata = pos_to_neg($('#txtOBSSetDesktopVolume').val());
        } else if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() == "set mic volume") {
            //data.set('FunctionEnteredValue', pos_to_neg($('#txtOBSSetMicVolume_dp').val()));
            objdata = pos_to_neg($('#txtOBSSetMicVolume').val());
        } else if (functionType.toLowerCase() == "obs" && (functionValue.toLowerCase() == "set current transitionname" || functionValue.toLowerCase() == "set current scene" || functionValue.toLowerCase() == "set current profile" || functionValue.toLowerCase() == "set current source")) {
            if (functionValue.toLowerCase() == "set current source") {
                //data.set('FunctionEnteredValue', $('#cmb_displaypad_kb_Sub_FunctionType option:selected').attr("data-foo") + "," + $("#cmb_displaypad_kb_Sub_FunctionValue option:selected").attr("data-foo"));
                objdata = $('#cmb_everest_kb_Sub_FunctionType option:selected').attr("data-foo") + "," + $("#cmb_everest_kb_Sub_FunctionValue option:selected").attr("data-foo");
            } else {
                objdata = $('#cmb_everest_kb_Sub_FunctionValue option:selected').attr("data-foo");
            }
        } else if (functionType.toLowerCase() == "twitch" && subFunctionType == "Stream Title / Game") {
            //data.set('FunctionEnteredValue', $('#txtDisplaypadTwitchStreamGame').val());
            objdata = $('#txtEverestTwitchStreamGame').val();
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
                var playURI = $("#txtEverestSpotifyPlayURI").val();
                var playOptions = $('#cmb_everest_kb_Spotify_PlayOption').val();
                objdata = {
                    'PlayURI': playURI,
                    'PlayOptions': playOptions
                }
                //data.set('FunctionEnteredValue', JSON.stringify(objdata));
            } else if (subFunctionType == "Playlist Start" || subFunctionType == "Remove Song From Playlist" || subFunctionType == "Save Song To Playlist") {
                if (subFunctionType == "Playlist Start") {
                    objdata = {
                        'Playlist': $("#cmb_everest_kb_Spotify_Playlist1").val(),
                        'PlaylistImage': false
                        //'PlaylistImage': $('#dp_playlist_image').prop('checked')
                    }
                    //data.set('FunctionEnteredValue', JSON.stringify(objdata));
                } else {
                    objdata = {
                        'Playlist': $("#cmb_everest_kb_Spotify_Playlist").val(),
                        'PlaylistImage': false
                        //'PlaylistImage': $('#dp_playlist_image').prop('checked')
                    }
                    //data.set('FunctionEnteredValue', JSON.stringify(objdata));
                }
            } else if (subFunctionType == "Volume up" || subFunctionType == "Volume down" || subFunctionType == "Volume Set") {
                functionValue = subFunctionType;
                objdata = {
                    'Volume': $("#txtEverestSpotifyVolume").val(),
                    'VolumeLevel': false
                    // 'VolumeLevel': $('#dp_volume_level').prop('checked')
                }
                //data.set('FunctionEnteredValue', JSON.stringify(objdata));
            } else if (subFunctionType == "Song Info") {
                objdata = {
                    'Format': $("#cmb_everest_kb_Spotify_Format").val(),
                    'SaveTo': $("#cmb_everest_kb_Spotify_SaveTo").val()
                }
                //data.set('FunctionEnteredValue', JSON.stringify(objdata));
            }
        } else if (functionType.toLowerCase() == "hotkey switch") {
            // data.set('FunctionEnteredValue', functionEnterValue);
        } else {
            // data.set('FunctionEnteredValue', '');
        }
        data.set('KeyId', $('#frmEverest_KeyBinding #KeyId').val());
        data.set('IsKeyAssigned', true);
        data.set('KeyName', $('#frmEverest_KeyBinding #KeyName').val());
        data.set('KeyNameFull', $('#frmEverest_KeyBinding #KeyNameFull').val());
        data.set('OnPressRelease', $('#frmEverest_KeyBinding #OnPressRelease').val());
        data.set('IsSyncAcrossProfiles', $('#SyncAcrossProfile_EverestKeyBinding')[0].checked);
        data.set('OptionalText', $("#frmEverest_KeyBinding #hdnOptionalText").val());
        data.set('KeyCode', ShortCutKeycode);

        if (functionValue) {
            var list = [];
            if ($('#frmEverest_KeyBinding #FunctionValue').val()) {
                if (isJsonStringEverest($('#frmEverest_KeyBinding #FunctionValue').val())) {
                    list = JSON.parse($('#frmEverest_KeyBinding #FunctionValue').val());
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
                if ($("#txtKeyPressDelayEverest").val()) {
                    keyPressDelay = $("#txtKeyPressDelayEverest").val();
                    keyPressDelay = parseInt(keyPressDelay);
                }
            }
            if (!isNewRecord) {
                if ($("#txtActionDelayEverest").val()) {
                    actionDelay = $("#txtActionDelayEverest").val();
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
        var KeyId = $('#frmEverest_KeyBinding #KeyId').val();
        KeyId = parseInt(KeyId);
        if (KeyId == 257 || KeyId == 258 || KeyId == 259 || KeyId == 260) {
            if (multiActionFunctionType.toLowerCase() == "multi action") {
                if (functionType != $('#frmEverest_KeyBinding #FunctionType').val()) {
                    data.set('ImageFilePath', '/images/default-profile/Multi_Action black-01.png');
                } else {
                    if (!$('#ImageFilePath').val()) {
                        data.set('ImageFilePath', '/images/default-profile/Multi_Action black-01.png');
                    }
                }
            }
        }
        else
        {
            data.set('ImageFilePath', "");
            data.set('base64Image', "");
        }
        if (functionValue) {
            var list1 = [];
            if ($('#frmEverest_KeyBinding #FunctionValue').val()) {
                if (isJsonStringEverest($('#frmEverest_KeyBinding #FunctionValue').val())) {
                    list1 = JSON.parse($('#frmEverest_KeyBinding #FunctionValue').val());
                }
            }
            if (list1.length <= 50) {
                var url = 'Everest/SaveEverestKeyBinding';
                CallMethodPostAsync(url, data,
                    function (result, status, xhr) {
                        if (result.isBetaProgram == true) {
                            OpenFeedbackFormModal(true);
                            BindFeedbackFormModal(result.data)
                        } else {
                            functionValue = result.data.functionValue;
                            $('#frmEverest_KeyBinding #ImageFilePath').val(result.data.imageFilePath);
                            $('#frmEverest_KeyBinding #FunctionValue').val(functionValue);
                            $('#frmEverest_KeyBinding #FunctionType').val(result.data.functionType);
                            $('#frmEverest_KeyBinding #SubFunctionType').val(result.data.subFunctionType);
                            $('#frmEverest_KeyBinding #FunctionEnteredValue').val(result.data.functionEnteredValue);
                            var spanFuntype = $('.everestKeybinding .key-tabs a.active').find('span.key_title');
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
                            var $ActiveTab = $(".everestKeybinding .key-tabs a.active");
                            $ActiveTab.attr('data-function', functionType);
                            $ActiveTab.attr('data-keyassigned', IsKeyAssigned);

                            var $keySpan;
                            var KeyId = result.data.keyId;
                            if (KeyId == 177 || KeyId == 176 || KeyId == 179 || KeyId == 173 || KeyId == 262 || KeyId == 263) {
                                $keySpan = $(".everestKeybinding .unique_keyboard a[data-id='" + KeyId + "']");
                            }
                            else {
                                $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='" + KeyId + "']");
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
                                $(".everestKeybinding #btnDeleteEverestKeyBinding").css('display', 'block');
                            }

                            //Set delete button visibility for image
                            if (result.data.isDefaultTouchKeyImage) {
                                $("#frmEverest_KeyBinding #btnDeleteImage").css('display', 'none');
                            }
                            else {
                                $("#frmEverest_KeyBinding #btnDeleteImage").css('display', '');
                            }


                            //reset the ui if binding changes
                            if (result.data.isTouchKey == true && (functionType != 'Run Program' || functionType.toLowerCase() != 'run browser')) {
                                if (result.data.isDefaultTouchKeyImage) {
                                    UpdateUIOnDeleteIamge(KeyId, result.data.isDefaultTouchKeyImage);
                                }
                            }

                            //upload image if it is a touch key and bunded to a program
                            if (result.data.isTouchKey == true && functionValue != '') {

                                if (functionType.toLowerCase() == "zoom" || functionType.toLowerCase() == "spotify" || functionType.toLowerCase() == "youtube" || functionType.toLowerCase() == "twitch" || functionType.toLowerCase() == "media" || functionType.toLowerCase() == "os commands" || functionType == 'Run Program' || functionType.toLowerCase() == 'run browser' || functionType.toLowerCase() == "obs" || functionType.toLowerCase() == "davinci" || functionType.toLowerCase() == "adobe") {
                                    if (result.uploadImage == true) {
                                        if (result.data.imageFilePath != null && result.data.imageFilePath != '') {
                                            $('#frmEverest_KeyBinding #touchKeyImg').attr('src', result.data.base64Image);
                                            $('#frmEverest_KeyBinding #touchKeyImg').attr('alt', result.data.imageFilePath);
                                            $('#frmEverest_KeyBinding #ImageFilePath').val(result.data.imageFilePath);
                                            $('#frmEverest_KeyBinding #base64Image').val(result.data.base64Image);

                                            $("#hdnFunctionValue").val(functionValue)
                                            $keySpan.find('img').attr('src', result.data.base64Image);
                                            setTimeout(function () { UploadEverestKeyBindingImage(); }, 500);
                                        }
                                    }
                                }
                                else if (functionType == 'Open Folder') {
                                    $("#hdneverestFunctionValueOpenFolder").val(functionValue)
                                }
                            }
                            if (functionType == "Run Macro") {
                                $("#dv_everest_MacroEdit").css('display', 'block');
                                var macroid = $('#cmb_everest_kb_FunctionValue option:selected').attr("data-macroid");
                                $("#dv_everest_MacroEdit").attr('macroid', macroid);
                            }
                            setTimeout(function () {
                                if (functionType == 'Profile' || functionType == 'OBS') {
                                    loadProfileImageList(functionType);
                                }
                            }, 1000);
                            $("#delayMultiActionKBEverest").hide();
                            if (result.data.functionValue) {
                                var result1 = JSON.parse(result.data.functionValue);
                                $("#lblMultiActionCountsEverest").text(result1.length);
                                AddContentToMultiActionEverest(result1);
                                setTimeout(function () {
                                    $("#multiactionsortableEverest li").removeClass('multiactionActiveLi');
                                    $("#multiactionsortableEverest li[data-id='" + id1 + "']").addClass('multiactionActiveLi');
                                }, 500);

                            }
                            if (!btnclick) {
                                
                            }
                            else {
                                $('#cmb_everest_kb_FunctionType').val("Multi Action");
                                $("#cmb_everest_kb_FunctionType").selectpicker("refresh");
                                $('#cmb_everest_kb_FunctionType').trigger('change');
                                setTimeout(function () {
                                    $("#btnEverestMultiActionList").trigger('click');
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

function getMultiActionFunctionValueObjEverest() {
    var objData = {};
    var list = [];
    //if (convertToBooleanForDP($('#frmEverest_KeyBinding #IsFirstImageSelected').val())) {
    if ($('#frmEverest_KeyBinding #FunctionValue').val()) {
        //if (typeof $('#frmEverest_KeyBinding #FunctionValue').val() == "object") {
        if (isJsonStringEverest($('#frmEverest_KeyBinding #FunctionValue').val())) {
            list = JSON.parse($('#frmEverest_KeyBinding #FunctionValue').val());
        }
        var id = $("#hfMultiAcctionSelectedIdEverest").val();
        id = parseInt(id);
        const index = list.findIndex(item => item.Id === id);
        if (index !== -1) {
            objData = list.find(item => item.Id === id);
        }
        //}            
    }
    // }
    //else {
    //    if ($('#frmEverest_KeyBinding #FunctionEnteredValue').val()) {
    //        if (typeof $('#frmEverest_KeyBinding #FunctionEnteredValue').val() == "object") {
    //            objData = JSON.parse($('#frmEverest_KeyBinding #FunctionEnteredValue').val());
    //        } 
    //    }
    //}
    return objData;
}

function getMultiActionFunctionEnterValueObj(jsondata) {
    var objData;
    if (typeof variable === 'object' && variable !== null) {
        objData = JSON.parse(jsondata);
    }
    else {
        objData = jsondata;
    }
    return objData;
}

function cmb_everest_kb_MultiActionFunctionValue_Change() {

    $("#dvAddTextPopupEV").css("display", "inline-flex");
    $("#dv_everest_kb_Sub_FunctionType").css('display', 'none');
    $("#dv_everest_CustomURLEdit").hide();
    var functionType = $('#cmb_everest_multi_action').val();
    var functionValue = $('#cmb_everest_kb_FunctionValue').val();
    $("#dv_mak_kb_FunctionValue_DPI_Snipper").hide();
    $("#dv_mak_kb_FunctionValue_OBS").hide();
    $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume").hide();
    $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume").hide();

    $("#spanEverestTwitchMessageValidator").hide();
    $("#spanEverestTwitchStreamGameValidator").hide();
    $(".twitchSubFunctionDuration").hide();
    $(".twitchSubFunctionMessage").hide();
    $(".twitchSubFunctionStream").hide();
    $(".youtubeEverestSubFunctionMessage").hide();

    $(".everestSpotifySubFunctionDevice").hide();
    $(".everestSpotifySubFunctionFormat").hide();
    $(".everestSpotifySubFunctionSongInfo").hide();
    $(".everestSpotifySubFunctionPlaylist").hide();
    $(".everestSpotifySubFunctionPlaylist1").hide();
    $(".everestSpotifyPlayURI").hide();
    $(".everestSpotifyVolume").hide();
    $(".everestSpotifySubFunctionCheckbox").hide();
    if (functionType == 'Multi Action') {
        cmb_everest_kb_MultiActionFunctionValue_Change();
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
                $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                $("#dv_everest_kb_Sub_FunctionValue .m_detail_title").text('');
            }
        }
        else if (functionType.toLowerCase() == "obs" && functionValue.toLowerCase() != "set transition duration") {
            if (functionValue != 'Select OBS Function') {
                var isSuccess = ValidateExistingOBSConnection();
                if (isSuccess) {
                    SaveEverestKeyBinding();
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
                $("#dv_mak_kb_FunctionValue_OBS").show();
                $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume").hide();
                $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume").hide();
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
            loadYoutubeSectionBaseOnYoutubeFunctionForEverest(false)
        }
        else if (functionType.toLowerCase() == "spotify") {
            loadSpotifySectionBaseOnSpotifyFunctionEverest(false)
        }
        else {
            if (functionType == "Zoom") {
                if (functionValue == "Alt + S" || functionValue == "Alt + Shift + S" || functionValue == "Alt + T") {
                    $("#dv_everest_Zoom_tooltip").css('display', 'block');
                    $("#spTooltipZoomMeeting_Control").css('display', 'block');
                    $("#spTooltipZoomMeeting_Host").css('display', 'none');
                }
                else if (functionValue == "Alt + M") {
                    $("#dv_everest_Zoom_tooltip").css('display', 'block');
                    $("#spTooltipZoomMeeting_Control").css('display', 'none');
                    $("#spTooltipZoomMeeting_Host").css('display', 'block');
                } else {
                    $("#dv_everest_Zoom_tooltip").css('display', 'none');
                }
            }
            SaveEverestMultiActionKeyBinding();
        }
    }
}

function GetEverestMultiActionSubFunctionTypeValueBiding(functionTypeValue) {
    var url = 'Everest/GetEverestSubFunctionTypeValues?functionType=' + functionTypeValue;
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
                var objData = getMultiActionFunctionValueObjEverest();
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
                    $("#dv_everest_kb_Sub_FunctionValue").css('display', 'none');
                    bindEverestSub_FunctionTyp(result);
                } else {
                    $("#dv_everest_kb_Sub_FunctionValue").css('display', 'block');
                    var transValue = getTranlableTextfromKeyBindingDDL(functionTypeValue.trim());
                    if (transValue != null && transValue != '' && transValue != undefined)
                        $("#dv_everest_kb_Sub_FunctionValue .m_detail_title").text(transValue);
                    else
                        $("#dv_everest_kb_Sub_FunctionValue .m_detail_title").text(functionTypeValue);

                    $("#cmb_everest_kb_Sub_FunctionValue").empty();
                    $.each(result, function () {
                        var transFunctionValue = this.functionValue;
                        if (this.functionValueTranslable != null && this.functionValueTranslable != '' && this.functionValueTranslable != undefined)
                            transFunctionValue = this.functionValueTranslable;
                        $("#cmb_everest_kb_Sub_FunctionValue").append('<option value="' + this.functionValue + '" data-content="' + this.functionImage + ' ' + transFunctionValue + '" data-foo="' + transFunctionValue + '" data-displayPadKeyImage="' + this.displayPadKeyImage + '" data-displayPadKeySecondImage="' + this.displayPadKeySecondImage + '">' + this.functionValue + '</option>');
                    });
                    if (functionType1 == "Adobe" || functionType1 == "DaVinci" || functionType1 == "OBS" || functionType1 == "PC Info" || functionType1 == "Clock") {
                        if (functionType1 == "OBS") {
                            if ((functionValue.toLowerCase() == "set current transitionname" || functionValue.toLowerCase() == "set current scene" || functionValue.toLowerCase() == "set current profile" || functionValue.toLowerCase() == "set current source")) {
                                $('select[id=cmb_everest_kb_Sub_FunctionValue]').each(function () { // Loop through elements
                                    $(this).children().each(function () { //Loop through the child elements (options)
                                        if ($(this).attr('data-foo') == functionEnteredValue) {
                                            $("select[id=cmb_everest_kb_Sub_FunctionValue] option[data-foo='" + $(this).attr('data-foo') + "']").prop('selected', true);
                                        }
                                    });
                                });
                            } else {
                                if (subFunctionType == functionTypeValue) {
                                    $('select[id=cmb_everest_kb_Sub_FunctionValue]').val(functionValue);
                                    if (functionValue == "Set Transition Duration") {
                                        $("#dv_mak_kb_FunctionValue_OBS").show();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume").hide();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume").hide();
                                        $("#txtOBSTransition").val(functionEnteredValue);

                                    }
                                    if (functionValue == "Set Mic Volume") {
                                        $("#dv_mak_kb_FunctionValue_OBS").hide();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume").hide();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume").show();
                                        $("#txtOBSSetMicVolume").val(neg_to_pos(functionEnteredValue));

                                    }
                                    if (functionValue == "Set Desktop Volume") {
                                        $("#dv_mak_kb_FunctionValue_OBS").hide();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume").show();
                                        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume").hide();
                                        $("#txtOBSSetDesktopVolume").val(neg_to_pos(functionEnteredValue));

                                    }
                                }
                            }
                        } else {
                            if (subFunctionType == functionTypeValue) {
                                $('select[id=cmb_everest_kb_Sub_FunctionValue]').val(functionValue);
                            }
                        }
                    }
                    $("#cmb_everest_kb_Sub_FunctionValue").selectpicker("refresh");


                    var functionType = $('#cmb_everest_multi_action').val();

                    if (functionType == "OBS") {
                        ValidateExistingOBSConnection();
                        loadProfileImageList(functionType)
                    } else {
                        $("#dv_mak_kb_FunctionValue_OBS").hide();
                        $("#dv_mak_kb_FunctionValue_OBS_SetDesktopVolume").hide();
                        $("#dv_mak_kb_FunctionValue_OBS_SetMicVolume").hide();
                    }
                    var newfunctionType = $('#cmb_everest_multi_action').val();
                    var newsubFunctionType = $('#cmb_everest_kb_FunctionValue').val();
                    if (functionType1 == "Default") {
                        if ((newfunctionType == "PC Info" || newfunctionType == "Clock") && (newsubFunctionType != "Select PC Info" && newsubFunctionType != "Select Clock")) {
                            $("select[id=cmb_everest_kb_Sub_FunctionValue]").val($('select[id=cmb_everest_kb_Sub_FunctionValue] option:first').val());
                            $("select[id=cmb_everest_kb_Sub_FunctionValue]").selectpicker('refresh');
                            $("select[id=cmb_everest_kb_Sub_FunctionValue]").trigger('change');
                        }
                    } else if (functionType1 == "PC Info" || functionType1 == "Clock") {
                        if ((newfunctionType == "PC Info" || newfunctionType == "Clock") &&
                            (newsubFunctionType != "Select PC Info" && newsubFunctionType != "Select Clock") &&
                            (newsubFunctionType != subFunctionType)) {
                            $("select[id=cmb_everest_kb_Sub_FunctionValue]").val($('select[id=cmb_everest_kb_Sub_FunctionValue] option:first').val());
                            $("select[id=cmb_everest_kb_Sub_FunctionValue]").selectpicker('refresh');
                            $("select[id=cmb_everest_kb_Sub_FunctionValue]").trigger('change');
                        }
                    }
                }               
            }
        },
        function (result, status, xhr) { },
    );
}

function delayEverestMultiActionChange() {

    var delayvalue = parseInt($("#txtDelay_everest").val());
    if ($("#txtDelay_everest").val() == "") {
        $('#spanEverestDelayValidator').show();
        return;
    } else if (isNaN(delayvalue)) {
        $('#spanEverestDelayValidator').show();
        $("#txtDelay_everest").val('');
        return;
    }
    else if (delayvalue > 600000) {
        $("#txtDelay_everest").val(600000);
    }
    else if (delayvalue <= 0) {
        $("#txtDelay_everest").val(1);
    }
    $('#spanEverestDelayValidator').hide();
    SaveEverestKeyBinding();
}

function AddContentToMultiActionEverest(data) {


    var html = "";
    for (var j = 0; j < data.length; j++) {
        var isDelay = false;
        var RowNumber = j + 1;
        var objdata = data[j];
        var titletext = '';
        var customdelaytext = '';
        customdelaytext = '<a class="" title="' + GetKeyBindingTranslation("Customize delays") + '" href="#" onclick="bindMultiActionInputValueEverest(' + objdata['Id'] + ',' + true + ',this)" style="margin-right:10px;" id="btnMultiActionDelayEverest" ><img src="/images/clock.png" alt="clock"></a>';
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
            + '<a data-id="' + objdata['Id'] + '" style="width:85%;cursor: pointer;" onclick="bindMultiActionInputValueEverest(' + objdata['Id'] + ',' + false + ',this)"><span class="name">' + titletext + '</span></a>'
            + '<span class="float-right">'
            + customdelaytext
            + '<a class="delete" title=' + getMessageByKey('Delete') + ' href="#!" id="del-' + objdata['Id'] + '" data-id="' + objdata['Id'] + '" data-toggle="modal" onclick="ShowDeleteEverestMultiActionRecordModal(' + objdata['Id'] + ')"><img src="/images/delete.png" alt=""></a>'
            //+ '<img title="@Loc.GetLocalizedString("Insert above")" src="/images/macro-up-arrow.svg" alt="" onclick="InsertMacroContent(0,' + RowNumber + ')" style="margin-left: 5px;cursor: pointer;height: 20px;">'
            //+ '<img title="Insert Down" src="/images/import.png" alt="" onclick="InsertMacroContent(1,' + RowNumber + ')" style="margin-left: 5px;cursor: pointer;">'
            //+ '<img src="/images/grabber.png" alt="" style="cursor: pointer;"></span>'
            + '</span>'
            + '</div>'
            //+ delayHtml
            + '</li>';
    }



    $('#multiactionsortableEverest').html(html);
    $('#multiactionsortableEverest').sortable({
        containment: 'parent',
        axis: 'y',
        connectWith: '#multiactionsortableEverest',
        tolerance: 'pointer',
        update: function (event, ui) {
            var idsArray = [];

            $('#multiactionsortableEverest li').each(function () {
                var Id = $(this).attr('data-id');
                idsArray.push(parseInt(Id));
            });
            var list = [];
            if (isJsonStringEverest($('#frmEverest_KeyBinding #FunctionValue').val())) {
                list = JSON.parse($('#frmEverest_KeyBinding #FunctionValue').val());
            }
            const sortedItems = idsArray.map(id => {
                const item = list.find(item => item.Id === id);
                return item;
            });
            $('#frmEverest_KeyBinding #FunctionValue').val(JSON.stringify(sortedItems));
            SaveDeletedMultiActionEverestKeyBinding(false, false);
        }
    });
    $('#multiactionsortableEverest').sortable("refresh");
}

function ShowDeleteEverestMultiActionRecordModal(RowNumber) {
    $("#dv_MultiActionDeleteEverest .ConfirmBoxYes").attr('data-id', RowNumber);
    $('#dv_MultiActionDeleteEverest #dvEverestMultiActionKeyBindgPopup').modal('show');
}

function SaveDeletedMultiActionEverestKeyBinding(isfromfunctionchange, issynccrossprofile = false) {
    var frm = $("#frmEverest_KeyBinding");
    var data = new FormData(frm[0]);
    if (isfromfunctionchange) {
        var multiActionFunctionType = $('#cmb_everest_kb_FunctionType').val();
        var functionType = multiActionFunctionType;
        data.set('FunctionType', multiActionFunctionType);
        data.set('IsKeyAssigned', true);
        data.set('SubFunctionType', multiActionFunctionType);
        var KeyId = $('#frmEverest_KeyBinding #KeyId').val();
        KeyId = parseInt(KeyId);
        if (KeyId == 257 || KeyId == 258 || KeyId == 259 || KeyId == 260) {
            if (multiActionFunctionType.toLowerCase() == "multi action") {
                data.set('ImageFilePath', '/images/default-profile/Multi_Action black-01.png');
            }
        }
        else {
            data.set('ImageFilePath', "");
            data.set('base64Image', "");
        }     
    }
    if (issynccrossprofile) {
        data.set('IsSyncAcrossProfiles', $('#SyncAcrossProfile_EverestKeyBinding')[0].checked);
    }
    var url = 'Everest/SaveEverestKeyBinding';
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
                $("#lblMultiActionCountsEverest").text(result1.length);
                AddContentToMultiActionEverest(result1);

                $('#ImageFilePath').val(result.data.imageFilePath);
                $('#IsFirstImageSelected').val(result.data.isFirstImageSelected);
                $('#IsDefaultTouchKeyImage').val(result.data.isDefaultTouchKeyImage);
                $('#base64Image').val(result.data.base64Image);
                functionValue = result.data.functionValue;
                $('#frmEverest_KeyBinding #FunctionValue').val(functionValue);
                $('#frmEverest_KeyBinding #FunctionType').val(result.data.functionType);
                $('#frmEverest_KeyBinding #SubFunctionType').val(result.data.subFunctionType);
                $('#frmEverest_KeyBinding #FunctionEnteredValue').val(result.data.functionEnteredValue);
                var spanFuntype = $('.everestKeybinding .ev_keybinding_tab a.active').find('span.key_title');
                transValue = result.data.functionType;

                if (transValue != null && transValue != '' && transValue != undefined) {
                    $(spanFuntype).text(GetKeyBindingTranslation(transValue));
                }
                else {
                    $(spanFuntype).text(result.data.functionType);
                }

                var $ActiveTab = $(".everestKeybinding .key-tabs a.active");
                $ActiveTab.attr('data-function', functionType);
                $ActiveTab.attr('data-keyassigned', IsKeyAssigned);

                var $keySpan;
                var KeyId = result.data.keyId;
                if (KeyId == 177 || KeyId == 176 || KeyId == 179 || KeyId == 173 || KeyId == 262 || KeyId == 263) {
                    $keySpan = $(".everestKeybinding .unique_keyboard a[data-id='" + KeyId + "']");
                }
                else {
                    $keySpan = $(".everestKeybinding .unique_keyboard span[data-id='" + KeyId + "']");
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
                        $('#cmb_everest_kb_FunctionType').val("Multi Action");
                        $("#cmb_everest_kb_FunctionType").selectpicker("refresh");
                        $('#cmb_everest_kb_FunctionType').trigger('change');
                        setTimeout(function () {
                            $("#btnEverestMultiActionList").trigger('click');
                        }, 600);
                    }
                }
                else {


                    //Set delete button visibility for keybinding
                    if (functionValue != '') {
                        $("#btnDeleteEverestKeyBinding").css('display', 'block');
                    }

                    //Set delete button visibility for image
                    if (result.data.isDefaultTouchKeyImage) {
                        $("#btnDeleteImage").css('display', 'none');
                    } else {
                        $("#btnDeleteImage").css('display', '');
                    }
                    if (result.data.isTouchKey == true && (functionType != 'Run Program' || functionType.toLowerCase() != 'run browser')) {
                        if (result.data.isDefaultTouchKeyImage) {
                            UpdateUIOnDeleteIamge(KeyId, result.data.isDefaultTouchKeyImage, result.data.isSecondDefaultTouchKeyImage, false, result.data.parentId);
                        }
                    }

                    var isDpFirstImage = checkIsFirstImageSelect();

                    if (result.data.imageFilePath && result.data.base64Image) {
                        $("#frmEverest_KeyBinding #ImageFilePath").val(result.data.imageFilePath);
                        $("#frmEverest_KeyBinding #base64Image").val(result.data.base64Image);

                        if (isDpFirstImage) {

                            
                            $("#frmEverest_KeyBinding #touchKeyImg").attr('src', result.data.base64Image).attr('alt', result.data.imageFilePath);

                            $("#dvAddTextPopupEV").css('display', 'inline-flex');
                        }
                    } else {
                        $("#dvAddTextPopupEV").css('display', 'inline-flex');
                        //$(".everestKeybinding .imagebtn__sub2[data-id='" + result.data.keyId + "']").find("img").remove();
                        //$("#frmEverest_KeyBinding #touchKeyImg").attr('src', '/images/noprofileimage_add.png').attr('alt', '/images/noprofileimage_add.png');
                    }

                   
                    $('#btnEditImageEverest').show();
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
                        var id1 = $("#hfMultiAcctionSelectedIdEverest").val();
                        id1 = parseInt(id1);
                        $("#multiactionsortableEverest li").removeClass('multiactionActiveLi');
                        $("#multiactionsortableEverest li[data-id='" + id1 + "']").addClass('multiactionActiveLi');
                    }, 500);
                    //}
                }
            }
        },
        function (result, status, xhr) { },
    );
}

function bindMultiActionInputValueEverest(id, iscustomdelay, element) {
    id = parseInt(id);
    $("#multiactionsortableEverest li").removeClass('multiactionActiveLi');
    $(element).closest("li").addClass(' multiactionActiveLi');
    $("#delayMultiActionKBEverest").hide();
    $("#hfMultiAcctionSelectedIdEverest").val(id);
    var objData = getMultiActionFunctionValueObjEverest();
    if ('FunctionType' in objData) {
        $('select[id=cmb_everest_multi_action]').val(objData['FunctionType']);
        $('#cmb_everest_multi_action').selectpicker('refresh');
        if (objData['FunctionType'] == 'Delay') {
            $("#dvIsMultiActionDelayEverest").hide();
        }
        else {
            $("#dvIsMultiActionDelayEverest").show();
        }
    }
    GetSelectedMultiActionKeyBindingDelayEverest();
    if (iscustomdelay) {
        $('#delayMultiActionKBEverest').show();
    }
    else {
        $('#delayMultiActionKBEverest').hide();
    }
    ChangeEverestMultiActionFunctionType($('#cmb_everest_multi_action'), false);
    $("#dv_multiaction_btnadd_everest").hide();
}

function GetSelectedMultiActionKeyBindingDelayEverest() {
    var url = 'Everest/GetSelectedMultiActionKeyBindingDelay';
    CallMethodGETDefaultAsynctWithoutSpinner(url,
        function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $("#delayMultiActionKBEverest").empty();
                $("#delayMultiActionKBEverest").html(result);
                var objData = getMultiActionFunctionValueObjEverest();
                if ('KeyPressDelay' in objData) {
                    $('#txtKeyPressDelayEverest').val(objData['KeyPressDelay']);
                }
                if ('ActionDelay' in objData) {
                    $('#txtActionDelayEverest').val(objData['ActionDelay']);
                }
            }
        },
        function (result, status, xhr) {
            console.log(result);
        },
    )
}

function keypressDelayEverestMultiAction() {

    var delayvalue = parseInt($("#txtKeyPressDelayEverest").val());
    if ($("#txtKeyPressDelayEverest").val() == "") {
        $("#txtKeyPressDelayEverest").val(1);
    } else if (isNaN(delayvalue)) {
        $("#txtKeyPressDelayEverest").val(1);
    }
    else if (delayvalue > 100) {
        $("#txtKeyPressDelayEverest").val(100);
    }
    else if (delayvalue <= 0) {
        $("#txtKeyPressDelayEverest").val(1);
    }
    var list = [];
    if ($('#frmEverest_KeyBinding #FunctionValue').val()) {
        if (isJsonStringEverest($('#frmEverest_KeyBinding #FunctionValue').val())) {
            list = JSON.parse($('#frmEverest_KeyBinding #FunctionValue').val());
        }
    }
    var id1 = $("#hfMultiAcctionSelectedIdEverest").val();
    id1 = parseInt(id1);
    if (id1 > 0 && !isNaN(id1)) {
        const index = list.findIndex(item => item.Id === id1);
        if (index !== -1) {
            list.forEach((item, index) => {
                if (item.Id === id1) {
                    list[index]['KeyPressDelay'] = parseInt($("#txtKeyPressDelayEverest").val());
                }
            });
        }
    }
    $('#frmEverest_KeyBinding #FunctionValue').val(JSON.stringify(list));
    SaveDeletedMultiActionEverestKeyBinding(true);
}

function actionDelayEverestMultiAction() {

    var delayvalue = parseInt($("#txtActionDelayEverest").val());
    if ($("#txtActionDelayEverest").val() == "") {
        $("#txtActionDelayEverest").val(1);
    } else if (isNaN(delayvalue)) {
        $("#txtActionDelayEverest").val(1);
    }
    else if (delayvalue > 100) {
        $("#txtActionDelayEverest").val(100);
    }
    else if (delayvalue <= 0) {
        $("#txtActionDelayEverest").val(1);
    }
    var list = [];
    if ($('#frmEverest_KeyBinding #FunctionValue').val()) {
        if (isJsonStringEverest($('#frmEverest_KeyBinding #FunctionValue').val())) {
            list = JSON.parse($('#frmEverest_KeyBinding #FunctionValue').val());
        }
    }
    var id1 = $("#hfMultiAcctionSelectedIdEverest").val();
    id1 = parseInt(id1);
    if (id1 > 0 && !isNaN(id1)) {
        const index = list.findIndex(item => item.Id === id1);
        if (index !== -1) {
            list.forEach((item, index) => {
                if (item.Id === id1) {
                    list[index]['ActionDelay'] = parseInt($("#txtActionDelayEverest").val());
                }
            });
        }
    }
    $('#frmEverest_KeyBinding #FunctionValue').val(JSON.stringify(list));
    SaveDeletedMultiActionEverestKeyBinding(true);
}

function closeMultiActionCustomDelayPopUpEverest() {
    $('#delayMultiActionKBEverest').hide();
    return false;
}

function isJsonStringEverest(str) {
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;
} 

function convertToBooleanForEverest(value) {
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

function LoadKeyboardForMultiAction(isMultiAction) {
    var languageCode = $('.everestKeybinding #KeyboardLayout').val();
    $(".everestKeybinding #keyboard_english").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_french").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_german").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_italian").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_norwegian").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_spanish").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_EnglishUK").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_hibru").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_kr").addClass('d-none').hide();
    $(".everestKeybinding #keyboard_portuges").addClass('d-none').hide();
    if (isMultiAction) {
        $("#dvkeyboardLeftContentMultiActionEverest").show();
    }
    else {
        $("#dvkeyboardLeftContentMultiActionEverest").hide();
        if (languageCode == "French") {
            $(".everestKeybinding #keyboard_french").removeClass('d-none').show();
        }
        else if (languageCode == "German") {
            $(".everestKeybinding #keyboard_german").removeClass('d-none').show();
        }
        else if (languageCode == "Italian") {
            $(".everestKeybinding #keyboard_italian").removeClass('d-none').show();
        }
        else if (languageCode == "Nordic") {
            $(".everestKeybinding #keyboard_norwegian").removeClass('d-none').show();
        }
        else if (languageCode == "Spanish") {
            $(".everestKeybinding #keyboard_spanish").removeClass('d-none').show();
        }
        else if (languageCode == "UK") {
            $(".everestKeybinding #keyboard_EnglishUK").removeClass('d-none').show();
        }
        else if (languageCode == "Hebrew") {
            $(".everestKeybinding #keyboard_hibru").removeClass('d-none').show();
        }
        else if (languageCode == "Korean") {
            $(".everestKeybinding #keyboard_kr").removeClass('d-none').show();
        }
        else if (languageCode == "Portugues") {
            $(".everestKeybinding #keyboard_portuges").removeClass('d-none').show();
        }
        else {
            $(".everestKeybinding #keyboard_english").removeClass('d-none').show();
        }
    }    
}

function widthAdjustBaseOnImageSectionHideShow() {
    var KeyId = $('#frmEverest_KeyBinding #KeyId').val();
    KeyId = parseInt(KeyId);
    if (KeyId == 257 || KeyId == 258 || KeyId == 259 || KeyId == 260) {
        if ($("#dv_multiaction_btnadd_everest").hasClass('col-lg-12')) {
            $("#dv_multiaction_btnadd_everest").removeClass('col-lg-12')
            $("#dv_multiaction_btnadd_everest").addClass('col-lg-10')
        }
    }
    else {
        if ($("#dv_multiaction_btnadd_everest").hasClass('col-lg-10')) {
            $("#dv_multiaction_btnadd_everest").removeClass('col-lg-10')
            $("#dv_multiaction_btnadd_everest").addClass('col-lg-12')
        }
    }
}