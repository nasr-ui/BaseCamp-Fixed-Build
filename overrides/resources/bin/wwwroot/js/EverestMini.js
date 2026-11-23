
//On Ready
$(document).ready(function () {
	GetAnimationFromHWForEverestMini();
});

//----------------Settings---------------------|
function GetEverestMiniSetting() {
	var url = 'EverestMini/GetSetting'
	CallMethodGETDefault(url,
		function (result, status, xhr) {
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {
				$('#mini60_settings_t').empty();
				$('#mini60_settings_t').html(result);
			}
		},
		function (result, status, xhr) {
		},
	)
}
//Save settings data
function SaveEverestMiniSettings(iskeyboardUpdated = false) {
	var url = 'EverestMini/SaveSettings'
	var frm = $("#frmMini60Setting");
	var data = new FormData(frm[0]);
	data.set('KeyboardLayout', $("#frmMini60Setting .language_dd #basic").children("option:selected").attr('value'));
	CallMethodPost(url, data,
		function (result, status, xhr) {
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {
				if (iskeyboardUpdated) {
					UpdateKeyBindingsOnLayoutChangeEV60();
				}
			}
		},
		function (result, status, xhr) {
		},
	)
}

function startEV60UpdatingProgressIndicator() {

	intervalId = setInterval(
		function () {
			// We use the POST requests here to avoid caching problems (we could use the GET requests and disable the cache instead)
			$.post(
				"/home/GetEV60FirmwareUpdateProgress",
				function (progress) {

					$("#lblProgressbar").html(progress + "%");
				}
			);
		},
		1000
	);
}

function stopEV60UpdatingProgressIndicator() {
	$("#lblProgressbar").html("");
	clearInterval(intervalId);
	$("#lblProgressbar").html("");
}

