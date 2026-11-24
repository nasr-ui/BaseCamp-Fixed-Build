

$(window).on("load", function (e) {
    checkhomepagescroll = setInterval(function () { // Wait till home page device section apply scroll.
        if (!$("#dvHomeDeviceSection").hasClass("scroll-wrapper")) {
            setTimeout(function () { $("#dvHomeDeviceSection").scrollbar(); }, 250);
            clearInterval(checkhomepagescroll);
            //console.log('Home page devices scroll completed');
        }
        else
            clearInterval(checkhomepagescroll);
    }, 50);
});

//disables middle button click
document.addEventListener('auxclick', auxclickHandler, false);

//disables middle button click
function auxclickHandler(event) {
    event.preventDefault();
}

function OpenFeedbackFormModal(isfromlog) {
    if (isfromlog == true) {
       // $("#FeedbackFormModal #divEmail").hide();
        $("#FeedbackFormModal #spFeedbackStatus").val("true");
    }
    else {
        $//("#FeedbackFormModal #divEmail").show();
        $("#FeedbackFormModal #spFeedbackStatus").val("false");
    }
    $("#FeedbackFormModal").modal("show");
    $("#FeedbackFormModal #spBaseCamp_Id").val("");
    $("#FeedbackFormModal #spLogTitle").val("");
    $("#FeedbackFormModal #spLogType").val("");
    $("#FeedbackFormModal #spMessage").val("");
    $("#FeedbackFormModal #spStackTrace").val("");
    $("#FeedbackFormModal #spType").val("");
    $("#FeedbackFormModal #spIsLogFrom").val(isfromlog);
    $("#FeedbackFormModal #spLogFrom").val("");
    $("#FeedbackFormModal #txtFeedback").val("");
    $("#FeedbackFormModal #txtEmail").val("");
    $("#FeedbackFormModal #txtFeedback").text("");
    $("#FeedbackFormModal #txtEmail").text("");
    $('#FeedbackFormModal').css('z-index', '9999');
    $('#overlay').css('z-index', '19999');
    $("#btnSendFeedback").css('opacity', '0.5');
    $("#btnSendFeedback").css('pointer-events', 'none');
    bindFeedbackFormEmail();
}
function BindFeedbackFormModal(result) {
    $("#FeedbackFormModal #spBaseCamp_Id").val(result.baseCamp_Id);
    $("#FeedbackFormModal #spLogTitle").val(result.logTitle);
    $("#FeedbackFormModal #spLogType").val(result.logType);
    $("#FeedbackFormModal #spMessage").val(result.message);
    $("#FeedbackFormModal #spStackTrace").val(result.stackTrace);
    $("#FeedbackFormModal #spType").val(result.type);
    $("#FeedbackFormModal #spLogFrom").val(result.logFrom);
}
function cancelFeedbackFrom() {
    if ($("#FeedbackFormModal #spFeedbackStatus").val() == "true") {
        SendFeedbackForm(false);
    }
}
function CloseFeedbackFormModal() {
    $("#div_FeedbackForm #FeedbackFormModal").modal("hide");
}
function bindFeedbackFormEmail() {
    $.ajax({
        type: "GET",
        url: 'Home/GetUserEmail',
        success: function (result, status, xhr) {
            $("#FeedbackFormModal #txtEmail").val(result.data);
        },
        error: function (xhr, status, error) {
        }
    });
}
function SendFeedbackForm(flagsend) {
    $("#btnSendFeedback").css('opacity', '0.5');
    $("#btnSendFeedback").css('pointer-events', 'none');
    var baseCamp_Id = $("#FeedbackFormModal #spBaseCamp_Id").val();
    var logTitle = $("#FeedbackFormModal #spLogTitle").val();
    var logType = $("#FeedbackFormModal #spLogType").val();
    var message = $("#FeedbackFormModal #spMessage").val();
    var stackTrace = $("#FeedbackFormModal #spStackTrace").val();
    var type = $("#FeedbackFormModal #spType").val();
    var logFrom = $("#FeedbackFormModal #spLogFrom").val();
    var email = $("#FeedbackFormModal #txtEmail").val();
    var feedback = $("#FeedbackFormModal #txtFeedback").val();
    $('#FeedbackFormModal').css('z-index', '9999');
    $('#overlay').css('z-index', '19999');
    var data = new FormData();
    data.set('Id', 0);
    data.set('BaseCamp_Id', baseCamp_Id);
    data.set('LogTitle', logTitle);
    data.set('LogType', logType);
    data.set('Message', message);
    data.set('StackTrace', stackTrace);
    data.set('Type', type);
    data.set('LogFrom', logFrom);
    if ($("#FeedbackFormModal #spFeedbackStatus").val() == "true" || flagsend) {
        if (flagsend == false) {
            data.set('IsSend', false);
        } else {
            data.set('IsSend', true);
        }
    }
    else {
        data.set('IsSend', false);
    }
    //data.set('SendDate', null);
    data.set('UserEmailId', email);
    data.set('FeedbackMessage', feedback);
    var url = 'Home/AddUserFeedback';
    if (checkFeedbackFromLogOrBeta() || flagsend == false) {
        CallMethodPostAsync(url, data,
            function (result, status, xhr) {
                CloseFeedbackFormModal();
            },
            function (result, status, xhr) {
                CloseFeedbackFormModal();
            },
        );
    }
    $("#btnSendFeedback").css('opacity', '1');
    $("#btnSendFeedback").css('pointer-events', 'auto');
}
function validateEmail(inputvalues) {
    var regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    if (!regex.test(inputvalues)) {       
        return false;
    }
    return true;
}
function onFeedbackChange() {
    var sendPost = checkFeedbackFromLogOrBeta();
    if (!sendPost) {
        $("#btnSendFeedback").css('opacity', '0.5');
        $("#btnSendFeedback").css('pointer-events', 'none');
    }
    else {
        $("#btnSendFeedback").css('opacity', '1');
        $("#btnSendFeedback").css('pointer-events', 'auto');
    }
}
function checkFeedbackFromLogOrBeta() {
    var isLogFrom = $("#FeedbackFormModal #spIsLogFrom").val();
    var email = $("#FeedbackFormModal #txtEmail").val();
    var feedback = $("#FeedbackFormModal #txtFeedback").val();
    var sendPost = false;
    if (isLogFrom == "true") {
        if (feedback.trim() && email.trim() && validateEmail(email.trim())) {
            sendPost = true;
        }
    }
    else {
        if (feedback.trim() && email.trim() && validateEmail(email.trim())) {
            sendPost = true;
        }
    }
    return sendPost
}
var bcAjaxLoaderCount = 0;
var bcAjaxLoaderWatchdog = null;
var bcOverlayTimer = null;
var bcOverlayShown = false;
//Lets frequent background saves run without dimming the whole UI
var bcQuietLoaders = 0;
var bcSuppressedLoaderStarts = 0;
function bcShowOverlay() {
    bcOverlayShown = true;
    $("#overlay").stop(true, true).fadeIn(300);
    $("#loaderStatus").val("true");
}
function startAjaxLoader(isPercentVisible = false) {
    if (bcQuietLoaders > 0) {
        bcSuppressedLoaderStarts++;
        return;
    }
    bcAjaxLoaderCount++;
    if (bcAjaxLoaderCount === 1) {
        //Quick requests (tab switches, profile reads) finish well before this,
        //so they no longer flash the dimmer and feel instant
        clearTimeout(bcOverlayTimer);
        bcOverlayTimer = setTimeout(function () {
            bcOverlayTimer = null;
            if (bcAjaxLoaderCount > 0) { bcShowOverlay(); }
        }, 250);
        clearTimeout(bcAjaxLoaderWatchdog);
        //Safety net: never let the overlay spin forever if a request never completes
        bcAjaxLoaderWatchdog = setTimeout(function () {
            bcAjaxLoaderCount = 0;
            bcSuppressedLoaderStarts = 0;
            clearTimeout(bcOverlayTimer);
            bcOverlayTimer = null;
            if (bcOverlayShown) {
                bcOverlayShown = false;
                $("#overlay").stop(true, true).fadeOut(300);
            }
            $("#loaderStatus").val("false");
        }, 30000);
    }
    if (isPercentVisible) { startProgressIndicator(); }
}

function stopAjaxLoader(isPercentVisible = false) {
    if (bcSuppressedLoaderStarts > 0) {
        bcSuppressedLoaderStarts--;
        return;
    }
    if (bcAjaxLoaderCount > 0) {
        bcAjaxLoaderCount--;
        if (bcAjaxLoaderCount === 0) {
            clearTimeout(bcAjaxLoaderWatchdog);
            clearTimeout(bcOverlayTimer);
            bcOverlayTimer = null;
            if (bcOverlayShown) {
                bcOverlayShown = false;
                $("#overlay").stop(true, true).fadeOut(300);
            }
            $("#loaderStatus").val("false");
        }
    }
    if (isPercentVisible) { stopPressIndicator(); }
}

function startProgressIndicator() {
    progressintervalId = setInterval(
        function () {
            // We use the POST requests here to avoid caching problems (we could use the GET requests and disable the cache instead)
            $.post(
                "/home/GetDownloadProgress",
                function (progress) {

                    $("#lblProgressbar").html(progress + "%");
                }
            );
        },
        1000
    );
}

function stopPressIndicator() {
    $("#lblProgressbar").html("");
    clearInterval(progressintervalId);
    $("#lblProgressbar").html("");
}

//var MountainClickCount = 0;

//$(document).ajaxStart(function () { startAjaxLoader(); });
//$(document).ajaxComplete(function (event, jqxhr, settings) { stopAjaxLoader(); });

//scrollbar

function getLocalAutoUpdateSetting() {

    return $("#hdnAutuCheckforUpdate").val().toLowerCase() == "true" ? true : false;
}

function getAutoUpdateSetting() {
    $("#hdnAutuCheckforUpdate").val($("#frmAppSettings #CheckForUpdates").val());
    checkDeviceConnected();
    checkUPdateAvailable();
    //The vendor update server no longer exists, so skip the startup update
    //check entirely instead of waiting on a dead connection
}


jQuery(document).ready(function () {

    $("a").attr("draggable", false);

    $(".close_button_handler").click(function () {
        CloseBaseCamp();
    });
    $("#minFWVerionNo").click(function () {
        CloseBaseCamp();
    });
    $("#minFWVerionYes").click(function () {
        var currentDeviceType = $("#minFWDevice").val();       
        if (currentDeviceType == 'Everest') {
            $("#dvKeyBoardNotificationContainer").trigger('click');
        }
        else if (currentDeviceType == 'EverestMini') {
            $("#dvEverestMiniNotificationContainer").trigger('click');
        }
        else if (currentDeviceType == 'Makalu') {
            $("#dvMakaluNotificationContainer").trigger('click');
        }
        else if (currentDeviceType == 'Makalu67') {
            $("#dvMakalu67NotificationContainer").trigger('click');
        }
        else if (currentDeviceType == 'MacroPad') {
            $("#dvmacrokeydockNotificationContainer").trigger('click');
        }
        else if (currentDeviceType == 'DisplayPad') {
            $("#dvDisplayPadNotificationContainer").trigger('click');
        }
    });
    $(".maximize_button_handler").click(function () {

        //const { BrowserWindow } = require('electron').remote;
        //// Retrieve focused window
        //var theWindow = BrowserWindow.getFocusedWindow();

        const { ipcRenderer } = require("electron");

        if ($("#btnMaximize").hasClass("fa-window-maximize")) {
            //theWindow.setFullScreen(true);
            //theWindow.maximize();
            const reply = ipcRenderer.sendSync("bc_maximize", "maximize");

            $("#btnMaximize").removeClass("fa-window-maximize");
            $("#btnMaximize").addClass("fa-window-restore");
            $(".maximize_button_handler").attr("title", getMessageByKey('Restore'));
        }
        else {
            $("#btnMaximize").removeClass("fa-window-restore");
            $("#btnMaximize").addClass("fa-window-maximize");
            $(".maximize_button_handler").attr("title", getMessageByKey('Maximize'));
            //theWindow.setFullScreen(false);
            //theWindow.unmaximize();
            const reply = ipcRenderer.sendSync("bc_maximize", "unmaximize");
        }
    });

    $(".minimize_button_handler").click(function () {
        //const { BrowserWindow } = require('electron').remote;
        //// Retrieve focused window
        //var theWindow = BrowserWindow.getFocusedWindow();
        //// Execute common tasks

        const { ipcRenderer } = require("electron");

        if ($("#MinimizetoTray").is(':checked') == true) {
            const reply = ipcRenderer.sendSync("bc_minimize", "true");
            //theWindow.setSkipTaskbar(true);
        }
        else {
            //theWindow.setSkipTaskbar(false);
            const reply = ipcRenderer.sendSync("bc_minimize", "false");
        }
        // Minimize
        //theWindow.minimize();
    });

    //jQuery('.scrollbar-macosx').scrollbar();    

    afterEachRefresh();

    $("[data-tooltip]").each(function () {
        $(this).attr('data-tooltip', $(this).data("tooltip").replace("#*NL#*", "\n"));
    });

    $("#dvBaseCampNotificationContainer").on("click", function () {

        if ($(event.target)[0].tagName == "DIV") {
            return;
        }
        $("#settings_tab").click();

    });

    $("#dvKeyBoardNotificationContainer").on("click", function () {
        if ($(event.target)[0].tagName == "DIV") {
            return;
        }
        $("#pills-tab #everest_tab").click();

        checkProfileLoaded = setInterval(function () { // Wait till profile created.
            // if ($("#tab-everest #profile_tab").hasClass('active')) {
            if ($('#tab-everest #profile-tab a').length > 0) {
                clearInterval(checkProfileLoaded);
                $("#hdnNotificationUpdateClick").val("1");
                $("#tab-everest #ev_settings_tab").click();
            }
            // }
            //else { // Already profile created.
            //    clearInterval(checkProfileLoaded);
            //    $("#tab-everest #settings_tab").click();
            //}
        }, 50);
        //setTimeout(function () {
        //    
        //}, 1000);

    });
    // M67 notification click
    $("#dvMakalu67NotificationContainer").on("click", function () {
        if ($(event.target)[0].tagName == "DIV") {
            return;
        }
        $("#pills-tab #makalu67_tab").click();
        $("#hdnFirwwareNitificationClick").val('1');
        checkProfileLoaded = setInterval(function () { // Wait till profile created.

            if ($('#tab-makalu67 #profile-tab a').length > 0) {
                clearInterval(checkProfileLoaded);
                $("#hdnNotificationUpdateClick").val("1");
                $("#tab-makalu67 #m67_settings_tab").click();
            }

        }, 50);
    });

    // Makalu notification click
    $("#dvMakaluNotificationContainer").on("click", function () {
        if ($(event.target)[0].tagName == "DIV") {
            return;
        }
        $("#pills-tab #makalu_tab").click();
        $("#hdnFirwwareNitificationClick").val('1');
        checkProfileLoaded = setInterval(function () { // Wait till profile created.

            if ($('#tab-makalu #profile-tab a').length > 0) {
                clearInterval(checkProfileLoaded);
                $("#hdnNotificationUpdateClick").val("1");
                $("#tab-makalu #m_settings_tab").click();
            }

        }, 50);
    });
    //
    //EverestMini notification click
    $("#dvEverestMiniNotificationContainer").on("click", function () {
        if ($(event.target)[0].tagName == "DIV") {
            return;
        }
        $("#pills-tab #everestmini_tab").click();
        $("#hdnFirwwareNitificationClick").val('1');
        checkProfileLoaded = setInterval(function () { // Wait till profile created.

            if ($('#tab-everestmini #profile-tab a').length > 0) {
                clearInterval(checkProfileLoaded);
                $("#hdnNotificationUpdateClick").val("1");
                $("#tab-everestmini #mini60_settings_tab").click();
            }

        }, 50);
    });
    // Mcaropad notification click
    $("#dvmacrokeydockNotificationContainer").on("click", function () {
        if ($(event.target)[0].tagName == "DIV") {
            return;
        }
        if ($("#pills-tab #li_macrokeydock_tab").is(":visible")) {
            $("#pills-tab #macrokeydock_tab").click();
            $("#hdnFirwwareNitificationClick").val('1');
            checkProfileLoaded = setInterval(function () { // Wait till profile created.

                if ($('#tab-macrokeydock #profile-tab a').length > 0) {
                    clearInterval(checkProfileLoaded);
                    $("#hdnNotificationUpdateClick").val("1");
                    $("#tab-macrokeydock #macropad_settings_tab").click();
                }

            }, 50);
        }
        //for Multiple Macropad
        if ($("#pills-tab #ddl_li_macrokeydock_tab").is(":visible")) {
            $("#pills-tab #macrokeydock_tab_" + CurrentMPDeviceId).click();
            $("#hdnFirwwareNitificationClick").val('1');
            checkProfileLoaded = setInterval(function () { // Wait till profile created.

                if ($('#tab-macrokeydock #profile-tab a').length > 0) {
                    clearInterval(checkProfileLoaded);
                    $("#hdnNotificationUpdateClick").val("1");
                    $("#tab-macrokeydock #macropad_settings_tab").click();
                }

            }, 50);
        }
    });
    // Displaypad notification click
    $("#dvDisplayPadNotificationContainer").on("click", function () {
        debugger;
        if ($(event.target)[0].tagName == "DIV") {
            return;
        }
        //For single displaypad
        if ($("#pills-tab #li_displaypad_tab").is(":visible")) {
            $("#pills-tab #displaypad_tab").click();
            $("#hdnFirwwareNitificationClick").val('1');
            checkProfileLoaded = setInterval(function () { // Wait till profile created.

                if ($('#tab-displaypad #profile-tab a').length > 0) {
                    clearInterval(checkProfileLoaded);
                    $("#hdnNotificationUpdateClick").val("1");
                    $("#tab-displaypad #displaypad_settings_tab").click();
                }

            }, 50);
        }
        //for Multiple displaypad
        if ($("#pills-tab #ddl_li_displaypad_tab").is(":visible")) {
            $("#pills-tab #displaypad_tab_" + CurrentDPDeviceId).click();
            $("#hdnFirwwareNitificationClick").val('1');

            checkProfileLoaded = setInterval(function () { // Wait till profile created.

                if ($('#tab-displaypad #profile-tab a').length > 0) {
                    clearInterval(checkProfileLoaded);
                    $("#hdnFirwwareNitificationClick").val('1');
                    $("#tab-displaypad #displaypad_settings_tab").click();
                }

            }, 50);
        }
    });

    //$("#home_tab").focusin(function () {
    //    MountainClickCount = 0;
    //});

    //$("#home_tab").on("click", function () {
    //    MountainClickCount++;
    //    if (MountainClickCount == 5) {
    //        $.ajax({
    //            type: "GET",
    //            url: 'Home/GetYetiModeInfo',
    //            success: function (result, status, xhr) {
    //                if (result.data == true) {
    //                    $('#InformationModalHeader').text(getMessageByKey('YetiModepopuptitle'));
    //                    $('#InformationModalMessage').text(getMessageByKey('YetiModepopuptext'));
    //                    $('#InformationModal').modal('show');
    //                }
    //                //console.log(result.data);
    //            },
    //            error: function (xhr, status, error) {
    //            }
    //        });
    //    }
    //});

    $(".nav-link").removeClass("active");
    $("#home_tab").trigger("click");

    setTimeout(function () { getAutoUpdateSetting(); }, 500);

    //RestoreWindowState();
});

$(document).on("click", ".customize-click", function () {

    var devicename = $(this).attr("data-device");
    if (devicename == "makalu") {
        $("#makalu_tab").click();
    }
    else if (devicename == "makalu67") {
        $("#makalu67_tab").click();
    }
    else if (devicename == "everest") {
        $("#everest_tab").click();
    }
    else if (devicename == "everestmini") {
        $("#everestmini_tab").click();
    }
    else if (devicename == "macropad") {
        if ($("#pills-tab #li_macrokeydock_tab").is(":visible")) {
            $("#macrokeydock_tab").trigger('click');
        }
        else if ($("#pills-tab #ddl_li_macrokeydock_tab").is(":visible")) {
            var deviceid = $(this).attr('data-deviceid');
            if (deviceid && deviceid > 0) {
                $("#macrokeydock_tab_" + deviceid).trigger('click');
            }
            else {
                $("#macrokeydock_tab_1").trigger('click');
            }
        }
    }
    else if (devicename == "displaypad") {
        if ($("#pills-tab #li_displaypad_tab").is(":visible")) {
            $("#displaypad_tab").trigger('click');
        }
        else if ($("#pills-tab #ddl_li_displaypad_tab").is(":visible")) {
            var deviceid = $(this).attr('data-deviceid');
            if (deviceid && deviceid > 0) {
                $("#displaypad_tab_" + deviceid).trigger('click');
            }
            else {
                $("#displaypad_tab_1").trigger('click');
            }
        }
    }
});

function checkUPdateAvailable() {
    //$("#app_checkforupdates").hide();
    $("#btnUpdate").addClass('hide-content');
    $("#UpdateAvailableInfo").addClass('hide-content');
}

const EffectDirection = { "Up": 0, "Down": 1, "Left": 2, "Right": 3 };

$(document).on('click', '.custom-close', function () {
    $(this).closest(".custom-social-proof").stop().fadeToggle('slow');
});


//Developer's js code starts from here..

//put the aap in system tray
function GetCmdArgsandSetWindow() {
    try {

        const { ipcRenderer } = require("electron");

        //Check launch args
        ipcRenderer.send("bc-launch-msg", 'launch');

        ipcRenderer.on('On-launch-reply', (event, arg) => {
            if (arg == true) {
                writeLogForSystemTray("Base Camp started as hidden in tray");
            }
            else {
                writeLogForSystemTray("Base Camp started as put in task bar");
            }
        });

        ipcRenderer.on('On-UnLock-Screen-reply', (event, arg) => {
            // Screen is unlocked, do something else
            console.log("On-UnLock-Screen-reply");
            checkDeviceConnected();
            setTimeout(function () {
                GetAnimationFromHW();
                GetAnimationFromHWForEverestMini();
                GetAnimationFromHWForMacroPad();
            }, 1000);
        });        

        //const remote = require('electron').remote;
        //var startMinimized = (remote.process.argv || []).indexOf('--hidden') !== -1;
        //if (startMinimized == true) {
        //    const { BrowserWindow } = require('electron').remote;
        //    // Retrieve focused window
        //    var theWindow = BrowserWindow.getFocusedWindow();
        //    // Minimize
        //    theWindow.minimize();
        //    theWindow.setSkipTaskbar(true);
        //    writeLogForSystemTray("Base Camp started as hidden in tray");
        //}
        //else {
        //    writeLogForSystemTray("Base Camp started as put in task bar");
        //}

        ////Detects the system state
        //const { powerMonitor } = require('electron').remote;
        //powerMonitor.addListener('lock-screen', () => {
        //    // Screen is locked, do something
        //});
        //powerMonitor.addListener('unlock-screen', () => {
        //    // Screen is unlocked, do something else
        //    checkDeviceConnected();
        //    setTimeout(function () {
        //        GetAnimationFromHW();
        //        GetAnimationFromHWForEverestMini();
        //        GetAnimationFromHWForMacroPad();
        //    }, 1000);
        //});
    }
    catch (err) {
        writeLogForSystemTray(err.message);
    }
}

//put the aap in system tray from renderer process
function PutAppInTray() {
    try {
        const { ipcRenderer } = require("electron");
        var reply = ipcRenderer.sendSync("put-in-tray", "tray");
        console.log(reply);
        //const { app, BrowserWindow, nativeImage, Menu, Tray } = require('electron').remote;
        ////console.log(app.getAppPath());		
        //const path = require('path');
        //var rootpath = path.dirname(app.getAppPath());
        ////console.log(rootpath);
        //writeLogForSystemTray(rootpath);
        //var imgPath = rootpath + "/bin/Mountain.ico";
        //writeLogForSystemTray(imgPath);
        //var imageOBJ = nativeImage.createFromPath(imgPath);
        //let tray = new Tray(imageOBJ);
        //tray.setToolTip("Mountain Base Camp™");
        //tray.on("click", () => {
        //    //console.log("Clicked on open");
        //    //app.show();
        //    showBaseCamp();
        //});
        //const trayMenuTemplate = [
        //    {
        //        label: 'Open Base Camp™',
        //        click: function () {
        //            //console.log("Clicked on open");
        //            //app.show();
        //            showBaseCamp();
        //        }
        //    },
        //    {
        //        label: 'Exit',
        //        click: function () {
        //            //console.log("Clicked on exit");
        //            //app.quit();
        //            CloseBaseCamp()
        //        }
        //    }
        //]

        //let trayMenu = Menu.buildFromTemplate(trayMenuTemplate);
        //tray.setContextMenu(trayMenu);
        //writeLogForSystemTray("Base Camp icon added in tray");
    }
    catch (err) {
        writeLogForSystemTray(err.message);
    }
}
function writeLogForSystemTray(log) {
    var url = 'Home/WriteLogForSystemTray?log=' + log;
    CallMethodGETAsyncWithoutSpinner(url,
        function (result, status, xhr) {
        },
        function (result, status, xhr) {
        },
    );
}

function showBaseCamp() {
    $.ajax({
        type: "GET",
        url: 'BaseCamp/ShowBaseCampApp',
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

            }
        },
        error: function (xhr, status, error) {
        }
    });
}

function CloseBaseCamp() {
    $.ajax({
        type: "GET",
        url: 'BaseCamp/CloseBaseCampApp',
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

            }
        },
        error: function (xhr, status, error) {
        }
    });
}


//Restore the state on reload
function RestoreWindowState() {
    try {
        const { BrowserWindow } = require('electron').remote;
        // Retrieve focused window
        var theWindow = BrowserWindow.getFocusedWindow();
        theWindow.unmaximize();
        theWindow.setSize(1280, 720);
        theWindow.setMinimumSize(1280, 720);
        theWindow.center();
        $(".maximize_button_handler").attr("title", getMessageByKey('Maximize'));
    }
    catch {

    }
}

function GetConnectedMalaku() {
    $.ajax({
        type: "GET",
        url: 'Home/GetConnectedMakalu',
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {

                var data = result;
                if (data.includes("No Device")) {
                    $('.product .makalu').css("background", "grey");
                }
                else {
                    $('.product .makalu').removeAttr("style");
                }

            }
        },
        error: function (xhr, status, error) {
        }
    });
}

function GetConnectedEverest() {
    $.ajax({
        type: "GET",
        url: 'Home/GetConnectedEverest',
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                if (result == "True") {
                    $('.product .everest').removeAttr("style");
                }
                else {
                    $('.product .everest').css("background", "grey");
                }

            }
        },
        error: function (xhr, status, error) {
        }
    });
}


function GetAppSettings() {
    $("#tab-settings .dropdown").addClass('dropup');
}