//reset to default settings
//reset selection
function ResetUserDragSelectionForEverestMini() {
	$('.everestMini60Lighting .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
	$('.everestMini60Lighting .unique_keyboard li[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
}
//Paint the newly selected keys immediately so the UI does not wait for the
//round-trip to the keyboard service before showing the chosen colour
function bcApplyEv60CustomColorNow(selectedKeys) {
	if (!selectedKeys) { return; }
	if ($('.everestMini60Lighting input[name="EffectName"]').val() !== 'Custom') { return; }
	var rgb = extractRgbForEverest60($('#EverestMiniLightingSingleColour').css('background-color')) || [];
	if (rgb.length < 3) { return; }
	var colour = "rgba(" + rgb[0] + ", " + rgb[1] + ", " + rgb[2] + ", 0.5)";
	$.each(String(selectedKeys).split(','), function (i, id) {
		id = $.trim(id);
		if (!id) { return; }
		var keySpan = $('.everestMini60Lighting .unique_keyboard span[data-matrixId="' + id + '"]');
		if (keySpan.length > 0) {
			keySpan.parent().find("key").css('background-color', colour);
			return;
		}
		var keyLi = $('.everestMini60Lighting .unique_keyboard li[data-matrixid="' + id + '"]');
		if (keyLi.length > 0) {
			keyLi.find(".led_color").css('background-color', colour);
			customLIColorBindingForEverestMini(keyLi, colour);
		}
	});
}
//The colour picker moved: repaint just the lassoed keys right away so the
//Custom view reacts without waiting for the save round-trip
function bcApplyEv60SelectedColor(color) {
	if (!color) { return; }
	if ($('#frmEverestMini60 input[name="EffectName"]').val() !== 'Custom') { return; }
	var css;
	try {
		css = (typeof color === 'string' && color.charAt(0) === '#') ? hexToRgbAForEverestMini(color) : String(color);
	} catch (e) {
		return;
	}
	var rgb = extractRgbForEverest60(css) || [];
	if (rgb.length < 3) { return; }
	var colour = "rgba(" + rgb[0] + ", " + rgb[1] + ", " + rgb[2] + ", 0.5)";
	$('.everestMini60Lighting .unique_keyboard span[data-keyselectioncolor="selected"]').each(function () {
		$(this).parent().find("key").css('background-color', colour);
	});
	$('.everestMini60Lighting .unique_keyboard li[data-keyselectioncolor="selected"]').each(function () {
		$(this).find(".led_color").css('background-color', colour);
		customLIColorBindingForEverestMini($(this), colour);
	});
}
//The Custom view has no dual-colour pickers, so saving wrote the literal
//string "undefined" into Color2/Color3. The UI service then fails to render
//this effect later (NullReferenceException), which is what made the lighting
//tab load poorly. Feed it real colours.
function bcEnsureEv60DualColors() {
	var created = [];
	[['ev60_dc_dual1', '#0044ff'], ['ev60_dc_dual2', '#f0cc20']].forEach(function (def) {
		if ($('#' + def[0] + ' .colorpicker-circle-anchor__color').length > 0) { return; }
		var $tmp = $('<div>').attr('id', def[0]).css('display', 'none');
		$tmp.append($('<div class="colorpicker-circle-anchor__color">').css('background-color', def[1]));
		$('body').append($tmp);
		created.push($tmp);
	});
	return created;
}
//The custom lighting partial redefines SaveEverestLightingEffectMini60 on every
//load. Saving happens on almost every edit and takes seconds, so run it without
//the blocking full-screen overlay.
function bcPatchEverestMiniCustomSave() {
	if (typeof SaveEverestLightingEffectMini60 !== "function" || SaveEverestLightingEffectMini60.bcPatched) { return; }
	var originalSave = SaveEverestLightingEffectMini60;
	var wrappedSave = function (resetSetting, selectedKeys) {
		try { bcApplyEv60CustomColorNow(selectedKeys); } catch (e) { }
		var tmpDualColours = [];
		try { tmpDualColours = bcEnsureEv60DualColors(); } catch (e) { }
		window.bcQuietLoaders = (window.bcQuietLoaders || 0) + 1;
		try {
			return originalSave.apply(this, arguments);
		}
		finally {
			window.bcQuietLoaders--;
			$.each(tmpDualColours, function (i, el) { el.remove(); });
		}
	};
	wrappedSave.bcPatched = true;
	SaveEverestLightingEffectMini60 = wrappedSave;
}
function EverestMiniResettoDefault() {
	var url = 'EverestMini/ResetSettings'
	var frm = $("#frmMini60Setting");
	var data = new FormData(frm[0]);
	CallMethodPost(url, data,
		function (result, status, xhr) {
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {
				$("#everestmini_tab").trigger("click");
			}
		},
		function (result, status, xhr) {
		},
	)
}
//---------------------------------------------|
function GetDefaultLightingForEverestMini() {

	//
	//StopSyncEffectTimer();
	var url = 'EverestMini/GetDefaultLighting'
	CallMethodGETDefault(url,
		function (result, status, xhr) {
			if (typeof result !== 'string') {
				console.error('GetDefaultLighting failed:', result && result.message);
				return;
			}
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {

				$('.everestMini60Lighting .effcet-contentMini60').empty();
				$(".everestMini60Lighting .colorpicker-default").remove();
				$('.everestMini60Lighting .effcet-contentMini60').html(result);
				bcPatchEverestMiniCustomSave();
				$('.everestMini60Lighting .effects a').removeClass("active");
				var effectName = $(result).find('input[name="EffectName"]').val();
				var linktoactivate = $('.effects a[data-id="' + effectName + '"]');
				$(linktoactivate).addClass("active");

				ChangeKeyboardLightingEffectForEverestMini();
				ChangeHoverEffectonKeyboardForEverestMini(effectName);
				LoadLightingKeyboardForEverestMini();

			}
		},
		function (result, status, xhr) {
		},
	)
}
function ChangeHoverEffectonKeyboardForEverestMini(effectName) {
	if (effectName === "Custom") {
		$('.everestMini60Lighting .unique_keyboard').addClass("hoverEffect");
		$(".everestMini60Lighting #dvMultiSelectKeyBoard").addClass("IsSelectable");
		$('.everestMini60Lighting .unique_keyboard').css({'pointer-events': 'auto'});
	}
	else {
		$('.everestMini60Lighting .unique_keyboard').removeClass("hoverEffect");
		$(".everestMini60Lighting #dvMultiSelectKeyBoard").removeClass("IsSelectable");
		$('.everestMini60Lighting .unique_keyboard').css({ 'pointer-events': 'none'});
	}
}
//Sets the layout on lighting page
function LoadLightingKeyboardForEverestMini() {
	var languageCode = $('#frmEverestMini60 #KeyboardLayoutMini60').val();
	//$(".everestMini60Lighting .keyboard_english").hide();
	//$(".everestMini60Lighting .keyboard_french").hide();
	//$(".everestMini60Lighting .keyboard_german").hide();
	//$(".everestMini60Lighting .keyboard_italian").hide();
	//$(".everestMini60Lighting .keyboard_norwegian").hide();
	//$(".everestMini60Lighting .keyboard_spanish").hide();
	//$(".everestMini60Lighting .keyboard_EnglishUK").hide();

	$("#dvEV60MultiSelectKeyBoardContainer").addClass("d-none").css('display','none');
	$("#keyboard_french").hide();
	$("#DE_dvEV60MultiSelectKeyBoardContainer").addClass("d-none").css('display', 'none');
	$("#keyboard_italian").hide();
	$("#NO_dvEV60MultiSelectKeyBoardContainer").addClass("d-none").css('display', 'none');
	$("#keyboard_spanish").hide();
	$("#UK_dvEV60MultiSelectKeyBoardContainer").addClass("d-none").css('display', 'none');

	if (languageCode == "French") {
		$("#keyboard_french").show();
	}
	else if (languageCode == "German") {
		$("#DE_dvEV60MultiSelectKeyBoardContainer").removeClass("d-none").removeAttr('style');
	}
	else if (languageCode == "Italian") {
		$("#keyboard_italian").show();
	}
	else if (languageCode == "Nordic") {
		$("#NO_dvEV60MultiSelectKeyBoardContainer").removeClass("d-none").removeAttr('style');
	}
	else if (languageCode == "Spanish") {
		$("#keyboard_spanish").show();
	}
	else if (languageCode == "UK") {
		$("#UK_dvEV60MultiSelectKeyBoardContainer").removeClass("d-none").removeAttr('style');
	}
	else {
		$("#dvEV60MultiSelectKeyBoardContainer").removeClass("d-none").removeAttr('style');
	}
}
//sets the display key image
function SetDisplayKeyImageForEverestMini() {
	var url = 'EverestMini/GetDisplayKeyImages'
	CallMethodGET(url,
		function (result, status, xhr) {
			var $keySpan = $(".everestMini60Lighting .unique_keyboard span[data-id='257']");
			$keySpan.find('img').attr('src', result.data.sW1ImgURL);

			$keySpan = $(".everestMini60Lighting .unique_keyboard span[data-id='258']");
			$keySpan.find('img').attr('src', result.data.sW2ImgURL);

			$keySpan = $(".everestMini60Lighting .unique_keyboard span[data-id='259']");
			$keySpan.find('img').attr('src', result.data.sW3ImgURL);

			$keySpan = $(".everestMini60Lighting .unique_keyboard span[data-id='260']");
			$keySpan.find('img').attr('src', result.data.sW4ImgURL);
		},
		function (result, status, xhr) {
		},
	)

}

//socket
function GetAnimationFromHWForEverestMini() {

	var getWebSocketMessagesFromEverest60 = function (onMessageReceived) {
		var scheme = document.location.protocol == "https:" ? "wss" : "ws";
		var url = `` + scheme + `://${location.host}/EverestMini/GetAnimationFromHW`
		//console.log('url is: ' + url);

		var webSocket = new WebSocket(url);

		webSocket.onmessage = onMessageReceived;
		webSocket.onclose = (event) => {
			webSocket = null;
		};
	};

	getWebSocketMessagesFromEverest60(function (message) {
		if (message != null && message.data != null) {
			if ($("#pills-tab #everestmini_tab").hasClass("active") && $("#tab-everestmini #mini60_lighting_tab").hasClass("active")) {
				//While a Custom save is in flight the keyboard still reports the
				//previous colours; repainting from it would undo the colour just picked
				if ($('#frmEverestMini60 input[name="EffectName"]').val() === 'Custom' && (window.bcQuietLoaders || 0) > 0) {
					return;
				}
				var arrcolors = JSON.parse(message.data);
				bcQueueKeyColorsForEverestMini(arrcolors);
			}
		}

	});
}
function SetAllKeyColorsForEverestMini(arrColors) {

	var colors = arrColors;
	//The keyboard has ~590 led elements across the layouts, and the hardware
	//pushes a frame several times a second. Running an attribute query per led
	//blocked the UI for hundreds of ms, so index the elements once and paint
	//them directly.
	if (!bcEv60ColorMaps || bcEv60ColorMaps.spanCount !== document.querySelectorAll('.everestMini60Lighting .unique_keyboard span[data-matrixId]').length) {
		bcEv60ColorMaps = { spans: {}, lists: {} };
		$('.everestMini60Lighting .unique_keyboard span[data-matrixId]').each(function () {
			var id = this.getAttribute('data-matrixId');
			(bcEv60ColorMaps.spans[id] = bcEv60ColorMaps.spans[id] || []).push(this);
		});
		$('.everestMini60Lighting .unique_keyboard li[data-matrixid]').each(function () {
			var id = this.getAttribute('data-matrixid');
			(bcEv60ColorMaps.lists[id] = bcEv60ColorMaps.lists[id] || []).push(this);
		});
		bcEv60ColorMaps.spanCount = document.querySelectorAll('.everestMini60Lighting .unique_keyboard span[data-matrixId]').length;
	}
	var maps = bcEv60ColorMaps;
	$.each(colors, function (i, val) {
		var red = val.r ? val.r++ : val.r = 0;
		var green = val.g ? val.g++ : val.g = 0;
		var blue = val.b ? val.b++ : val.b = 0;
		var colour = "rgba(" + red + ", " + green + ", " + blue + ", 0.5)";
		var spans = maps.spans[i];
		if (spans && spans.length > 0) {//keyboard key color
			for (var s = 0; s < spans.length; s++) {
				var keyEl = spans[s].parentElement && spans[s].parentElement.querySelector("key");
				if (keyEl) { keyEl.style.backgroundColor = colour; }
			}
			return;
		}
		var lis = maps.lists[i];
		if (lis && lis.length > 0) {//side panel led color
			for (var l = 0; l < lis.length; l++) {
				var ledEl = lis[l].querySelector(".led_color");
				if (ledEl) { ledEl.style.backgroundColor = colour; }
				customLIColorBindingForEverestMini(lis[l], colour);
			}
		}
	});
}
//Hardware colour frames arrive in bursts; repaint once per burst with the
//latest frame instead of once per message
var bcEv60ColorMaps = null;
var bcEv60PendingColors = null;
var bcEv60ColorPaintTimer = null;
function bcQueueKeyColorsForEverestMini(arrColors) {
	//While minimized to the tray there is nothing to see; skip the repaint work
	if (document.hidden) { return; }
	bcEv60PendingColors = arrColors;
	if (bcEv60ColorPaintTimer) { return; }
	bcEv60ColorPaintTimer = setTimeout(function () {
		bcEv60ColorPaintTimer = null;
		var colors = bcEv60PendingColors;
		bcEv60PendingColors = null;
		if (colors) { SetAllKeyColorsForEverestMini(colors); }
	}, 150);
}
var bcEv60SyncFlagLast = null;
function ChangeSyncColorFlagForEverestMini(Start) {
	//The picker fires change continuously; only tell the service when the flag
	//actually flips instead of posting once per colour tweak
	var flag = !!Start;
	if (bcEv60SyncFlagLast === flag) { return; }
	bcEv60SyncFlagLast = flag;
	$.post(
		"/EverestMini/SyncColorFlagChanged?startSync=" + Start,
		function () {
		}
	);
}
function GetLightingEffectDataForEverestMini(effect) {
	//console.log("trigger");
	//StopSyncEffectTimer();
	var url = 'EverestMini/GetSelectedLighting?_effectName=' + effect;

	CallMethodGETDefaultAsync(url,
		function (result, status, xhr) {
			if (typeof result !== 'string') {
				console.error('GetSelectedLighting failed:', result && result.message);
				return;
			}
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {
				$('.everestMini60Lighting .effcet-contentMini60').empty();
				$(".everestMini60Lighting .colorpicker-default").remove();
				$('.everestMini60Lighting .effcet-contentMini60').html(result);
				bcPatchEverestMiniCustomSave();
				ChangeKeyboardLightingEffectForEverestMini();
			}
		},
		function (result, status, xhr) {
		},
	)
}

function ChangeKeyboardLightingEffectForEverestMini() {

	everestCustomLightingForEverestMini();
	//StopSyncEffectTimer();
	var effectName = $('#frmEverestMini60 input[name="EffectName"]').val();
	if (!effectName) { return; }
	//Keep the lassoed keys while editing Custom; clearing the selection here made
	//every colour change drop it and forced the user to select the keys again
	if (effectName !== "Custom") {
		ResetUserDragSelectionForEverestMini();
	}
	ChangeHoverEffectonKeyboardForEverestMini(effectName);
	if (effectName === "Custom") {

		//Hide the MMd doc for custom only
		$("#mini60_lighting_t #dvkeyboardDispalyDial").hide();

		//hide the sarrounding led
		$('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_top').show();
		$('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_bottom').show();
		$('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_left').show();
		$('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_right').show();

		$('#mini60_lighting_t #dvkeyboardRightContent .led_lights_top').show();
		$('#mini60_lighting_t #dvkeyboardRightContent .led_lights_bottom').show();
		$('#mini60_lighting_t #dvkeyboardRightContent .led_lights_left').show();
		$('#mini60_lighting_t #dvkeyboardRightContent .led_lights_right').show();
	}
	else {

		//reset the key color
		
		$('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_top').hide();
		$('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_bottom').hide();
		$('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_left').hide();
		$('#mini60_lighting_t #dvkeyboardLeftContent .led_lights_right').hide();

		$('#mini60_lighting_t #dvkeyboardRightContent .led_lights_top').hide();
		$('#mini60_lighting_t #dvkeyboardRightContent .led_lights_bottom').hide();
		$('#mini60_lighting_t #dvkeyboardRightContent .led_lights_left').hide();
		$('#mini60_lighting_t #dvkeyboardRightContent .led_lights_right').hide();
	}

	if (effectName !== "Off") {
		if (effectName === "Static") {
			ChangeSyncColorFlagForEverestMini(false);

			setTimeout(function () { SetStaticColorOnKeys(); }, 500);			
		}
		else {
			ChangeSyncColorFlagForEverestMini(true);
		}
	}
	else {
		//for off
		ChangeSyncColorFlagForEverestMini(false);
		$('.everestMini60Lighting .unique_keyboard key').css('background-color', '');
		
	}
}

//Sets the static color on all keys
function SetStaticColorOnKeys() {
	var colour = $('#ev60_dc_single .colorpicker-circle-anchor__color').css("background-color");
	if (colour.includes("rgb")) {
		colour = extractRgbForEverest60(colour);
	}
	else {
		colour = extractRgbForEverest60(hexToRgbAForEverestMini(colour));
	}
	if (colour[0] == 0 && colour[1] == 0 && colour[2] == 0) {
		colour = $("#EverestMiniLightingSingleColour").val();
		if (colour.includes("rgb")) {
			colour = extractRgbForEverest60(colour);
		}
		else {
			colour = extractRgbForEverest60(hexToRgbAForEverestMini(colour));
		}
	}
	var brightness = $('#EV60_Brightness').val();
	colour = "rgba(" + colour[0] + ", " + colour[1] + ", " + colour[2] + ", " + ((brightness / 102) - 0.2) + ")";
	$('.everestMini60Lighting .unique_keyboard key').css('background-color', colour);
}


//Everest Keybinding-End
// Custom Everest Lighting Mode Start
//https://cdpn.io/Mobius1/debug/qRxaqQ
//https://mobius1.github.io/Selectable/api/methods/enable.html
var selectableEv60 = null;
function everestCustomLightingForEverestMini() {
	var effectName = $('#frmEverestMini60 input[name="EffectName"]').val();
	if (!effectName) { return; }
	bcPatchEverestMiniCustomSave();
	var languageCode = $('.everestMini60Keybinding #KeyboardLayoutMini60').val();
	//reset the object if layout is changed
	if (selectableEv60 != null) {
		if (effectName.toLowerCase() == 'custom') {
			if (selectableEv60.container.getAttribute("data-language") != languageCode) {
				selectableEv60.disable();
				selectableEv60 = null;
			}
		}
	}

	if (selectableEv60 != null) {
		if (effectName.toLowerCase() == 'custom') {
			selectableEv60.enable();
		}
		else {
			selectableEv60.disable();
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

	if (languageCode == "German") {
		container = document.getElementById("DE_dvEV60MultiSelectKeyBoardContainer");
	}	
	else if (languageCode == "Nordic") {
		container = document.getElementById("NO_dvEV60MultiSelectKeyBoardContainer");
	}
	else if (languageCode == "UK") {
		container = document.getElementById("UK_dvEV60MultiSelectKeyBoardContainer");
	}
	else {
		container = document.getElementById("dvEV60MultiSelectKeyBoardContainer");
	}

	
	var rect = container.getBoundingClientRect();
	//var boxes = [].slice.call(container.getElementsByClassName("box"));
	var filter = "selectable";
	/* INIT SELECTABLE */

	selectableEv60 = new Selectable({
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

	selectableEv60.on("end", function (e, selected, unselected) {

		if (effectName !== "Custom") {
			return;
		}
		//reset selection
		ResetUserDragSelectionForEverestMini();

		$.each(selected, function (key, value) {
			if (value.node.localName == "li") {
				$(value.node).attr('data-keyselectioncolor', 'selected');
				
			}
			else {
				var keySpan = $(value.node).find("span[data-id]");
				$(keySpan).attr('data-keyselectioncolor', 'selected');
			}
		});

		var MatrixIds = getSelectedKeyIdsForEverestMini();

		if (MatrixIds !== "") {
			SaveEverestLightingEffectMini60(false, MatrixIds);
		}
		//console.log(MatrixIds);
	});
}
//Return selected matrix ids
function getSelectedKeyIdsForEverestMini() {
	var MatrixIds = $('.everestMini60Lighting .unique_keyboard span[data-keyselectioncolor="selected"],.everestMini60Lighting .unique_keyboard li[data-keyselectioncolor="selected"]').map(function () {
		return $(this).attr("data-matrixId");
	}).get().join();

	return MatrixIds;
}
function customLIColorBindingForEverestMini(lielement, colour) {
	//Called for every side led on every hardware frame, so keep it off jQuery
	var el = (lielement && lielement.nodeType) ? lielement : (lielement && lielement[0]);
	if (!el || !el.closest) { return; }
	var holder = el.closest('.setBordercolrEffect');
	if (!holder) { return; }
	var classes = holder.className || '';
	var bdr = el.querySelector(".led_bdr");
	if (!bdr) { return; }
	if (classes.indexOf('led_lights_top') > -1) {
		bdr.style.borderBottom = '2px solid ' + colour;
	}
	else if (classes.indexOf('led_lights_left') > -1) {
		bdr.style.borderRight = '2px solid ' + colour;
	}
	else if (classes.indexOf('led_lights_bottom') > -1) {
		bdr.style.borderBottom = '2px solid ' + colour;
	}
	else if (classes.indexOf('led_lights_right') > -1) {
		bdr.style.borderLeft = '2px solid ' + colour;
	}
}
function extractRgbForEverest60(css) {
	return css.match(/[0-9.]+/gi)
}
function hexToRgbAForEverestMini(hex) {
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
function runProgramKeyBindingEverest60() {
	const { ipcRenderer } = require("electron");
	ipcRenderer.send("select-ev60-run-program");
	//try {
	//	startAjaxLoader();

	//	let options = {
	//		//Placeholder 1
	//		title: "Run Program",

	//		//Placeholder 4
	//		buttonLabel: "Save",

	//		//Placeholder 3
	//		filters: [
	//			{ name: 'All Files', extensions: ['*'] },
	//		],
	//		properties: ['openFile']
	//	}
	//	showOpenDialog_returnFilePath(options).then(path => {
	//		if (path != undefined && path != "") {
	//			$('#EverestMiniFunctionValueExe').val(path);
	//			$('#spanEverestMiniFunctionValueExe').text(path);
	//			SaveEverest60KeyBinding();
	//		}
	//	});

	//} catch (e) {
	//	console.log(e);
	//}
	//finally {
	//	stopAjaxLoader();
	//}
}
$(document).on('click', '.everestMini60Keybinding .unique_keyboard span[data-id], a[data-id]', function (e) {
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
	GetSelectedKeyLayerTypeForEverestMini(KeyId);
	//var $currentTab = '';
	//if ($('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + KeyId + '"]').length > 1) {
	//	$('.ev60Layer').show();
	//	$('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + KeyId + '"]').each(function (i, obj) {
	//		var atext = $(this).text();
	//		if ($("#ev60fnlayer").is(":checked")) {
	//			if (atext.includes('FN')) {
	//				$currentTab = $(this);
	//				$("#ev60fnlayer").prop("checked", true);
	//			}
	//		} else {
	//			if (!atext.includes('FN')) {
	//				$currentTab = $(this);
	//				$("#ev60defaultlayer").prop("checked", true);
	//			}
	//		}

	//	});
	//	if ($currentTab) {
	//		$currentTab.attr('data-isFromPage','True');
	//		$currentTab.trigger('click');
	//	}
	//}
	//else {
	$(".everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid='" + KeyId + "']").trigger('click');
	//}

});
/////%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

// Everest Display Dial

//Gets the _DisplayDial  partial view
function GetDisplayDialForEverestMini() {
	var url = 'EverestMini/GetDisplayDial';
	CallMethodGETDefault(url,
		function (result, status, xhr) {
			$('#e_display_t').empty();
			$('#e_display_t').html(result);
		},
		function (result, status, xhr) {
		},
	)

}

/////%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

// Everest Keybinding-Start

function DeleteEverestKeyBindingForEverestMini(id,layerType) {
	var KeyId = id;
	var url = 'EverestMini/DeleteEverest60KeyBinding?KeyId=' + KeyId + '&fnLayer=' + layerType;;
	CallMethodGET(url,
		function (result, status, xhr) {
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {
				$("#dv_EverestMini60_DeleteKeyBinding .modal").modal('hide');
				$('body').removeClass('modal-open');
				$('.modal-backdrop').remove();
				GetAllKeyboardBindingForEverestMini();
			}
		},
		function (result, status, xhr) {
		},
	)
}


function SetEverestBindedKeyColorForEverestMini() {
	$(".everestMini60Keybinding .unique_keyboard span").removeAttr('data-keycolor');
	$('.everestMini60Keybinding .ev_keybindingmini60_tab a').each(function () {
		var $keyTab = $(this);
		var keyId = $keyTab.attr('data-keyid');
		//var isBindedFlag = false;
		//if ($('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + keyId + '"]').length > 1) {
		//	//$('.ev60Layer').show();
		//	$('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + keyId + '"]').each(function (i, obj) {
		//		if ($(this).attr('data-keyassigned').toLowerCase() == ("True").toLowerCase()) {
		//			isBindedFlag = true;
		//		}

		//	});
		//}
		//selects the keyboard key

		var $keySpan = $(".everestMini60Keybinding .unique_keyboard span[data-id='" + keyId + "']");
		if ($keySpan.length == 0) {
			$keySpan = $(".everestMini60Keybinding .unique_keyboard a[data-id='" + keyId + "']");
		}
		var colorvalue = $keySpan.attr('data-keycolor');
		if ($keyTab.attr('data-keyassigned').toLowerCase() == ("True").toLowerCase()) {
			if ($keyTab.attr('data-function') == 'Default') {
				//$keySpan.attr('data-keycolor', 'gery');
			} else if ($keyTab.attr('data-function') == 'Disable') {
				if (!colorvalue) {
					$keySpan.attr('data-keycolor', 'red');
				}
			} else {
				if (!colorvalue) {
					$keySpan.attr('data-keycolor', 'blue');
				}
			}
		} else {
			//if (!isBindedFlag) {
				$keySpan.attr('data-keycolor', '');
			//}
		}

	});
}

function GetAllKeyboardBindingForEverestMini() {
	var layerType = 1;
	if ($("#ev60fnlayer").prop('checked')) {
		layerType = 3;
	}
	var url = 'EverestMini/GetAllKeyboardBinding?LayerType=' + layerType;
	CallMethodGETDefaultAsync(url,
		function (result, status, xhr) {
			if (typeof result !== 'string') {
				console.error('GetAllKeyboardBinding failed:', result && result.message);
				return;
			}
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {

				$('.everestMini60Keybinding .sidebar_mini').empty();
				$('.everestMini60Keybinding .sidebar_mini').html(result);
				//setTimeout(function () { SetEverestBindedKeyColor(); }, 2000);
				SetEverestBindedKeyColorForEverestMini();
				//var linkKey = $('.everestMini60Keybinding .ev_keybindingmini60_tab a')[0];
				//$(linkKey).trigger('click');

				$('.everestMini60Keybinding .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
				$('.everestMini60Keybinding .unique_keyboard a[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
				//GetSelectedKeyboardBinding(0);
				$('.everestMini60Keybinding .everestmini_kb_edit').empty();
				LoadKeyboardForEverestMini();
				//$('.everestMini60Keybinding .everestmini_kb_edit').html(null);;

			}
		},
		function (result, status, xhr) {			
		},
	)
}

function LoadKeyboardForEverestMini() {

	var languageCode = $('#KeyboardLayoutMini60').val();
	$(".everestMini60Keybinding #keyboard_english").addClass("d-none");
	$(".everestMini60Keybinding #keyboard_french").hide();
	$(".everestMini60Keybinding #keyboard_de").addClass("d-none");
	$(".everestMini60Keybinding #keyboard_italian").hide();
	$(".everestMini60Keybinding #keyboard_no").addClass("d-none");
	$(".everestMini60Keybinding #keyboard_spanish").hide();
	$(".everestMini60Keybinding #keyboard_uk").addClass("d-none");

	if (languageCode == "French") {
		$(".everestMini60Keybinding #keyboard_french").show();
	}
	else if (languageCode == "German") {
		$(".everestMini60Keybinding #keyboard_de").removeClass("d-none");
	}
	else if (languageCode == "Italian") {
		$(".everestMini60Keybinding #keyboard_italian").show();
	}
	else if (languageCode == "Nordic") {
		$(".everestMini60Keybinding #keyboard_no").removeClass("d-none");
	}
	else if (languageCode == "Spanish") {
		$(".everestMini60Keybinding #keyboard_spanish").show();
	}
	else if (languageCode == "UK") {
		$(".everestMini60Keybinding #keyboard_uk").removeClass("d-none");
	}
	else {
		$(".everestMini60Keybinding #keyboard_english").removeClass("d-none");
	}

}

function GetSelectedKeyboardBindingForEverestMini(id, KeyId) {
	var layer = $('.everestMini60Keybinding .ev_keybindingmini60_tab a[id="' + id + '"]').attr('data-layertype');
	var functiontype = $('.everestMini60Keybinding .ev_keybindingmini60_tab a[id="' + id + '"]').attr('data-function');
	if (functiontype=='Default') {
		$(".everestMini60Keybinding .unique_keyboard span[data-id='" + KeyId + "']").removeAttr('data-keycolor');
	}
	var layerType = 1;
	if (layer == 1) {
		//var isfrompage = $('.everestMini60Keybinding .ev_keybindingmini60_tab a[id="' + id + '"]').attr('data-isFromPage');
		//if (isfrompage != "False") {
			if ($("#ev60fnlayer").prop('checked')) {
				layerType = 3;
			}
			else {
				layerType = layer;
			}
		//}
		//else {
		//	layerType = layer;
		//}
	} else {
		//var isfrompage = $('.everestMini60Keybinding .ev_keybindingmini60_tab a[id="' + id + '"]').attr('data-isFromPage');
		//if (isfrompage != "False") {
			if ($("#ev60fnlayer").prop('checked')) {
				layerType = 3;
			}
			else {
				layerType = layer;
			}
		//}
		//else {
		//	layerType = layer;
		//}
	}
	if (layerType == 3) {
		//$("#ev60fnlayer").prop('checked', true);
		//$("#ev60defaultlayer").prop('checked', false);
	}
	else {
		//$("#ev60defaultlayer").prop('checked', true);
		//$("#ev60fnlayer").prop('checked', false);
	}
	var selectedKeyid = $("#frmEverestMini60_KeyBinding #KeyId").val();
	var functionval = $('#frmEverestMini60_KeyBinding #cmb_everestmini_kb_FunctionValue').val();
	var functionType = $('#frmEverestMini60_KeyBinding #cmb_everestmini_kb_FunctionType').val();
	if (selectedKeyid == -1) {
		$("#frmEverestMini60_KeyBinding #KeyId").val(KeyId);
		//$.ajaxSetup({ async: false });
		SaveEverest60KeyBinding();
		//$.ajaxSetup({ async: true });
	}
	var $ev60fnlayer = $("#ev60fnlayer");
	var url = 'EverestMini/GetSelectedKeyboardBinding?KeyId=' + KeyId + '&fnLayer=' + layerType;
	$("#hfLayerFlag").val("false");
	CallMethodGETDefault(url,
		function (result, status, xhr) {
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {

				//$('.ev60Layer').show();
				$('.everestMini60Keybinding .everestmini_kb_edit').empty();
				$('.everestMini60Keybinding .everestmini_kb_edit').html(result);
				$("#dv_everest60_kb_Sub_FunctionValue").css('display', 'none');
				$("#dv_everest60_kb_Sub_FunctionValue .m_detail_title").text('');
				$('.everestMini60Keybinding .ev_keybindingmini60_tab a').each(function () {

					var $keyTab = $(this);
					var keyId = $keyTab.attr('data-keyid');
					//if ($('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + keyId + '"]').length > 1) {
					//	$('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + keyId + '"]').each(function (i, obj) {
					//		if ($(this).attr('data-function') == 'Default') {
					//			$(this).css('display', 'none');
					//		}
					//	});
					//}
					//else {
					if ($keyTab.attr('data-function') == 'Default') {
						$('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + keyId + '"]').css('display', 'none');
					}
					//}
				});
				var $currentTab = '';
				//if ($('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + KeyId + '"]').length > 1) {
				//	$('.ev60Layer').show();
				//	$('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + KeyId + '"]').each(function (i, obj) {
				//		var atext = $(this).text();
				//		if ($ev60fnlayer.is(":checked")) {
				//			if (atext.includes('FN')) {
				//				$currentTab = $(this);
				//				$("#ev60fnlayer").prop("checked", true);
				//			}
				//		} else {
				//			if (!atext.includes('FN')) {
				//				$currentTab = $(this);
				//				$("#ev60defaultlayer").prop("checked", true);
				//			}
				//		}
				//		if ($(this).attr('data-keyassigned').toLocaleLowerCase() == 'true') {
				//			$(this).css('display', '');
				//		}

				//	});
				//}
				//else {
				$('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + KeyId + '"]').css('display', 'none');
				$currentTab = $('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + KeyId + '"]');
				//}
				$('.everestMini60Keybinding .ev_keybindingmini60_tab a').removeClass('active');
				//var $currentTab = $('.everestMini60Keybinding .ev_keybindingmini60_tab a[data-keyid="' + KeyId + '"]');
				//$currentTab.attr('data-isFromPage', 'False');
				$currentTab.css('display', '');
				$currentTab.addClass('active');
				var $keySpan = $(".everestMini60Keybinding .unique_keyboard span[data-id='" + KeyId + "']");
				if ($keySpan.length == 0) {
					$keySpan = $(".everestMini60Keybinding .unique_keyboard a[data-id='" + KeyId + "']");
				}

				if (selectedKeyid == -1) {
					$currentTab.attr('data-keyassigned', true);
					$currentTab.attr('data-function', functionType);
					var spanFuntype = $('.everestMini60Keybinding .key-tabs a.active').find('span.key_title');
					spanFuntype.text(functionval);
				}

				if ($currentTab.attr('data-keyassigned').toLowerCase() == ("True").toLowerCase()) {
					if ($currentTab.attr('data-function') == 'Default') {
						$keySpan.attr('data-keycolor', '');
					} else if ($currentTab.attr('data-function') == 'Disable') {
						$keySpan.attr('data-keycolor', 'red');
					} else {
						$keySpan.attr('data-keycolor', 'blue');
					}
				}

				//selects the keyboard key      
				$('.everestMini60Keybinding .unique_keyboard a[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
				$('.everestMini60Keybinding .unique_keyboard span[data-keyselectioncolor="selected"]').removeAttr("data-keyselectioncolor");
				var keySpan;
				keySpan = $(".everestMini60Keybinding .unique_keyboard span[data-id='" + KeyId + "']");
				$(keySpan).attr('data-keyselectioncolor', 'selected');

				//Show hide delete button.
				if (KeyId != 0 && $('#frmEverestMini60_KeyBinding #FunctionValue').val() != '') {
					if ($currentTab.attr('data-layertype') == '3') {
						Everest60FNLayerCheckIsDefaultBindingOrNot(KeyId, $currentTab.attr('data-function'), $currentTab.attr('data-functionvalue')); 
					} else {
						$(".everestMini60Keybinding #btnDeleteEverestMiniKeyBinding").css('display', 'block');
					}
				} else {
					$(".everestMini60Keybinding #btnDeleteEverestMiniKeyBinding").css('display', 'none');
				}
			}

		},
		function (result, status, xhr) {
		},
	)

}

function customEverestMiniLIColorBinding(lielement, colour) {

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
$(document).on('click', '.ev60-color-type a, .ev60direction a', function () {
	//ChangeKeyboardLightingEffect();
	SaveEverestLightingEffectMini60(false);
});


$(document).on('change', '#EV60Bsyncprofile, #EV60Bsyncdevice, #EV60SyncDisplay', function () {
	//$('#Bsyncprofile').change(function () {
	SaveEverestLightingEffectMini60(false);
});
function openFolderKeyBindingEverest60() {
	const { ipcRenderer } = require("electron");
	ipcRenderer.send("select-ev60-open-folder");
	//try {
	//	startAjaxLoader();

	//	let options = {
	//		title: "Open Folder",

	//		//Placeholder 4
	//		buttonLabel: "Save",

	//		properties: ['openDirectory']
	//	}
	//	showOpenDialog_returnFilePath(options).then(path => {
	//		if (path != undefined && path != "") {
	//			$('#everest60FunctionValueOpenFolder').val(path);
	//			$('#spaneverest60FunctionValueOpenFolder').text(path);
	//			SaveEverest60KeyBinding();
	//		}
	//	});

	//} catch (e) {
	//	console.log(e);
	//}
	//finally {
	//	stopAjaxLoader();
	//}
}
function GetSelectedKeyLayerTypeForEverestMini(KeyId) {
	if ($("#hfLayerFlag").val() == "false") {
		var layerType = 1;
		if ($("#ev60fnlayer").prop('checked')) {
			layerType = 3;
		}
		var url = 'EverestMini/GetSelectedKeyLayerType?KeyId=' + KeyId + '&fnLayer=' + layerType;
		CallMethodGETDefaultWithoutSpinner(url,
			function (result, status, xhr) {
				if (result.isBetaProgram == true) {
					OpenFeedbackFormModal(true);
					BindFeedbackFormModal(result.data)
				} else {
					if (result.data == 3) {
						//$("#ev60fnlayer").prop("checked", true);
						//$("#ev60defaultlayer").prop("checked", false);
					} else {
						//$("#ev60fnlayer").prop("checked", false);
						//$("#ev60defaultlayer").prop("checked", true);
					}
				}
			},
			function (result, status, xhr) {
			},
		)
	}
}

function Everest60FNLayerCheckIsDefaultBindingOrNot(KeyId, FunctionType, FunctionValue) {
	var encodedFunctionName = encodeURIComponent(FunctionValue);
	var url = 'EverestMini/Everest60FNLayerCheckIsDefaultBindingOrNot?KeyId=' + KeyId + '&FunctionType=' + FunctionType + '&FunctionValue=' + encodedFunctionName;
	CallMethodGETDefaultWithoutSpinner(url,
		function (result, status, xhr) {
			if (result.isBetaProgram == true) {
				OpenFeedbackFormModal(true);
				BindFeedbackFormModal(result.data)
			} else {
				if (result.data == true) {
					$(".everestMini60Keybinding #btnDeleteEverestMiniKeyBinding").css('display', 'none');
				} else {
					if (FunctionType == 'Default') {
						$(".everestMini60Keybinding #btnDeleteEverestMiniKeyBinding").css('display', 'none');
					}
					else {
						$(".everestMini60Keybinding #btnDeleteEverestMiniKeyBinding").css('display', 'block');
					}
				}
			}
		},
		function (result, status, xhr) {
		},
	)
}