// START ===== Device Connection status - Websocket - By Jigar =======
var displayM67FirmwareUpdatePopup = true;
var displayMakaluFirmwareUpdatePopup = true;
var displayEverestFirmwareUpdatePopup = true;
var displayEverestMiniFirmwareUpdatePopup = true;
var displayDisplayPadFirmwareUpdatePopup = true;
var displayMacroPadFirmwareUpdatePopup = true;
var MacroPadConnectedDeviceIds = [];
var DisplayPadConnectedDeviceIds = [];
function checkDeviceConnected() {

    //if ($("#IsEverestConnected").val().toLowerCase() == "true") {
    //    $('.product .everest').removeAttr("style");
    //}
    //else {
    //    $('.product .everest').css("background", "grey");
    //}
    var getWebSocketMessages = function (onMessageReceived) {
        var scheme = document.location.protocol == "https:" ? "wss" : "ws";
        var url = `` + scheme + `://${location.host}/home/CheckDeviceConnected`
        console.log('url is: ' + url);

        var webSocket = new WebSocket(url);

        webSocket.onmessage = onMessageReceived;
        webSocket.onclose = (event) => {
            webSocket = null;
        };
    };

    var strConnectedcount = 0;
    getWebSocketMessages(function (message) {
        strConnectedcount++;
        if (message != null && message.data != null) {

            var deviceConnected = JSON.parse(message.data);
            //Makalu and Everest connected or not Start
            $("#IsEverestConnected").val(deviceConnected.IsEverestConnected);
            $("#IsEverestMiniConnected").val(deviceConnected.IsEverestMiniConnected);
            $("#IsDisplayPadConnected").val(deviceConnected.IsDisplayPadConnected);
            $("#IsMacroPadConnected").val(deviceConnected.IsMacroPadConnected);
            let DisplayPadDeviceIds = deviceConnected.DeviceDisplayPadCount;
            let MacroPadDeviceIds = deviceConnected.DeviceMacroPadCount;
            //if (deviceConnected.IsEverestConnected) {
            //             $('.product .everest').removeAttr("style");
            //         }
            //         else {
            //             $('.product .everest').css("background", "grey");
            //         }


            if (deviceConnected.DisplayOnlyConnectedDevices == 0) { //always display device section
                $("#dvNoDeviceConnected").hide();
                $("#dvHomeDeviceSection").show();
                MacroPadDeviceIds = [1]
                DisplayPadDeviceIds = [1]
                addOwlItem('#dvEverestSection', 0, strConnectedcount);
                addOwlItem('#dvEverestminiSection', 1, strConnectedcount);
                if (JSON.stringify(MacroPadConnectedDeviceIds) != JSON.stringify(MacroPadDeviceIds)) {
                    MacroPadConnectedDeviceIds = MacroPadDeviceIds;
                    addToggleMenuItem("MacroPad", MacroPadDeviceIds);
                    addOwlItem('#dvMacrodockSec', 2, strConnectedcount, MacroPadDeviceIds);
                }
                if (JSON.stringify(DisplayPadConnectedDeviceIds) != JSON.stringify(DisplayPadDeviceIds)) {
                    DisplayPadConnectedDeviceIds = DisplayPadDeviceIds;
                    addToggleMenuItem("DisplayPad", DisplayPadDeviceIds);
                    addOwlItem('#dvDisplayPadSec', 3, strConnectedcount, DisplayPadDeviceIds);
                }
                addOwlItem('#dvMakaluSection', 4, strConnectedcount);
                addOwlItem('#dvMakalu67Section', 5, strConnectedcount);
                //addOwlItem('#dvMacrodockSec', 4, strConnectedcount, MacroPadDeviceIds);
                // addOwlItem('#dvDisplayPadSec', 5, strConnectedcount, DisplayPadDeviceIds);
                if (MacroPadDeviceIds && MacroPadDeviceIds.length > 0) {
                    if (MacroPadDeviceIds.length > 1) {
                        $("#ddl_li_macrokeydock_tab").show();
                        $("#li_macrokeydock_tab").hide();
                    }
                    else {
                        $("#ddl_li_macrokeydock_tab").hide();
                        $("#li_macrokeydock_tab").show();
                    }
                }
                else {
                    $("#ddl_li_macrokeydock_tab").hide();
                    $("#li_macrokeydock_tab").show();
                }
                if (JSON.stringify(MacroPadConnectedDeviceIds) != JSON.stringify(MacroPadDeviceIds)) {
                    MacroPadConnectedDeviceIds = MacroPadDeviceIds;
                    addToggleMenuItem("MacroPad", MacroPadDeviceIds)
                }

                if (DisplayPadDeviceIds && DisplayPadDeviceIds.length > 0) {
                    if (DisplayPadDeviceIds.length > 1) {
                        $("#ddl_li_displaypad_tab").show();
                        $("#li_displaypad_tab").hide();
                    }
                    else {
                        $("#ddl_li_displaypad_tab").hide();
                        $("#li_displaypad_tab").show();
                    }
                }
                else {
                    $("#ddl_li_displaypad_tab").hide();
                    $("#li_displaypad_tab").show();
                }
                if (JSON.stringify(DisplayPadConnectedDeviceIds) != JSON.stringify(DisplayPadDeviceIds)) {
                    DisplayPadConnectedDeviceIds = DisplayPadDeviceIds;
                    addToggleMenuItem("DisplayPad", DisplayPadDeviceIds)
                }
                $("#makalu_tab").show();
                $("#makalu67_tab").show();
                $("#everest_tab").show();
                $("#everestmini_tab").show();
                $("#li_macrokeydock_tab").show();
                $("#li_displaypad_tab").show();

            }
            else if (deviceConnected.DisplayOnlyConnectedDevices == 1) {
                //if device connected then only display device section
                $("#makalu_tab").hide();
                $("#everest_tab").hide();
                $("#everestmini_tab").hide();
                $("#makalu67_tab").hide();
                $("#li_macrokeydock_tab").hide();
                $("#li_displaypad_tab").hide();
                $("#ddl_li_macrokeydock_tab").hide();
                $("#ddl_li_displaypad_tab").hide();

                //Everest Max
                if (deviceConnected.IsEverestConnected) {
                    $("#everest_tab").show();
                    addOwlItem('#dvEverestSection', 0, strConnectedcount);
                    SetDashboardEverestImages(deviceConnected.IsMMDocInsertedinRightSide, deviceConnected.IsMMDocInsertedinLeftSide, deviceConnected.IsNumpadInsertedinRightSide, deviceConnected.IsNumpadInsertedinLeftSide);
                }
                else { // if Everest section is active then make home section active
                    removeOwlItem("#dvEverestSection", strConnectedcount);
                    if ($("#pills-tab #everest_tab").hasClass('active')) {

                        $("#pills-tab #home_tab").trigger("click");
                    }
                }


                if (deviceConnected.IsEverestMiniConnected) {
                    $("#everestmini_tab").show();
                    addOwlItem('#dvEverestminiSection', 1, strConnectedcount);
                }
                else { // if Everestmini section is active then make home section active
                    removeOwlItem("#dvEverestminiSection", strConnectedcount);
                    if ($("#pills-tab #everestmini_tab").hasClass('active')) {

                        $("#pills-tab #home_tab").trigger("click");
                    }
                }

                if (deviceConnected.IsMacroPadConnected) {
                    //$("#macrokeydock_tab").show();
                    if (MacroPadDeviceIds && MacroPadDeviceIds.length > 0) {
                        if (MacroPadDeviceIds.length > 1) {
                            $("#ddl_li_macrokeydock_tab").show();
                            $("#li_macrokeydock_tab").hide();
                        }
                        else {
                            $("#ddl_li_macrokeydock_tab").hide();
                            $("#li_macrokeydock_tab").show();
                        }
                    }
                    else {
                        $("#ddl_li_macrokeydock_tab").hide();
                        $("#li_macrokeydock_tab").show();
                    }
                    if (JSON.stringify(MacroPadConnectedDeviceIds) != JSON.stringify(MacroPadDeviceIds)) {
                        MacroPadConnectedDeviceIds = MacroPadDeviceIds;
                        addToggleMenuItem("MacroPad", MacroPadDeviceIds);
                        addOwlItem('#dvMacrodockSec', 2, strConnectedcount, MacroPadDeviceIds);
                    }
                }
                else { // if Everestmini section is active then make home section active
                    removeOwlItem("#dvMacrodockSec", strConnectedcount);
                    if ($("#pills-tab #macrokeydock_tab").hasClass('active')) {

                        $("#pills-tab #home_tab").trigger("click");
                    }
                }

                if (deviceConnected.IsDisplayPadConnected) {
                    //$("#displaypad_tab").show();
                    if (DisplayPadDeviceIds && DisplayPadDeviceIds.length > 0) {
                        if (DisplayPadDeviceIds.length > 1) {
                            $("#ddl_li_displaypad_tab").show();
                            $("#li_displaypad_tab").hide();
                        }
                        else {
                            $("#ddl_li_displaypad_tab").hide();
                            $("#li_displaypad_tab").show();
                        }
                    }
                    else {
                        $("#ddl_li_displaypad_tab").hide();
                        $("#li_displaypad_tab").show();
                    }
                    if (JSON.stringify(DisplayPadConnectedDeviceIds) != JSON.stringify(DisplayPadDeviceIds)) {
                        DisplayPadConnectedDeviceIds = DisplayPadDeviceIds;
                        addToggleMenuItem("DisplayPad", DisplayPadDeviceIds);
                        addOwlItem('#dvDisplayPadSec', 3, strConnectedcount, DisplayPadDeviceIds);
                    }

                }
                else { // if Everestmini section is active then make home section active
                    removeOwlItem("#dvDisplayPadSec", strConnectedcount);
                    if ($("#pills-tab #displaypad_tab").hasClass('active')) {

                        $("#pills-tab #home_tab").trigger("click");
                    }
                }
                if (deviceConnected.IsMakaluConnected) {
                    $("#makalu_tab").show();
                    addOwlItem('#dvMakaluSection', 4, strConnectedcount);
                }
                else { // if Makalu section is active then make home section active
                    removeOwlItem("#dvMakaluSection", strConnectedcount);
                    if ($("#pills-tab #makalu_tab").hasClass('active')) {

                        $("#pills-tab #home_tab").trigger("click");
                    }
                }

                if (deviceConnected.IsMakalu67Connected) {
                    $("#makalu67_tab").show();
                    addOwlItem('#dvMakalu67Section', 5, strConnectedcount);
                }
                else { // if Makalu67 section is active then make home section active
                    removeOwlItem("#dvMakalu67Section", strConnectedcount);
                    if ($("#pills-tab #makalu67_tab").hasClass('active')) {

                        $("#pills-tab #home_tab").trigger("click");
                    }
                }

            }

            //========Home Page Device CSS===========================
            $("#dvHomeDeviceSection .product-detail:visible").each(function (index) {
                $(this).css("margin-right", "5px");
                $(this).css("margin-left", "5px");
                //if (index % 2 === 0) //even
                //{
                //    $(this).css("margin-right", "20px");
                //}
                //else {
                //    $(this).css("margin-right", "");
                //}
            });

            //if ($("#dvHomeDeviceSection .product-detail:visible").length <= 2) {
            //    $(".dashboard .product .scroll-wrapper > .scroll-content").css("min-height", "325px");
            //}
            //else {
            //    $(".dashboard .product .scroll-wrapper > .scroll-content").css("min-height", "");
            //}


            //var divcount = 0;
            //$(".product-detail:visible").each(function () {
            //    divcount += 1;
            //    if (divcount >= 3) {
            //        $(this).css('margin-top', '90px');
            //    } else {
            //        $(this).css('margin-top', '0px');
            //    }
            //});
            //========== Home page device css end===================

            //Everest
            if (deviceConnected.IsEverestConnected) {
                SetEverestUI(deviceConnected);
            }

            //Everest60
            if (deviceConnected.IsEverestMiniConnected) {
                if (deviceConnected.IsNumpadInsertedinRightSideEverestMini || deviceConnected.IsNumpadInsertedinLeftSideEverestMini) // NumPad Connected
                {
                    if (deviceConnected.IsNumpadInsertedinRightSideEverestMini) { // show Rightside
                        $("#imgEverest60Home").attr('src', '/images/Everest60/everest_60_home.png');
                    }
                    else if (deviceConnected.IsNumpadInsertedinLeftSideEverestMini) {
                        $("#imgEverest60Home").attr('src', '/images/Everest60/EV60_NumpadLeft.png');
                    }
                } else {
                    $("#imgEverest60Home").attr('src', '/images/Everest60/EV60_NoNumpad.png');
                }
                if ($("#pills-tab #everestmini_tab").is(":visible")) // Everest Mini Connected
                {
                    if (getLocalAutoUpdateSetting()) {
                        if (displayEverestMiniFirmwareUpdatePopup) {
                            displayEverestMiniFirmwareUpdatePopup = false;
                            setTimeout(function () { checkEverestMiniFirmwareAvailable(); }, 4500);

                        }
                    }
                }
                else {
                    $("#everestmini_notification").hide();
                    displayEverestMiniFirmwareUpdatePopup = true;
                }

                if ($("#pills-tab #everestmini_tab").hasClass("active")) // if Everest tab active and keybinding active
                {
                    if (deviceConnected.IsNumpadInsertedinRightSideEverestMini || deviceConnected.IsNumpadInsertedinLeftSideEverestMini) // NumPad Connected
                    {

                        if (deviceConnected.IsNumpadInsertedinRightSideEverestMini) { // show Rightside
                            if ($('#mini60_key_t #dvkeyboardRightContent:visible').hasClass('NumPadLeft')) {
                                $('#mini60_key_t #dvkeyboardRightContent:visible').insertAfter('#mini60_key_t #dvkeyboardLeftContent:visible'); //Everest KeyBinding
                                $('#mini60_key_t #dvkeyboardRightContent:visible').removeClass('NumPadLeft');
                            }
                        }
                        else if (deviceConnected.IsNumpadInsertedinLeftSideEverestMini) {
                            if (!$('#mini60_key_t #dvkeyboardRightContent:visible').hasClass('NumPadLeft')) {
                                $('#mini60_key_t #dvkeyboardRightContent:visible').insertBefore('#mini60_key_t #dvkeyboardLeftContent:visible'); //Everest KeyBinding

                                $('#mini60_key_t #dvkeyboardRightContent:visible').addClass('NumPadLeft');
                            }
                        }
                        $("#mini60_key_t #dvkeyboardLeftContent").removeAttr("style");//Everest KeyBinding
                        $("#mini60_key_t #dvkeyboardRightContent").show();//Everest KeyBinding


                    }
                    else {
                        $("#mini60_key_t #dvkeyboardLeftContent").css({ "max-width": "640px" }); //Everest KeyBinding
                        $("#mini60_key_t #dvkeyboardRightContent").hide(); //KeyBinding

                    }

                    //EverestMini Lighting
                    if ($("#tab-everestmini #mini60_lighting_tab").hasClass("active")) // if Everest tab active and Lighting tab active
                    {
                        var effectName = $('#frmEverestMini60 input[name="EffectName"]').val();
                        if (effectName === "Custom") {
                            $('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_top').show();
                            $('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_bottom').show();
                            $('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_left').show();
                            $('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_right').show();
                        }
                        else {
                            $('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_top').hide();
                            $('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_bottom').hide();
                            $('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_left').hide();
                            $('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_right').hide();
                        }


                        // NumPad Connected
                        if (deviceConnected.IsNumpadInsertedinRightSideEverestMini || deviceConnected.IsNumpadInsertedinLeftSideEverestMini) {
                            if (deviceConnected.IsNumpadInsertedinRightSideEverestMini) { // show Rightside
                                if ($('#mini60_lighting_t #dvkeyboardRightContent:visible').hasClass('NumPadLeft')) {
                                    $('#mini60_lighting_t #dvkeyboardRightContent:visible').insertAfter('#mini60_lighting_t #dvkeyboardLeftContent:visible');
                                    $('#mini60_lighting_t #dvkeyboardRightContent:visible').removeClass('NumPadLeft');
                                }
                                if (effectName === "Custom") {
                                    //$('#e_lighting_t #dvkeyboardLeftContent .led_lights_left').show();
                                    //$('#e_lighting_t #dvkeyboardLeftContent .led_lights_right').show();

                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_top').show();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_bottom').show();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_left').show();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_right').show();

                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });

                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-left": "22px" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "22px" });
                                }
                                else {
                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });

                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_top').hide();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_bottom').hide();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_left').hide();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_right').hide();
                                }
                            }
                            else if (deviceConnected.IsNumpadInsertedinLeftSideEverestMini) {
                                if (!$('#mini60_lighting_t #dvkeyboardRightContent:visible').hasClass('NumPadLeft')) {
                                    $('#mini60_lighting_t #dvkeyboardRightContent:visible').insertBefore('#mini60_lighting_t #dvkeyboardLeftContent:visible');
                                    $('#mini60_lighting_t #dvkeyboardRightContent:visible').addClass('NumPadLeft');
                                }
                                if (effectName === "Custom") {
                                    //$('#e_lighting_t #dvkeyboardLeftContent .led_lights_left').show();
                                    //$('#e_lighting_t #dvkeyboardLeftContent .led_lights_right').show();

                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_top').show();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_bottom').show();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_left').show();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_right').show();

                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });

                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-right": "22px" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "22px" });
                                }
                                else {
                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                                    $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                                    $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });

                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_top').hide();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_bottom').hide();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_left').hide();
                                    $('#mini60_lighting_t #dvkeyboardRightContent .led_lights_right').hide();
                                }
                            }
                            //$("#e_lighting_t #dvkeyboardLeftContent").removeAttr("style");
                            $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "max-width": "" });
                            $("#mini60_lighting_t #dvkeyboardRightContent").show();
                        }
                        else {
                            $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "max-width": "640px" });
                            $("#mini60_lighting_t #dvkeyboardRightContent").hide();

                            $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                            $("#mini60_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                            $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                            $("#mini60_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });
                        }

                    }

                }

                //Referesh Everest60 Lighting effect if user chnages from the HW
                if (deviceConnected.IsRefreshEverest60Effect) {
                    if ($("#pills-tab #everestmini_tab").is(":visible") && $("#pills-tab #everestmini_tab").hasClass("active") && $("#tab-everestmini #mini60_lighting_tab").hasClass("active")) {
                        $("#tab-everestmini #mini60_lighting_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/EverestMini/Everest60EffectFlagChanged",
                        function () {
                        }
                    );
                }

                if (deviceConnected.IsRefreshEverest60Profile) {

                    if ($("#pills-tab #everestmini_tab").is(":visible") && $("#pills-tab #everestmini_tab").hasClass("active")) {
                        $("#pills-tab #everestmini_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/EverestMini/Everest60ProfileUIChangedFlag",
                        function () {
                        }
                    );

                }

            }

            //Makalu67
            if (deviceConnected.IsMakalu67Connected) {

                if ($("#pills-tab #makalu67_tab").is(":visible")) // Makalu67 Connected
                {
                    if (getLocalAutoUpdateSetting()) {
                        if (displayM67FirmwareUpdatePopup) {
                            displayM67FirmwareUpdatePopup = false;
                            setTimeout(function () { checkM67FirmwareAvailable(); }, 3000);

                        }
                    }
                }
                else {
                    $("#mouse_notification").hide();
                    displayM67FirmwareUpdatePopup = true;
                }

                // Refresh Makalu Setting if User changed DPI from Mouse

                if (deviceConnected.IsRefreshMakalu67DPI) {

                    if ($("#pills-tab #makalu67_tab").is(":visible") && $("#pills-tab #makalu67_tab").hasClass("active") && $("#tab-makalu67 #m67_settings_tab").hasClass("active")) {
                        $("#tab-makalu67 #m67_settings_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/home/Makalu67DPIFlagChanged",
                        function () {
                        }
                    );

                }

                // Refresh Makalu Lighting on Effect Changed from hardware callback
                if (deviceConnected.IsRefreshMakalu67Lighting) {

                    if ($("#pills-tab #makalu67_tab").is(":visible") && $("#pills-tab #makalu67_tab").hasClass("active") && $("#tab-makalu67 #m67_lighting_tab").hasClass("active")) {
                        $("#tab-makalu67 #m67_lighting_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/home/Makalu67LightingFlagChanged",
                        function () {
                        }
                    );

                }

                if (deviceConnected.IsRefreshMakalu67Profile) {
                    if ($("#pills-tab #makalu67_tab").is(":visible") && $("#pills-tab #makalu67_tab").hasClass("active")) {
                        $("#makalu67_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/home/Makalu67ProfileFlagChanged",
                        function () {
                        }
                    );
                }

                if (deviceConnected.IsRefreshMakalu67Reset) {
                    if ($("#pills-tab #makalu67_tab").is(":visible") && $("#pills-tab #makalu67_tab").hasClass("active")) {
                        $("#makalu67_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/home/Makalu67ResetFlagChanged",
                        function () {
                        }
                    );
                }

            }

            //Makalu
            if (deviceConnected.IsMakaluConnected) {

                if ($("#pills-tab #makalu_tab").is(":visible"))// Makalu Connected
                {
                    if (getLocalAutoUpdateSetting()) {
                        if (displayMakaluFirmwareUpdatePopup) {
                            displayMakaluFirmwareUpdatePopup = false;
                            setTimeout(function () { checkMakaluFirmwareAvailable(); }, 3500);

                        }
                    }
                }
                else {
                    $("#makalu_notification").hide();
                    displayMakaluFirmwareUpdatePopup = true;
                }

                if ($("#pills-tab #home_tab").hasClass("active")) {
                    var hdnBettaryPercentage = $('#hdnBettaryPercentage').val();
                    if (parseInt(deviceConnected.MakaluBatteryPercentage) > 0) {
                        $("#makalubattery").html(deviceConnected.MakaluBatteryPercentage + "%");
                        $('#hdnBettaryPercentage').val(deviceConnected.MakaluBatteryPercentage);
                    }
                    else {
                        if (parseInt(hdnBettaryPercentage) > 0) {
                            $("#makalubattery").html(hdnBettaryPercentage + '%');
                        }
                    }
                    var batteryper = parseInt(deviceConnected.MakaluBatteryPercentage);
                    SetBatteryImage(deviceConnected.MakaluConnectionMode, batteryper, "#makalubatteryimg");
                }

                if ($("#pills-tab #makalu_tab").hasClass("active") && $("#tab-makalu #m_settings_tab").hasClass("active")) {
                    var hdnBettaryPercentage = $('#hdnBettaryPercentage').val();
                    if (parseInt(deviceConnected.MakaluBatteryPercentage) > 0) {
                        $("#batteryPercentage").html(deviceConnected.MakaluBatteryPercentage + "%");
                        $('#hdnBettaryPercentage').val(deviceConnected.MakaluBatteryPercentage);
                    } else {
                        if (parseInt(hdnBettaryPercentage) > 0) {
                            $("#batteryPercentage").html(hdnBettaryPercentage + '%');
                        }
                    }
                    var batteryper = parseInt(deviceConnected.MakaluBatteryPercentage);
                    SetBatteryImage(deviceConnected.MakaluConnectionMode, batteryper, "#makalusettingsbatteryimg");
                }

                if (deviceConnected.IsRefreshMakaluLightingUI) {

                    if ($("#pills-tab #makalu_tab").is(":visible") && $("#pills-tab #makalu_tab").hasClass("active") && $("#tab-makalu #m_lighting_tab").hasClass("active")) {
                        $("#tab-makalu #m_lighting_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/Makalu/MakaluLightingUIChangedFlag",
                        function () {
                        }
                    );

                }

                if (deviceConnected.IsRefreshMakaluSettingUI) {

                    if ($("#pills-tab #makalu_tab").is(":visible") && $("#pills-tab #makalu_tab").hasClass("active") && $("#tab-makalu #m_settings_tab").hasClass("active")) {
                        $("#tab-makalu #m_settings_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/Makalu/MakaluSettingUIChangedFlag",
                        function () {
                        }
                    );

                }

                if (deviceConnected.IsRefreshMakaluProfile) {

                    if ($("#pills-tab #makalu_tab").is(":visible") && $("#pills-tab #makalu_tab").hasClass("active")) {
                        $("#makalu_tab").click();
                    }
                    // Changed value of flag
                    $.post(
                        "/Makalu/MakaluProfileUIChangedFlag",
                        function () {
                        }
                    );

                }

            }

            // displaypad
            if (deviceConnected.IsDisplayPadConnected) {

                if ($("#pills-tab #li_displaypad_tab").is(":visible") || $("#pills-tab #ddl_li_displaypad_tab").is(":visible")) // displaypad Connected
                {
                    if (getLocalAutoUpdateSetting()) {
                        if (displayDisplayPadFirmwareUpdatePopup) {
                            displayDisplayPadFirmwareUpdatePopup = false;
                            setTimeout(function () { checkDisplayPadFirmwareAvailable(deviceConnected.DeviceDisplayPadCount); }, 1500);

                        }
                    }
                }
                else {
                    $("#displaypad_notification").hide();
                    displayDisplayPadFirmwareUpdatePopup = true;
                }
                if (deviceConnected.IsRefreshDisplayPadProfile) {
                    if ($("#pills-tab #li_displaypad_tab").is(":visible") && $("#pills-tab #displaypad_tab").hasClass("active")) {
                        $("#displaypad_tab").trigger('click');
                        // Changed value of flag
                        $.post(
                            "/DisplayPad/DisplayPadProfileUIChangedFlag",
                            function () {
                            }
                        );
                    }
                    else if ($("#pills-tab #ddl_li_displaypad_tab").is(":visible") && $('.dp_ddl_menu a').hasClass('active')) {
                        var deviceid = $("#hdnActiveDeviceId").val()
                        deviceid = parseInt(deviceid);
                        if (parseInt(deviceConnected.DisplayPadCallBackDeviceId) == parseInt(deviceid)) {
                            if (deviceid && deviceid > 0) {
                                $("#displaypad_tab_" + deviceid).trigger('click');
                            }
                            else {
                                $("#displaypad_tab_1").trigger('click');
                            }

                            // Changed value of flag
                            $.post(
                                "/DisplayPad/DisplayPadProfileUIChangedFlag",
                                function () {
                                }
                            );
                        }
                    }

                }
                if (deviceConnected.IsRefreshDisplayPadSettings) {
                    if ($("#pills-tab #li_displaypad_tab").is(":visible") && $("#pills-tab #displaypad_tab").hasClass("active") && $("#tab-displaypad #displaypad_settings_tab").hasClass("active")) {
                        $("#pills-tab #displaypad_tab").click();
                    }
                    else if ($("#pills-tab #ddl_li_displaypad_tab").is(":visible") && $('.dp_ddl_menu a').hasClass('active') && $("#tab-displaypad #displaypad_settings_tab").hasClass("active")) {
                        var deviceid = $("#hdnActiveDeviceId").val()
                        deviceid = parseInt(deviceid);
                        if (deviceid && deviceid > 0) {
                            $("#displaypad_tab_" + deviceid).trigger('click');
                        }
                        else {
                            $("#displaypad_tab_1").trigger('click');
                        }
                    }
                    // Changed value of flag
                    $.post(
                        "/DisplayPad/DisplayPadSettingsFlagChanged",
                        function () {
                        }
                    );

                }
                if (deviceConnected.IsDisplayPadRefreshFromCreateFolder || deviceConnected.IsDisplayPadRefreshFromBack) {
                    var deviceid = $("#hdnActiveDeviceId").val()
                    if ($("#pills-tab #li_displaypad_tab").is(":visible") && $("#pills-tab #displaypad_tab").hasClass("active") && $("#tab-displaypad #displaypad_key_tab").hasClass("active")) {
                        $("#displaypad_key_tab").click();
                        // Changed value of flag
                        $.post(
                            "/DisplayPad/DisplayPadFolderFlagChanged",
                            function () {
                            }
                        );
                    }
                    else if ($("#pills-tab #ddl_li_displaypad_tab").is(":visible") && $('.dp_ddl_menu a').hasClass('active') && $("#tab-displaypad #displaypad_key_tab").hasClass("active")) {
                        if (parseInt(deviceConnected.DisplayPadCallBackDeviceId) == parseInt(deviceid)) {
                            $("#displaypad_key_tab").click();
                            // Changed value of flag
                            $.post(
                                "/DisplayPad/DisplayPadFolderFlagChanged",
                                function () {
                                }
                            );
                        }
                    }
                }
                if (deviceConnected.DisplayPadSpotifyCallBack != null && deviceConnected.DisplayPadSpotifyCallBack.KeyId > 0) {
                    var deviceid = $("#hdnActiveDeviceId").val()
                    if ($("#pills-tab #li_displaypad_tab").is(":visible") && $("#pills-tab #displaypad_tab").hasClass("active") && $("#tab-displaypad #displaypad_key_tab").hasClass("active")) {
                        //$("#displaypad_key_tab").click();
                        SetSpotifyImageForKeyBindingForDisplayPad(deviceConnected.DisplayPadSpotifyCallBack);
                        // Changed value of flag
                        $.post(
                            "/DisplayPad/DisplayPadSpotifyImageFlagChanged",
                            function () {
                            }
                        );
                    }
                    else if ($("#pills-tab #ddl_li_displaypad_tab").is(":visible") && $('.dp_ddl_menu a').hasClass('active') && $("#tab-displaypad #displaypad_key_tab").hasClass("active")) {
                        if (parseInt(deviceConnected.DisplayPadCallBackDeviceId) == parseInt(deviceid)) {
                            //$("#displaypad_key_tab").click();
                            SetSpotifyImageForKeyBindingForDisplayPad(deviceConnected.DisplayPadSpotifyCallBack);
                            // Changed value of flag
                            $.post(
                                "/DisplayPad/DisplayPadSpotifyImageFlagChanged",
                                function () {
                                }
                            );
                        }
                    }
                }                
            }
            if (deviceConnected.IsDispalyPadSelectedDeviceUnPlug) {
                $("#pills-tab #home_tab").trigger("click");
                // Changed value of flag
                $.post(
                    "/DisplayPad/DisplayPadSelectedDeviceUnPlugFlagChanged",
                    function () {
                    }
                );
            }
            //macropad
            if (deviceConnected.IsMacroPadConnected) {
                if ($("#pills-tab #li_macrokeydock_tab").is(":visible") || $("#pills-tab #ddl_li_macrokeydock_tab").is(":visible")) //macropad Connected
                {
                    if (getLocalAutoUpdateSetting()) {
                        if (displayMacroPadFirmwareUpdatePopup) {
                            displayMacroPadFirmwareUpdatePopup = false;
                            setTimeout(function () { checkMacroPadFirmwareAvailable(deviceConnected.DeviceMacroPadCount); }, 2500);

                        }
                    }
                }
                else {
                    $("#macrokeydock_notification").hide();
                    displayMacroPadFirmwareUpdatePopup = true;
                }
                if (deviceConnected.IsRefreshMacroPadProfile) {
                    if ($("#pills-tab #li_macrokeydock_tab").is(":visible") && $("#pills-tab #macrokeydock_tab").hasClass("active")) {
                        $("#macrokeydock_tab").trigger('click');
                    }
                    else if ($("#pills-tab #ddl_li_macrokeydock_tab").is(":visible") && $('.mp_ddl_menu a').hasClass('active')) {
                        var deviceid = $("#hdnActiveDeviceId").val()
                        deviceid = parseInt(deviceid);
                        if (deviceid && deviceid > 0) {
                            $("#macrokeydock_tab_" + deviceid).trigger('click');
                        }
                        else {
                            $("#macrokeydock_tab_1").trigger('click');
                        }
                    }
                    // Changed value of flag
                    $.post(
                        "/MacroPad/MacroPadProfileUIChangedFlag",
                        function () {
                        }
                    );

                }                
            }
            if (deviceConnected.IsMacroPadSelectedDeviceUnPlug) {
                $("#pills-tab #home_tab").trigger("click");
                // Changed value of flag
                $.post(
                    "/MacroPad/MacroPadSelectedDeviceUnPlugFlagChanged",
                    function () {
                    }
                );
            }
            //open twitch login popup
            if (deviceConnected.IsDisplayPadConnected || deviceConnected.IsMacroPadConnected) {
                if (strConnectedcount == 1) {
                    GetTwitchAccountDetails(false);
                }
            }
            //checks for hide show  OBSStudio and RazerChromaRGB in setting page
            if ($("#settings_tab").hasClass("active")) {
                var ConnectedDevice = "";
                if (deviceConnected.IsEverestConnected || deviceConnected.IsMakalu67Connected || deviceConnected.IsDisplayPadConnected || deviceConnected.IsMacroPadConnected || deviceConnected.IsEverestMiniConnected) {
                    if (deviceConnected.IsMakalu67Connected) {
                        ConnectedDevice = "Makalu 67";
                    }
                    if (deviceConnected.IsEverestConnected) {
                        if (ConnectedDevice) {
                            ConnectedDevice = ConnectedDevice + ", Everest";
                        }
                        else {
                            ConnectedDevice = "Everest";
                        }
                    }
                    if (deviceConnected.IsMacroPadConnected) {
                        if (ConnectedDevice) {
                            ConnectedDevice = ConnectedDevice + ", MacroPad";
                        }
                        else {
                            ConnectedDevice = "MacroPad";
                        }
                    }
                    if (deviceConnected.IsEverestMiniConnected) {
                        if (ConnectedDevice) {
                            ConnectedDevice = ConnectedDevice + ", Everest 60";
                        }
                        else {
                            ConnectedDevice = "Everest 60";
                        }
                    }
                    //Twitch/Add Account(s) enable   ///btnloginspotify
                    const $btnlogintwitch = $("#btnlogintwitch");
                    const $btnloginspotify = $("#btnloginspotify");
                    const $btnloginyoutube = $("#btnloginyoutube");
                    if (deviceConnected.IsDisplayPadConnected || deviceConnected.IsMacroPadConnected || deviceConnected.IsEverestConnected) {
                        $("#divAddTwitchAccount").css('display', '');
                        $btnlogintwitch[0].style.setProperty('display', 'flex', 'important');
                        $btnloginyoutube[0].style.setProperty('display', 'flex', 'important');
                        $btnloginspotify[0].style.setProperty('display', 'flex', 'important');                      
                    }
                    else {
                        $("#divAddTwitchAccount").css('display', 'none');
                        $btnlogintwitch[0].style.setProperty('display', 'none', 'important');
                        $btnloginspotify[0].style.setProperty('display', 'none', 'important');
                        $btnloginyoutube[0].style.setProperty('display', 'none', 'important');
                        $("#btnDeleteTwitchAccount").css('display', 'none');
                        $("#btnDeleteSpotifyAccount").css('display', 'none');
                        $("#linkDeleteYoutubeAccount").css('display', 'none');
                    }
                    //OBS studio enable
                    if (deviceConnected.IsEverestConnected || deviceConnected.IsDisplayPadConnected || deviceConnected.IsMacroPadConnected) {
                        $("#divOBSStudio").css('display', '');
                    }
                    else {
                        $("#divOBSStudio").css('display', 'none');
                    }
                    //RazerChroma studio enable
                    if (deviceConnected.IsEverestConnected || deviceConnected.IsMakalu67Connected || deviceConnected.IsMacroPadConnected || deviceConnected.IsEverestMiniConnected) {
                        $("#divRazerChromaRGB").css('display', '');
                    }
                    else {
                        $("#divRazerChromaRGB").css('display', 'none');
                    }

                }
                else {
                    $("#divAddTwitchAccount").css('display', 'none');
                    $("#divOBSStudio").css('display', 'none');
                    $("#divRazerChromaRGB").css('display', 'none');
                }
                $("#hfConnectedDevice").val(ConnectedDevice);

                //$("#divAddTwitchAccount").css('display', '')
            }

        }
    });
}

async function SetEverestUI(deviceConnected) {
    // Check for latest firmware available or not
    if ($("#pills-tab #everest_tab").is(":visible")) // Everest Connected
    {
        if (getLocalAutoUpdateSetting()) {
            if (displayEverestFirmwareUpdatePopup) {
                displayEverestFirmwareUpdatePopup = false;
                checkEverestFirmwareAvailable();
            }
        }
    }
    else {
        displayEverestFirmwareUpdatePopup = true;
        $("#keyboard_notification").hide();
    }

    if ($("#pills-tab #everest_tab").hasClass("active")) // if Everest tab active and keybinding active
    {
        // if Everest tab active and Key binding tab active
        if ($("#tab-everest #key_tab").hasClass("active")) {

            if (deviceConnected.IsMMDocInsertedinRightSide || deviceConnected.IsMMDocInsertedinLeftSide) // MMDoc Connected
            {
                if (deviceConnected.IsMMDocInsertedinRightSide) {

                    $("#e_key_t #dvkeyboardDispalyDial").css("left", ""); //Everest KeyBinding
                }
                else if (deviceConnected.IsMMDocInsertedinLeftSide) {
                    $("#e_key_t #dvkeyboardDispalyDial").css("left", "-56%"); //Everest KeyBinding

                }
                $("#tab-everest #display_tab").show();//Everest KeyBinding
                $("#e_key_t #dvkeyboardDispalyDial").show();//Everest KeyBinding

                $(".keybord_logo").css("padding-top", "0px");
            }
            else { // MMDoc not Connected
                $("#e_key_t #dvkeyboardDispalyDial").hide();//Everest KeyBinding
                $("#tab-everest #display_tab").hide();//Everest KeyBinding

                if ($("#tab-everest #display_tab").hasClass("active")) {
                    $("#tab-everest #profile_tab").click();
                }
                $(".keybord_logo").css("padding-top", "10px");
            }


            if (deviceConnected.IsNumpadInsertedinRightSide || deviceConnected.IsNumpadInsertedinLeftSide) // NumPad Connected
            {
                if (deviceConnected.IsNumpadInsertedinRightSide) { // show Rightside
                    if ($('#e_key_t #dvkeyboardRightContent:visible').hasClass('NumPadLeft')) {
                        $('#e_key_t #dvkeyboardRightContent:visible').insertAfter('#e_key_t #dvkeyboardLeftContent:visible'); //Everest KeyBinding
                        $('#e_key_t #dvkeyboardRightContent:visible').removeClass('NumPadLeft');
                    }
                }
                else if (deviceConnected.IsNumpadInsertedinLeftSide) {
                    if (!$('#e_key_t #dvkeyboardRightContent:visible').hasClass('NumPadLeft')) {
                        $('#e_key_t #dvkeyboardRightContent:visible').insertBefore('#e_key_t #dvkeyboardLeftContent:visible'); //Everest KeyBinding

                        $('#e_key_t #dvkeyboardRightContent:visible').addClass('NumPadLeft');
                    }
                }
                $("#e_key_t #dvkeyboardLeftContent").removeAttr("style");//Everest KeyBinding
                $("#e_key_t #dvkeyboardRightContent").show();//Everest KeyBinding


            }
            else {
                $("#e_key_t #dvkeyboardLeftContent").css({ "max-width": "640px" }); //Everest KeyBinding
                $("#e_key_t #dvkeyboardRightContent").hide(); //KeyBinding

            }
        }

        // if Everest tab active and Lighting tab active
        if ($("#tab-everest #lighting_tab").hasClass("active")) {

            var effectName = $('#frmEverest input[name="EffectName"]').val();
            var selectedcustomeffect = $('#frmEverest #SelectedCustomEffect').val();
            if (effectName === "Custom" && selectedcustomeffect === "Static") {
                $('#e_lighting_t #dvkeyboardLeftContent .led_lights_top').show();
                $('#e_lighting_t #dvkeyboardLeftContent .led_lights_bottom').show();
                $('#e_lighting_t #dvkeyboardLeftContent .led_lights_left').show();
                $('#e_lighting_t #dvkeyboardLeftContent .led_lights_right').show();
            }
            else {
                $('#e_lighting_t #dvkeyboardLeftContent .led_lights_top').hide();
                $('#e_lighting_t #dvkeyboardLeftContent .led_lights_bottom').hide();
                $('#e_lighting_t #dvkeyboardLeftContent .led_lights_left').hide();
                $('#e_lighting_t #dvkeyboardLeftContent .led_lights_right').hide();
            }

            //MMDoc Connected

            if (effectName !== "Custom") {
                if (deviceConnected.IsMMDocInsertedinRightSide || deviceConnected.IsMMDocInsertedinLeftSide) {
                    if (deviceConnected.IsMMDocInsertedinRightSide) {
                        $("#e_lighting_t #dvkeyboardDispalyDial").css("left", "");

                    }
                    else if (deviceConnected.IsMMDocInsertedinLeftSide) {
                        $("#e_lighting_t #dvkeyboardDispalyDial").css("left", "-56%"); //Everest Lighting

                    }
                    $("#e_lighting_t #dvkeyboardDispalyDial").show();//Everest KeyBinding
                    $(".keybord_logo").css("padding-top", "0px");
                }
                else { // MMDoc not Connected

                    $("#e_lighting_t #dvkeyboardDispalyDial").hide();//Everest KeyBinding
                    $(".keybord_logo").css("padding-top", "10px");
                }
            }
            else {
                $("#e_lighting_t #dvkeyboardDispalyDial").hide();//Everest KeyBinding
                $(".keybord_logo").css("padding-top", "10px");
            }

            // NumPad Connected
            if (deviceConnected.IsNumpadInsertedinRightSide || deviceConnected.IsNumpadInsertedinLeftSide) {
                if (deviceConnected.IsNumpadInsertedinRightSide) { // show Rightside
                    if ($('#e_lighting_t #dvkeyboardRightContent:visible').hasClass('NumPadLeft')) {
                        $('#e_lighting_t #dvkeyboardRightContent:visible').insertAfter('#e_lighting_t #dvkeyboardLeftContent:visible');
                        $('#e_lighting_t #dvkeyboardRightContent:visible').removeClass('NumPadLeft');
                    }
                    if (effectName === "Custom" && selectedcustomeffect === "Static") {
                        //$('#e_lighting_t #dvkeyboardLeftContent .led_lights_left').show();
                        //$('#e_lighting_t #dvkeyboardLeftContent .led_lights_right').show();

                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_top').show();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_bottom').show();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_left').show();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_right').show();

                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });

                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-left": "22px" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "22px" });
                    }
                    else {
                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });

                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_top').hide();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_bottom').hide();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_left').hide();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_right').hide();
                    }
                }
                else if (deviceConnected.IsNumpadInsertedinLeftSide) {
                    if (!$('#e_lighting_t #dvkeyboardRightContent:visible').hasClass('NumPadLeft')) {
                        $('#e_lighting_t #dvkeyboardRightContent:visible').insertBefore('#e_lighting_t #dvkeyboardLeftContent:visible');
                        $('#e_lighting_t #dvkeyboardRightContent:visible').addClass('NumPadLeft');
                    }
                    if (effectName === "Custom" && selectedcustomeffect === "Static") {
                        //$('#e_lighting_t #dvkeyboardLeftContent .led_lights_left').show();
                        //$('#e_lighting_t #dvkeyboardLeftContent .led_lights_right').show();

                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_top').show();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_bottom').show();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_left').show();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_right').show();

                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });

                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-right": "22px" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "22px" });
                    }
                    else {
                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                        $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                        $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });

                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_top').hide();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_bottom').hide();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_left').hide();
                        $('#e_lighting_t #dvkeyboardRightContent .led_lights_right').hide();
                    }
                }
                //$("#e_lighting_t #dvkeyboardLeftContent").removeAttr("style");
                $("#e_lighting_t #dvkeyboardLeftContent").css({ "max-width": "" });
                $("#e_lighting_t #dvkeyboardRightContent").show();
            }
            else {
                $("#e_lighting_t #dvkeyboardLeftContent").css({ "max-width": "640px" });
                $("#e_lighting_t #dvkeyboardRightContent").hide();

                $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-left": "" });
                $("#e_lighting_t #dvkeyboardRightContent").css({ "margin-right": "" });
                $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-left": "" });
                $("#e_lighting_t #dvkeyboardLeftContent").css({ "margin-right": "" });
            }

        }
    }

    //Referesh Lighting effect if user chnages from the HW
    if (deviceConnected.IsRefreshEverestEffect) {
        if ($("#pills-tab #everest_tab").is(":visible") && $("#pills-tab #everest_tab").hasClass("active") && $("#tab-everest #lighting_tab").hasClass("active")) {
            $("#tab-everest #lighting_tab").click();
        }
        // Changed value of flag
        $.post(
            "/home/EverestEffectFlagChanged",
            function () {
            }
        );
    }

    //Refresh the profile page
    if (deviceConnected.IsRefreshEverestProfile) {

        if ($("#pills-tab #everest_tab").is(":visible") && $("#pills-tab #everest_tab").hasClass("active")) {
            $("#pills-tab #everest_tab").click();
        }
        // Changed value of flag
        $.post(
            "/Everest/EveresrProfileUIChangedFlag",
            function () {
            }
        );

    }

    //refresh everest spotiry key binding 
    if (deviceConnected.EverestMaxSpotifyCallBack != null && deviceConnected.EverestMaxSpotifyCallBack.KeyId > 0) {
        if ($("#pills-tab #everest_tab").is(":visible") && $("#pills-tab #everest_tab").hasClass("active") && $("#tab-everest #key_tab").hasClass("active")) {
            SetSpotifyImageForKeyBindingForEverestMax(deviceConnected.EverestMaxSpotifyCallBack);
            // Changed value of flag
            $.post(
                "/Everest/EverestMaxSpotifyImageFlagChanged",
                function () {
                }
            );
        }
    }

    return true;
}

//set battery image as per the its state for makalu
function SetBatteryImage(MakaluConnectionMode, batteryper, controlid) {
    batteryper = parseInt(batteryper);
    if (MakaluConnectionMode) {
        if (batteryper < 10) {
            $(controlid).attr("src", "/images/Makalu/w_battery_empty.png");
        }
        else if (batteryper >= 10 && batteryper < 35) {
            $(controlid).attr("src", "/images/Makalu/w_battery_25.png");
        }
        else if (batteryper >= 35 && batteryper < 65) {
            $(controlid).attr("src", "/images/Makalu/w_battery_50.png");
        }
        else if (batteryper >= 65 && batteryper < 85) {
            $(controlid).attr("src", "/images/Makalu/w_battery_75.png");
        }
        else {
            $(controlid).attr("src", "/images/Makalu/w_battery_100.png");
        }
    }
    else {
        if (batteryper < 10) {
            $(controlid).attr("src", "/images/Makalu/batteryemty.png");
        }
        else if (batteryper >= 10 && batteryper < 35) {
            $(controlid).attr("src", "/images/Makalu/battery25.png");
        }
        else if (batteryper >= 35 && batteryper < 65) {
            $(controlid).attr("src", "/images/Makalu/battery50.png");
        }
        else if (batteryper >= 65 && batteryper < 85) {
            $(controlid).attr("src", "/images/Makalu/battery75.png");
        }
        else {
            $(controlid).attr("src", "/images/Makalu/battery100.png");
        }
    }
}

//set the everest images as per the connection
function SetDashboardEverestImages(IsMMDocInsertedinRightSide, IsMMDocInsertedinLeftSide, IsNumpadInsertedinRightSide, IsNumpadInsertedinLeftSide) {
    if ((IsMMDocInsertedinRightSide || IsMMDocInsertedinLeftSide) && (IsNumpadInsertedinRightSide || IsNumpadInsertedinLeftSide)) {
        //show max
        $("#imgProdEverest").attr("src", "/images/everest-keyboard.png");
    }
    else if ((IsMMDocInsertedinRightSide == false || IsMMDocInsertedinLeftSide == false) && (IsNumpadInsertedinRightSide || IsNumpadInsertedinLeftSide)) {
        //show core with num pad
        $("#imgProdEverest").attr("src", "/images/core_numpad.png");
    }
    else if ((IsMMDocInsertedinRightSide || IsMMDocInsertedinLeftSide) && (IsNumpadInsertedinRightSide == false || IsNumpadInsertedinLeftSide == false)) {
        //show core with display dial
        $("#imgProdEverest").attr("src", "/images/core_mediadock.png");
    }
    else if ((IsMMDocInsertedinRightSide == false || IsMMDocInsertedinLeftSide == false) && (IsNumpadInsertedinRightSide == false || IsNumpadInsertedinLeftSide == false)) {
        //show core
        $("#imgProdEverest").attr("src", "/images/core_45_rgb.png");
    }
}

// END ===== Device Connection status - Websocket - By Jigar =======

/// displaySettingNotification true means show notification on setting 
var isFirmCheckProcessRunning = false;

function CheckUpdates(displaySettingNotification, isdisplayloader) {
    //The update web service was shut down with the company; answer locally so
    //the settings button still responds without any network wait
    $("#app_checkforupdates").prop('disabled', false);
    if (!displaySettingNotification) {
        $('#InformationModalHeader').text(getMessageByKey('checkupdate'));
        $('#InformationModalMessage').text(getMessageByKey('noupdateavailable'));
        $('#InformationModal').modal('show');
    }
}

function checkEverestFirmwareAvailable() {
    //Retired with the vendor's update service; nothing can be downloaded now
    return;
    // Check Update available for Everest
    if ($("#everest_tab").is(":visible")) {
        $.ajax({
            type: "GET",
            url: 'Home/CheckUpdate',
            data: { "updateFirmwareType": 'Everest' },
            //data: { "cltr": languagecode },
            success: function (result, status, xhr) {
                if (result.isBetaProgram == true) {
                    OpenFeedbackFormModal(true);
                    BindFeedbackFormModal(result.data)
                } else {
                    if (result.needToUpdateApp && !result.needToUpdateFW) {
                        $("#keyboard_notification").show();
                        var $notification = $("#keyboard_notification").show();
                        $notification.css({
                            top: parseInt($('#everest_tab').offset().top + $('#everest_tab').height() + 40) + "px",
                            left: parseInt($('#everest_tab').offset().left - 35) + "px"
                        });
                    }
                    else {
                        $("#keyboard_notification").hide();
                    }
                    if (result.needToUpdateFW) {
                        if (!isMinFWModalOpen()) {
                            $('#minFWVerionPopUp').modal('show');
                            $('#minFWDevice').val('Everest');
                            $('#spFWDevice').text('Everest');
                        }
                        else {
                            //setDeviceMinFWList('EverestMax')
                        }
                    }

                }
            },
            error: function (xhr, status, error) {
            },
            beforeSend: function () {
                //startAjaxLoader();
            },
            complete: function () {
                //stopAjaxLoader();
            }
        });
    }


}

function checkM67FirmwareAvailable() {
    //Retired with the vendor's update service; nothing can be downloaded now
    return;
    // Check Update available for Makalu 67 
    if ($("#makalu67_tab").is(":visible")) {

        $.ajax({
            type: "GET",
            url: 'Home/CheckUpdate',
            data: { "updateFirmwareType": 'Makalu67' },
            //data: { "cltr": languagecode },
            success: function (result, status, xhr) {
                if (result.isBetaProgram == true) {
                    OpenFeedbackFormModal(true);
                    BindFeedbackFormModal(result.data)
                } else {

                    if (result.needToUpdateApp && !result.needToUpdateFW) {

                        $("#mouse_notification").show();
                        var $notification = $("#mouse_notification").show();
                        $notification.css({
                            top: parseInt($('#makalu67_tab').offset().top + $('#makalu67_tab').height() + 40) + "px",
                            left: parseInt($('#makalu67_tab').offset().left - 35) + "px"
                        });

                    }
                    else {
                        $("#mouse_notification").hide();
                    }

                    if (result.needToUpdateFW) {
                        if (!isMinFWModalOpen()) {
                            $('#minFWVerionPopUp').modal('show');
                            $('#minFWDevice').val('Makalu67');
                            $('#spFWDevice').text('Makalu67');
                        } else {
                            //setDeviceMinFWList('Makalu67')
                        }
                    }
                }
            },
            error: function (xhr, status, error) {

                //console.log("error: "+ error);
            },
            beforeSend: function () {
                //startAjaxLoader();
            },
            complete: function () {
                //stopAjaxLoader();
            }
        });
    }
}

function checkMakaluFirmwareAvailable() {
    //Retired with the vendor's update service; nothing can be downloaded now
    return;
    // Check Update available for Makalu 67 
    if ($("#makalu_tab").is(":visible")) {

        $.ajax({
            type: "GET",
            url: 'Home/CheckUpdate',
            data: { "updateFirmwareType": 'Makalu' },
            //data: { "cltr": languagecode },
            success: function (result, status, xhr) {
                if (result.isBetaProgram == true) {
                    OpenFeedbackFormModal(true);
                    BindFeedbackFormModal(result.data)
                } else {

                    if (result.needToUpdateApp && !result.needToUpdateFW) {

                        $("#makalu_notification").show();
                        var $notification = $("#makalu_notification").show();
                        $notification.css({
                            top: parseInt($('#makalu_tab').offset().top + $('#makalu_tab').height() + 40) + "px",
                            left: parseInt($('#makalu_tab').offset().left - 35) + "px"
                        });

                    }
                    else {
                        $("#makalu_notification").hide();
                    }
                    if (result.needToUpdateFW) {
                        if (!isMinFWModalOpen()) {
                            $('#minFWVerionPopUp').modal('show');
                            $('#minFWDevice').val('MakaluMax');
                            $('#spFWDevice').text('MakaluMax');
                        } else {
                            //setDeviceMinFWList('MakaluMax')
                        }
                    }
                }
            },
            error: function (xhr, status, error) {

                //console.log("error: "+ error);
            },
            beforeSend: function () {
                //startAjaxLoader();
            },
            complete: function () {
                //stopAjaxLoader();
            }
        });
    }
}

function checkEverestMiniFirmwareAvailable() {
    //Retired with the vendor's update service; nothing can be downloaded now
    return;
    // Check Update available for Everest
    if ($("#everestmini_tab").is(":visible")) {
        $.ajax({
            type: "GET",
            url: 'Home/CheckUpdate',
            data: { "updateFirmwareType": 'EverestMini' },
            //data: { "cltr": languagecode },
            success: function (result, status, xhr) {
                if (result.isBetaProgram == true) {
                    OpenFeedbackFormModal(true);
                    BindFeedbackFormModal(result.data)
                } else {

                    if (result.needToUpdateApp && !result.needToUpdateFW) {
                        $("#everestmini_notification").show();
                        var $notification = $("#everestmini_notification").show();
                        $notification.css({
                            top: parseInt($('#everestmini_tab').offset().top + $('#everestmini_tab').height() + 40) + "px",
                            left: parseInt($('#everestmini_tab').offset().left - 35) + "px"
                        });
                    }
                    else {
                        $("#everestmini_notification").hide();
                    }
                    //checkM67FirmwareAvailable();
                    if (result.needToUpdateFW) {
                        if (!isMinFWModalOpen()) {
                            $('#minFWVerionPopUp').modal('show');
                            $('#minFWDevice').val('EverestMini');
                            $('#spFWDevice').text('EverestMini');
                        } else {
                            //setDeviceMinFWList('Everest60')
                        }
                    }
                }
            },
            error: function (xhr, status, error) {

                //console.log("error: "+ error);
            },
            beforeSend: function () {
                //startAjaxLoader();
            },
            complete: function () {
                //stopAjaxLoader();
            }
        });
    }


}

var CurrentDPDeviceId = 0;
function checkDisplayPadFirmwareAvailable(connectedDevicesIds) {
    //Retired with the vendor's update service; nothing can be downloaded now
    return;
    // Check Update available for Everest
    if ($("#displaypad_tab").is(":visible") || $("#ddl_li_displaypad_tab").is(":visible")) {
        if (connectedDevicesIds.length > 0) {
            for (var indexNo = 0; indexNo < connectedDevicesIds.length; indexNo++) {
                var deviceid = connectedDevicesIds[indexNo];
                deviceid = parseInt(deviceid);
                CurrentDPDeviceId = deviceid;
                $.ajax({
                    type: "GET",
                    url: 'Home/CheckUpdate',
                    data: { "updateFirmwareType": 'DisplayPad', 'DeviceId': deviceid },
                    //data: { "cltr": languagecode },
                    success: function (result, status, xhr) {
                        if (result.isBetaProgram == true) {
                            OpenFeedbackFormModal(true);
                            BindFeedbackFormModal(result.data)
                        } else {

                            if (result.needToUpdateApp && !result.needToUpdateFW) {
                                $("#displaypad_notification").show();
                                var $notification = $("#displaypad_notification").show();
                                if ($("#pills-tab #li_displaypad_tab").is(":visible")) {
                                    $notification.css({
                                        top: parseInt($('#displaypad_tab').offset().top + $('#displaypad_tab').height() + 40) + "px",
                                        left: parseInt($('#displaypad_tab').offset().left - 35) + "px"
                                    });
                                }
                                else if ($("#pills-tab #ddl_li_displaypad_tab").is(":visible")) {
                                    $notification.css({
                                        top: parseInt($('.displaypad_menu_grouped_link').offset().top + $('.displaypad_menu_grouped_link').height() + 40) + "px",
                                        left: parseInt($('.displaypad_menu_grouped_link').offset().left - 35) + "px"
                                    });
                                }

                            }
                            else {
                                $("#displaypad_notification").hide();
                            }
                            if (result.needToUpdateFW) {
                                if (!isMinFWModalOpen()) {
                                    $('#minFWVerionPopUp').modal('show');
                                    $('#minFWDevice').val('DisplayPad');
                                    $('#spFWDevice').text('DisplayPad');
                                } else {
                                    //setDeviceMinFWList('DisplayPad')
                                }
                            }
                        }
                    },
                    error: function (xhr, status, error) {

                        //console.log("error: "+ error);
                    },
                    beforeSend: function () {
                        //startAjaxLoader();
                    },
                    complete: function () {
                        //stopAjaxLoader();
                    }
                });
                break;
            }
        }
    }


}

var CurrentMPDeviceId = 0;
function checkMacroPadFirmwareAvailable(connectedDevicesIds) {
    //Retired with the vendor's update service; nothing can be downloaded now
    return;
    // Check Update available for Everest
    if ($("#macrokeydock_tab").is(":visible") || $("#ddl_li_macrokeydock_tab").is(":visible")) {
        if (connectedDevicesIds.length > 0) {
            for (var indexNo = 0; indexNo < connectedDevicesIds.length; indexNo++) {
                var deviceid = connectedDevicesIds[indexNo];
                deviceid = parseInt(deviceid);
                CurrentMPDeviceId = deviceid;
                $.ajax({
                    type: "GET",
                    url: 'Home/CheckUpdate',
                    data: { "updateFirmwareType": 'MacroPad', 'DeviceId': deviceid },
                    //data: { "cltr": languagecode },
                    success: function (result, status, xhr) {
                        if (result.isBetaProgram == true) {
                            OpenFeedbackFormModal(true);
                            BindFeedbackFormModal(result.data)
                        } else {

                            if (result.needToUpdateApp && !result.needToUpdateFW) {
                                $("#macrokeydock_notification").show();
                                var $notification = $("#macrokeydock_notification").show();
                                if ($("#pills-tab #li_macrokeydock_tab").is(":visible")) {
                                    $notification.css({
                                        top: parseInt($('#macrokeydock_tab').offset().top + $('#macrokeydock_tab').height() + 40) + "px",
                                        left: parseInt($('#macrokeydock_tab').offset().left - 35) + "px"
                                    });
                                }
                                else if ($("#pills-tab #ddl_li_macrokeydock_tab").is(":visible")) {
                                    $notification.css({
                                        top: parseInt($('.macropad_menu_grouped_link').offset().top + $('.macropad_menu_grouped_link').height() + 40) + "px",
                                        left: parseInt($('.macropad_menu_grouped_link').offset().left - 35) + "px"
                                    });
                                }
                            }
                            else {
                                $("#macrokeydock_notification").hide();
                            }
                            if (result.needToUpdateFW) {
                                if (!isMinFWModalOpen()) {
                                    $('#minFWVerionPopUp').modal('show');                                    
                                    $('#minFWDevice').val('MacroPad');
                                    $('#spFWDevice').text('MacroPad');
                                } else {
                                    //setDeviceMinFWList('MacroPad')
                                }
                            }
                        }
                    },
                    error: function (xhr, status, error) {

                        //console.log("error: "+ error);
                    },
                    beforeSend: function () {
                        //startAjaxLoader();
                    },
                    complete: function () {
                        //stopAjaxLoader();
                    }
                });
                break;
            }
        }
    }
}

var bcMinFwCheckLast = {};
function checkMinFirmwareForSpecificDevice(device, deviceid) {
    //Several tab handlers ask for this and the check is slow; one per device
    //every few seconds is enough
    var bcFwKey = device + '|' + (deviceid || '');
    var bcFwNow = Date.now();
    if (bcMinFwCheckLast[bcFwKey] && (bcFwNow - bcMinFwCheckLast[bcFwKey]) < 5000) {
        return;
    }
    bcMinFwCheckLast[bcFwKey] = bcFwNow;
    $.ajax({
        type: "GET",
        url: 'Home/CheckMinFWUpdate',
        data: { "updateFirmwareType": device},
        //data: { "cltr": languagecode },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                if (result.needToUpdateFW) {
                    if (!isMinFWModalOpen()) {
                        $('#minFWVerionPopUp').modal('show');
                        $('#minFWDevice').val(device);
                        if (device == 'EverestMini') {
                            $('#spFWDevice').text('Everest 60');
                        }
                        else {
                            $('#spFWDevice').text(device);
                        }
                    } else {
                        //setDeviceMinFWList('Makalu67')
                    }
                }
            }
        },
        error: function (xhr, status, error) {
            //stopAjaxLoader();
        },
        beforeSend: function () {
            //startAjaxLoader();
        },
        complete: function () {
            //stopAjaxLoader();
        }
    });
}

function isMinFWModalOpen() {
    return $('#minFWVerionPopUp').is(':visible');
}
function setDeviceMinFWList(device) {
    if (localStorage.getItem("minFWDevices")) {
        console.log(localStorage.getItem("minFWDevices"));
        var devices = localStorage.getItem("minFWDevices");
        localStorage.setItem("minFWDevices", devices + "," + device);
    }
    else {
        localStorage.setItem("minFWDevices", device);
    }
}
function InstallNewVersion() {

    $("#btnUpdate").prop('disabled', true);
    $.ajax({
        type: "GET",
        url: 'Home/InstallUpdate',
        data: { "updateFirmwareType": 'system' },
        success: function (result, status, xhr) {
            if (result.isBetaProgram == true) {
                OpenFeedbackFormModal(true);
                BindFeedbackFormModal(result.data)
            } else {
                $("#btnUpdate").prop('disabled', false);
                if (result != null && result.message != null && result.message != '') {
                    $('#ProfileExceedModalHeader').text("Error");
                    $('#ProfileExceedModalMessage').text(getMessageByKey('exceptionmsg'));
                    $('#ProfileExceedModal').modal('show');
                    return;
                }
                if (!result.needToUpdateApp) {
                    if (!displaySettingNotification) {
                        $('#InformationModalHeader').text(getMessageByKey('checkupdate'));
                        $('#InformationModalMessage').text(getMessageByKey('noupdateavailable'));
                        $('#InformationModal').modal('show');
                    }
                }
                else {
                    $("#versioninfo").html(result.newVersion);
                    $("#UpdateAvailableInfo").show();
                    $("#UpdateAvailableInfo").addClass("hide-content");
                    $("#btnUpdate").addClass("hide-content");
                    $("#app_checkforupdates").show();
                    $('#InformationModalHeader').text(getMessageByKey('checkupdate'));
                    $('#InformationModalMessage').text(getMessageByKey('updateversion'));
                    $('#InformationModal').modal('show');
                    //$("#app_checkforupdates").hide();

                }

            }
        },
        error: function (xhr, status, error) {
            $("#btnUpdate").prop('disabled', false);
            //console.log("error: "+ error);
        },
        beforeSend: function () {
            startAjaxLoader(true);
        },
        complete: function () {
            stopAjaxLoader(true);
        }
    });
}

////Register ioHook
//'use strict';
//const ioHook = require('iohook');
//ioHook.setMaxListeners(100);

//Open External Link - add a link like below and add code in HomeController
//(function () {
//const { ipcRenderer } = require("electron");

//it's feature is the code caching, which can speed up instantiation time of you app
//const { v8Compilecache } = require('v8-compile-cache');

$(document).on('click', "a[id^='open-ex-links']", function () {
    console.log($(this).attr("id"));
    console.log("ipcRenderer.send(" + $(this).attr("id") + ")");
    //ipcRenderer.send($(this).attr("id"));
    OpenExternalLink($(this).attr("id"));
    return false;
});

function OpenExternalLink(id) {
    //The vendor's website, shop and social accounts are gone, so these buttons
    //would only open dead pages. Keep the app fully offline.
}


var ActiveColorPicker;
var currentcolor;
// Color picker HEX and RGB value changed
function colorpickerupdate(objColorPicker, color) {

    ActiveColorPicker = objColorPicker;
    currentcolor = color;
    if (objColorPicker.options.spectrumColor != undefined) {
        objColorPicker.options.spectrumColor.color = color;
        objColorPicker.update();
    }
    //Paint the keys that are currently selected as soon as the picker moves,
    //instead of waiting for the save round-trip to the keyboard
    if (typeof bcApplyEv60SelectedColor === 'function') {
        try { bcApplyEv60SelectedColor(color); } catch (e) { }
    }
    // return;
    //var updatedcolor = objColorPicker.spectrumColor.color;
    //if (updatedcolor != null && updatedcolor != '' && updatedcolor.indexOf('#') > -1) {
    //    //if (updatedcolor.length == 7) {
    //    objColorPicker.options.color = updatedcolor;
    //    objColorPicker.update();
    //    //}
    //}
    //else {
    //    objColorPicker.options.color = color;
    //    objColorPicker.update();
    //}
}

//update the picker on text change
function RefreshColorpicker() {
    if (currentcolor != null && currentcolor != '') {
        ActiveColorPicker.options.color = currentcolor;
        ActiveColorPicker.update();
    }
}

//check if a key is numeric
function isNumberKey(e) {
    var result = false;
    try {
        var charCode = (e.which) ? e.which : e.keyCode;
        if ((charCode >= 48 && charCode <= 57) || (charCode >= 96 && charCode <= 105)) {
            result = true;
        }
    }
    catch (err) {
        //console.log(err);
    }
    return result;
}
//check if device connected then add slid
function addHomePageSliderSlid(strdevice, position = 0, DeviceId = 0, connectedDevicesIds) {
    var result = "";
    try {
        if (strdevice == 'Makalu') {
            result += '<div class="item" data-order="4" style="order:5">'
                + '<div id="dvMakaluSection" style="" class="product-detail mouse">'
                + '<div class="product-text">'
                + '<div class="category_info">'
                + '<div class="category_name">'
                + '<p>' + getMessageByKey("Mouse") + '</p>'
                + '</div>'
                + '<div class="category_per">'
                + '<div class="battery_img"> <img id="makalubatteryimg" src="/images/battery.svg" alt="Battery" /></div>'
                + '<div class="battery_per"> <span id="makalubattery"></span></div>'
                + '</div>'
                + '</div>'
                + '<h2>' + getMessageByKey("Makalu") + '</h2>'
                + '</div>'
                + '<div class="productimg"> <img src="/images/Makalu/makalu-mouse.png" alt="Makalu Mouse" /> </div>'
                + '<a data-toggle="pill" data-device="makalu" href="#" role="tab" aria-controls="tab-makalu" aria-selected="false" title="' + getMessageByKey("Customize") + '" class="actionbtn productbtn makalu customize-click"><i class="fas fa-wrench"></i> ' + getMessageByKey("Customize") + '</a>'
                + '</div>'
                + '</div>';

        }
        if (strdevice == 'Makalu67') {
            result += '<div class="item" data-order="5" style="order:6">'
                + '<div id="dvMakalu67Section" style="" class="product-detail mouse">'
                + '<div class="product-text">'
                + '<div class="category_info">'
                + '<div class="category_name">'
                + '<p>' + getMessageByKey("Mouse") + '</p>'
                + '</div>'
                + '</div>'
                + '<h2>' + getMessageByKey("Makalu 67") + '</h2>'
                + '</div>'
                + '<div class="productimg" style="width:55%; bottom:-40px"> <img src="/images/makalu67_home.png" alt="Makalu67 Mouse" /> </div>'
                + '<a data-toggle="pill" data-device="makalu67" href="#" role="tab" aria-controls="tab-makalu67" aria-selected="false" title="' + getMessageByKey("Customize") + '" class="actionbtn productbtn makalu67 customize-click"><i class="fas fa-wrench"></i> ' + getMessageByKey("Customize") + '</a>'
                + '</div>'
                + '</div>';
        }
        if (strdevice == 'Everest') {
            result += '<div class="item" data-order="0" style="order:1">'
                + '<div id="dvEverestSection" style="" class="product-detail keyboard">'
                + '<div class="product-text">'
                + '<div class="category_info">'
                + '<div class="category_name">'
                + '<p>' + getMessageByKey("Keyboard") + ' </p>'
                + '</div>'
                + '</div>'
                + '<h2>' + getMessageByKey("Everest") + '</h2>'
                + '</div>'
                + '<div class="productimg" style="width: 56%; bottom: -25px"> <img id="imgProdEverest" src="/images/everest-keyboard.png" alt="Everest Keyboard" /> </div>'
                + '<a data-toggle="pill" href="#" data-device="everest" role="tab" aria-controls="tab-everest" aria-selected="false" title="' + getMessageByKey("Customize") + '" class="actionbtn productbtn everest customize-click"><i class="fas fa-wrench"></i> ' + getMessageByKey("Customize") + '</a>'
                + '</div>'
                + '</div>';
        }
        if (strdevice == 'EverestMini') {
            result += '<div class="item" data-order="1" style="order:2">'
                + '<div id="dvEverestminiSection" style="" class="product-detail keyboard">'
                + '<div class="product-text">'
                + '<div class="category_info">'
                + '<div class="category_name">'
                + '<p>' + getMessageByKey("Keyboard") + ' </p>'
                + '</div>'
                + '</div>'
                + '<h2>' + getMessageByKey("Everest 60") + '</h2>'
                + '</div>'
                + '<div class="productimg" style="width:53%; bottom:-25px"> <img src="/images/Everest60/everest_60_home.png" alt="Everest Mini Keyboard" id="imgEverest60Home" /> </div>'
                + '<a data-toggle="pill" href="#" data-device="everestmini" role="tab" aria-controls="tab-everestmini" aria-selected="false" title="' + getMessageByKey("Customize") + '" class="actionbtn productbtn everestmini customize-click"><i class="fas fa-wrench"></i> ' + getMessageByKey("Customize") + '</a>'
                + '</div>'
                + '</div>';
        }
        if (strdevice == 'MacroPad') {
            let curPo = (connectedDevicesIds.length > 1 ? (position + DeviceId - 1) : position);
            let disNo = (connectedDevicesIds.length > 1 ? " " + parseInt(DeviceId + 1) : "");
            result += '<div class="item" data-order="2" style="order:3">'
                + '<div id="dvMacrodockSec" style="" class="product-detail keyboard dvMacrodockSecSliderItem">'
                + '<div class="product-text">'
                + '<div class="category_info">'
                + '<div class="category_name">'
                + '<p>' + getMessageByKey("keypad") + '</p>'
                + '</div>'
                + '</div>'
                + '<h2>' + getMessageByKey("MacroPad") + disNo + '</h2>'
                + '</div>'
                + '<div class="productimg" style="width:53%; bottom:-25px"> <img src="/images/MKD/mkd_pro1.png" alt="Macro Key Dock Keyboard" id="imdMacrodock" /> </div>'
                + '<a data-toggle="pill" href="#" data-device="macropad" data-deviceId="' + connectedDevicesIds[DeviceId] + '" role="tab" aria-controls="tab-macrokeydock" aria-selected="false" title="' + getMessageByKey("Customize") + '" class="actionbtn productbtn macropad customize-click" onclick="bindDeviceId(this);"><i class="fas fa-wrench"></i> ' + getMessageByKey("Customize") + '</a>'
                + '</div>'
                + '</div>';
        }
        if (strdevice == 'DisplayPad') {
            let curPo = (connectedDevicesIds.length > 1 ? (position + DeviceId - 1) : position);
            let disNo = (connectedDevicesIds.length > 1 ? " " + parseInt(DeviceId + 1) : "");
            result += '<div class="item" data-order="3" style="order:4">'
                + '<div id="dvDisplayPadSec" style="" class="product-detail keyboard dvDisplayPadSecSliderItem">'
                + '<div class="product-text">'
                + '<div class="category_info">'
                + '<div class="category_name">'
                + '<p>' + getMessageByKey("keypad") + '</p>'
                + '</div>'
                + '</div>'
                + '<h2>' + getMessageByKey("DisplayPad") + disNo + '</h2>'
                + '</div>'
                + '<div class="productimg" style="width:53%; bottom:-25px"> <img src="/images/MKD/mkd_pro.png" alt="DisplayPad" id="imgdisplaypad" /> </div>'
                + '<a data-toggle="pill" href="#" data-device="displaypad" data-deviceId="' + connectedDevicesIds[DeviceId] + '" role="tab" aria-controls="tab-displaypad" aria-selected="false" title="' + getMessageByKey("Customize") + '" class="actionbtn productbtn displaypad customize-click" onclick="bindDeviceId(this);"><i class="fas fa-wrench"></i> ' + getMessageByKey("Customize") + '</a>'
                + '</div>'
                + '</div>';
        }
    }
    catch (err) {
        //console.log(err);
    }
    return result;
}
function addOwlItem(strdivid, posNumber, countno, connectedDevicesIds) {
    var divindex;
    var sliderContent = '';
    if (posNumber == 2) {
        removeOwlMultipleItems('.dvMacrodockSecSliderItem');
    }
    else if (posNumber == 3) {
        removeOwlMultipleItems('.dvDisplayPadSecSliderItem');
    }
    if (!$(strdivid).length || (strdivid == "#dvMacrodockSec" || strdivid == "#dvDisplayPadSec")) {
        console.log(strdivid);
        $('.owl-carousel .item').each(function (index) {
            console.log(index);
            if (posNumber < Number($(this).attr('data-order'))) {
                if (divindex == undefined) {
                    divindex = index;
                }
            }
        });
        if (posNumber == 4) {
            sliderContent = addHomePageSliderSlid('Makalu');
        }
        else if (posNumber == 5) {
            sliderContent = addHomePageSliderSlid('Makalu67');
        }
        else if (posNumber == 0) {
            sliderContent = addHomePageSliderSlid('Everest');
        }
        else if (posNumber == 1) {
            sliderContent = addHomePageSliderSlid('EverestMini');
        }
        //else if (posNumber == 4) {
        //    sliderContent = addHomePageSliderSlid('MacroPad');
        //}
        //else if (posNumber == 5) {            
        //     sliderContent = addHomePageSliderSlid('DisplayPad');
        //}
        else if (posNumber == 2) {
            //debugger;
            if (connectedDevicesIds && connectedDevicesIds.length > 0) {
                for (var indexNo = 0; indexNo < connectedDevicesIds.length; indexNo++) {
                    sliderContent = addHomePageSliderSlid('MacroPad', posNumber, indexNo, connectedDevicesIds);
                    $('.owl-carousel').trigger('add.owl.carousel', [sliderContent]);
                }
            }
        }

        else if (posNumber == 3) {
            if (connectedDevicesIds && connectedDevicesIds.length > 0) {
                for (var indexNo = 0; indexNo < connectedDevicesIds.length; indexNo++) {
                    sliderContent = addHomePageSliderSlid('DisplayPad', posNumber, indexNo, connectedDevicesIds);
                    $('.owl-carousel').trigger('add.owl.carousel', [sliderContent]);
                }
            }
        }

        if (posNumber != 2 && posNumber != 3) {
            if (countno > 1) {
                $('.owl-carousel').trigger('add.owl.carousel', [sliderContent, divindex])
                    .trigger('refresh.owl.carousel');
            }
            else {
                $('.owl-carousel').trigger('add.owl.carousel', [sliderContent])
                    .trigger('refresh.owl.carousel');
            }
        }
        else {
            setTimeout(function () {
                $('.owl-carousel').trigger('refresh.owl.carousel');
            }, 10);
        }
    }
}

function removeOwlItem(strdiv, countno) {
    if ($(strdiv).length) {
        var divIndex = $(strdiv).closest('.owl-item').index();
        $(".owl-carousel").trigger('remove.owl.carousel', divIndex).trigger('refresh.owl.carousel');
    }
    if (countno > 1) {
        if ($('.owl-carousel .item').length > 0) {
            $("#dvNoDeviceConnected").hide();
            $("#dvHomeDeviceSection").show();
        }
        else {
            $("#dvNoDeviceConnected").show();
            $("#dvHomeDeviceSection").hide();
        }
    }

}
function removeOwlMultipleItems(strdivclass) {
    if ($(strdivclass).length) {
        $(strdivclass).each(function () {
            var divIndex = $(this).closest('.owl-item').index();
            $(".owl-carousel").trigger('remove.owl.carousel', divIndex).trigger('refresh.owl.carousel');
        });
    }
    if ($('.owl-carousel .item').length > 0) {
        $("#dvNoDeviceConnected").hide();
        $("#dvHomeDeviceSection").show();
    }
    else {
        $("#dvNoDeviceConnected").show();
        $("#dvHomeDeviceSection").hide();
    }
}
$(document).on("click", "#btnRazerSync", function () {
    var devicename = getDeviceType();
    $(this).removeAttr('id');
    if (devicename.toLowerCase() == "makalu67") {
        $('#m67_profile_tab').click();
    }
    else if (devicename.toLowerCase() == "everest") {
        $("#profile_tab").click();
    }
    else if (devicename.toLowerCase() == "everestmini") {
        $("#mini60_profile_tab").click();
    }
    else if (devicename.toLowerCase() == "macropad") {
        $("#macropad_profile_tab").click();
    }
});
function validURL(str) {
   // var pattern = new RegExp(/(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@@:%._\+~#=]{1,256}\.[a-z]{1,6}\b([-a-zA-Z0-9@@:%_\+.~#?&//=]*)/g); // fragment locator
    var pattern = new RegExp(/https?:\/\/(?:w{1,3}\.)?[^\s.]+(?:\.[a-z]+)*(?::\d+)?((?:\/\w+)|(?:-\w+))*\/?(?![^<]*(?:<\/\w+>|\/?>))/);
    return !!pattern.test(str);
}

function addToggleMenuItem(strdevice, connectedDevicesIds) {
    var result = "";
    try {
        if (connectedDevicesIds.length > 0) {
            if (connectedDevicesIds.length > 1) {
                for (var indexNo = 0; indexNo < connectedDevicesIds.length; indexNo++) {
                    let disNo = (connectedDevicesIds.length > 1 ? parseInt(indexNo + 1) : "");
                    if (strdevice == 'MacroPad') {
                        result += '<li class="nav-item ">'
                            + '<a class="nav-link" data-deviceId="' + connectedDevicesIds[indexNo] + '" title="' + getMessageByKey("MacroPad") + ' ' + disNo + '" id="macrokeydock_tab_' + connectedDevicesIds[indexNo] + '" onclick="bindDeviceId(this);" data-toggle="pill" href="#tab-macrokeydock" role="tab" aria-controls="tab-macrokeydock" aria-selected="false">' + getMessageByKey("MacroPad") + ' ' + disNo + '</a>'
                            + '</li>';
                    }
                    else if (strdevice == 'DisplayPad') {
                        result += '<li class="nav-item ">'
                            + '<a class="nav-link" data-deviceId="' + connectedDevicesIds[indexNo] + '" title="' + getMessageByKey("DisplayPad") + ' ' + disNo + '" id="displaypad_tab_' + connectedDevicesIds[indexNo] + '" onclick="bindDeviceId(this);" data-toggle="pill" href="#tab-displaypad" role="tab" aria-controls="tab-displaypad" aria-selected="false">' + getMessageByKey("DisplayPad") + ' ' + disNo + '</a>'
                            + '</li>';
                    }
                }
            }
            else {
                if (strdevice == 'MacroPad') {
                    $("#macrokeydock_tab").attr('data-deviceId', connectedDevicesIds[0]);
                }
                else if (strdevice == 'DisplayPad') {
                    $("#displaypad_tab").attr('data-deviceId', connectedDevicesIds[0]);
                }
            }
        }
        if (result) {
            if (strdevice == 'MacroPad') {
                $(".mp_ddl_menu").empty();
                $(".mp_ddl_menu").html(result);
            }
            else if (strdevice == 'DisplayPad') {
                $(".dp_ddl_menu").empty();
                $(".dp_ddl_menu").html(result);
            }
        }
    }
    catch (err) {
        //console.log(err);
    }
    return result;
}
function bindDeviceId(el) {
    $("#hdnActiveDeviceId").val($(el).attr('data-deviceId'))
}
function checkMPSlidExist(str) {
    if ($(str)[0]) {
        return true;
    } else {
        return false;
    }
}
function GetKeyBindingTranslation(str) {
    if (str) {
        var url = 'Home/GetKeybindingTranslation?str=' + str;
        CallMethodGETAsyncWithoutSpinner(url,
            function (result, status, xhr) {
                str = result;
            },
            function (result, status, xhr) {
            },
        );
    }
    return str;
}
function specialCharacterNotAllow(event) {
    var key = event.key;
    var flag = false;
    var keyarr = ["/", "\\", ":", "*", "?", "\"", "<", ">", "|"]
    if (!keyarr.includes(key)) {
        flag = true;
    }
    return flag;
}
// Community build label: the vendor-signed binaries still report 1.9.8.
(function () {
    var LABEL = '1.9.9 (Fixed Build)';
    function fixAll() {
        try {
            var cur = document.getElementById('appCurrentVersion');
            if (cur && cur.textContent && cur.textContent.indexOf('1.9.8') >= 0) {
                cur.textContent = 'v. ' + LABEL;
            }
            var titles = document.querySelectorAll('.m_detail_title');
            for (var i = 0; i < titles.length; i++) {
                var t = titles[i];
                if (t.textContent && /^\s*version\s+1\.9\.8\s*$/i.test(t.textContent)) {
                    t.textContent = 'version ' + LABEL;
                }
            }
            var hidden = document.getElementById('BaseCampVersion');
            if (hidden && hidden.value === '1.9.8') {
                hidden.value = '1.9.9';
            }
        } catch (e) { }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fixAll);
    }
    fixAll();
    if (window.MutationObserver) {
        new MutationObserver(fixAll).observe(document.documentElement, { childList: true, subtree: true });
    }
    setInterval(fixAll, 2000);
})();
// Community build: hide vendor web links and online opt-in / update-check UI.
(function () {
    var CSS = 'ul.socials{display:none!important;}' +
        '#app_checkforupdates{display:none!important;}' +
        '.mbc-hidden{display:none!important;}';
    function apply() {
        try {
            if (!document.getElementById('mbc-hide-style')) {
                var s = document.createElement('style');
                s.id = 'mbc-hide-style';
                s.appendChild(document.createTextNode(CSS));
                (document.head || document.documentElement).appendChild(s);
            }
            var checkboxes = ['SendUserData', 'CheckForUpdates', 'checkforBetaVersion'];
            for (var i = 0; i < checkboxes.length; i++) {
                var box = document.getElementById(checkboxes[i]);
                if (box && box.closest) {
                    var row = box.closest('.custom-control');
                    if (row) { row.classList.add('mbc-hidden'); }
                }
            }
            var supportTiles = document.querySelectorAll('.list_info li');
            for (var j = 0; j < supportTiles.length; j++) {
                if (supportTiles[j].querySelector('a#open-ex-links-support')) {
                    supportTiles[j].classList.add('mbc-hidden');
                }
            }
        } catch (e) { }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', apply);
    }
    apply();
    if (window.MutationObserver) {
        new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
    }
    setInterval(apply, 2000);
})();