//Normal ajax call with spinner
$.ajaxSetup({ timeout: 25000 });

//Every lighting save makes the service rewrite the keyboard flash, which is
//slow and cannot overlap safely. The picker fires saves faster than the flash
//can finish, so queue them: one save in flight, rapid normal edits collapse to
//the latest, and reset saves are never dropped.
(function ($) {
    var rawAjax = $.ajax;
    var queues = {};
    var TRAILING_DELAY = 200;
    var stats = { started: 0, coalesced: 0 };
    window.bcSaveLightingStats = stats;

    function isLightingSave(settings) {
        if (!settings || !settings.url) { return false; }
        var type = (settings.type || 'GET').toString().toLowerCase();
        return type === 'post' && /(^|\/)SaveLighting(\?|$)/i.test(settings.url);
    }
    function keyFor(settings) {
        var url = settings.url.toString();
        var q = url.indexOf('?');
        return q >= 0 ? url.substring(0, q) : url;
    }
    function isReset(settings) {
        return /resetSetting=true/i.test(settings.url.toString());
    }
    function signature(data) {
        if (!(window.FormData && data instanceof FormData)) { return null; }
        var parts = [];
        data.forEach(function (value, name) {
            parts.push(name + '=' + (typeof value === 'string' ? value : '[file]'));
        });
        parts.sort();
        return parts.join('&');
    }
    function queueFor(key) {
        if (!queues[key]) {
            queues[key] = { busy: false, pending: null, pendingReset: null, timer: null, inflightSignature: null, lastAppliedSignature: null };
        }
        return queues[key];
    }
    function schedule(queue, delay) {
        if (queue.busy) { return; }
        if (queue.timer) { clearTimeout(queue.timer); }
        queue.timer = setTimeout(function () {
            queue.timer = null;
            pump(queue);
        }, delay);
    }
    function pump(queue) {
        if (queue.busy) { return; }
        var settings = queue.pendingReset;
        if (settings) { queue.pendingReset = null; }
        if (!settings) {
            settings = queue.pending;
            queue.pending = null;
        }
        if (!settings) { return; }
        var sig = signature(settings.data);
        var reset = isReset(settings);
        if (!reset && sig !== null && (sig === queue.inflightSignature || sig === queue.lastAppliedSignature)) {
            stats.coalesced++;
            return;
        }
        queue.inflightSignature = sig;
        queue.busy = true;
        stats.started++;
        var userComplete = settings.complete;
        settings.complete = function (xhr, status) {
            try {
                if (typeof userComplete === 'function') { userComplete.apply(this, arguments); }
            } finally {
                queue.inflightSignature = null;
                if (!reset && sig !== null && status === 'success') { queue.lastAppliedSignature = sig; }
                queue.busy = false;
                if (queue.pendingReset || queue.pending) { schedule(queue, TRAILING_DELAY); }
            }
        };
        try {
            rawAjax.call($, settings);
        } catch (err) {
            queue.busy = false;
            throw err;
        }
    }
    $.ajax = function (settings) {
        if (!isLightingSave(settings)) { return rawAjax.apply($, arguments); }
        var queue = queueFor(keyFor(settings));
        var deferred = $.Deferred();
        var userSuccess = settings.success;
        var userError = settings.error;
        settings.success = function (result, status, xhr) {
            if (typeof userSuccess === 'function') { userSuccess.apply(this, arguments); }
            deferred.resolve(result, status, xhr);
        };
        settings.error = function (xhr, status, error) {
            if (typeof userError === 'function') { userError.apply(this, arguments); }
            deferred.reject(xhr, status, error);
        };
        if (isReset(settings)) {
            queue.pendingReset = settings;
        } else {
            if (queue.pending) { stats.coalesced++; }
            queue.pending = settings;
        }
        schedule(queue, queue.busy ? 0 : 0);
        return deferred.promise();
    };
})(jQuery);

//Run a callback without letting an exception skip the loader cleanup
function bcSafeCallback(callback, args) {
    if (typeof callback !== 'function') { return; }
    try {
        callback.apply(null, args || []);
    } catch (e) {
        if (window.console && console.error) {
            console.error('Base Camp UI callback error:', e);
        }
    }
}

function CallMethodGET(url, successCallBack, errorCallBack) {
    $.ajax({
        type: 'get',
        url: url,
        //data: parameters,
        dataType: 'json',
        beforeSend: function () {
            startAjaxLoader();
        },
        success: function (response) { bcSafeCallback(successCallBack, [response]); },
        error: function (response) { bcSafeCallback(errorCallBack, [response]); },
        complete: function () {
            stopAjaxLoader();
        }
    });
}

function CallMethodGETDefault(url, successCallBack, errorCallBack) {
    $.ajax({
        type: 'GET',
        url: url,
        beforeSend: function () {
            startAjaxLoader();
        },
        success: function (response) {
            bcSafeCallback(successCallBack, [response]);
        },
        error: function (response) {
            bcSafeCallback(errorCallBack, [response]);
        },
        complete: function () {
            stopAjaxLoader();
        }
    });
}

function CallMethodPost(url, parameters, successCallBack, errorCallBack) {
    $.ajax({
        type: 'post',
        url: url,
        data: parameters,
        contentType: false,
        processData: false,
        beforeSend: function () {
            startAjaxLoader();
        },
        success: function (result, status, xhr) {
            bcSafeCallback(successCallBack, [result, status, xhr]);
        },
        error: function (response) { bcSafeCallback(errorCallBack, [response]); },
        complete: function () {
            stopAjaxLoader();
        }
    });
}
function CallMethodPostAsync(url, parameters, successCallBack, errorCallBack) {
    $.ajax({
        type: 'post',
        url: url,
        data: parameters,
        contentType: false,
        processData: false,
        async: false,
        beforeSend: function () {
            startAjaxLoader();
        },
        success: function (result, status, xhr) {
            bcSafeCallback(successCallBack, [result, status, xhr]);
        },
        error: function (response) { bcSafeCallback(errorCallBack, [response]); },
        complete: function () {
            stopAjaxLoader();
        }
    });
}
function CallMethodPostAsyncWithoutSpinner(url, parameters, successCallBack, errorCallBack) {
    $.ajax({
        type: 'post',
        url: url,
        data: parameters,
        contentType: false,
        processData: false,
        async: false,
        beforeSend: function () {
            //startAjaxLoader();
        },
        success: function (result, status, xhr) {
            bcSafeCallback(successCallBack, [result, status, xhr]);
        },
        error: function (response) { bcSafeCallback(errorCallBack, [response]); },
        complete: function () {
            //stopAjaxLoader();
        }
    });
}
//Normal ajax call without spinner
function CallMethodGETWithoutSpinner(url, successCallBack, errorCallBack) {
    $.ajax({
        type: 'get',
        url: url,
        //data: parameters,
        dataType: 'json',
        beforeSend: function () {
            //startAjaxLoader();
        },
        success: function (response) { bcSafeCallback(successCallBack, [response]); },
        error: function (response) {
            //stopAjaxLoader();
            bcSafeCallback(errorCallBack, [response]);
        },
        complete: function () {
            //stopAjaxLoader();
        }
    });
}

function CallMethodGETDefaultWithoutSpinner(url, successCallBack, errorCallBack) {
    $.ajax({
        type: 'GET',
        url: url,
        beforeSend: function () {
            //startAjaxLoader();
        },
        success: function (response) {
            bcSafeCallback(successCallBack, [response]);
        },
        error: function (response) {
            //stopAjaxLoader(); errorCallBack(response);
        },
        complete: function () {
            //stopAjaxLoader();
        }
    });
}
//Async ajax call with spinner
function CallMethodGETAsync(url, successCallBack, errorCallBack) {
    $.ajax({
        type: 'get',
        url: url,
        //data: parameters,
        dataType: 'json',
        async: false,
        beforeSend: function () {
            startAjaxLoader();
        },
        success: function (response) { bcSafeCallback(successCallBack, [response]); },
        error: function (response) {
            errorCallBack(response);
        },
        complete: function () {
            stopAjaxLoader();
        }
    });
}

function CallMethodGETDefaultAsync(url, successCallBack, errorCallBack) {
    $.ajax({
        type: 'GET',
        url: url,
        beforeSend: function () {
            startAjaxLoader();
        },
        success: function (response) {
            bcSafeCallback(successCallBack, [response]);
        },
        error: function (response) {
            bcSafeCallback(errorCallBack, [response]);
        },
        complete: function () {
            stopAjaxLoader();
        }
    });
}
//Async ajax call without spinner
function CallMethodGETAsyncWithoutSpinner(url, successCallBack, errorCallBack) {
    $.ajax({
        type: 'get',
        url: url,
        //data: parameters,
        dataType: 'json',
        async: false,
        beforeSend: function () {
            //startAjaxLoader();
        },
        success: function (response) { bcSafeCallback(successCallBack, [response]); },
        error: function (response) {
            //stopAjaxLoader();
            bcSafeCallback(errorCallBack, [response]);
        },
        complete: function () {
            //stopAjaxLoader();
        }
    });
}

function CallMethodGETDefaultAsynctWithoutSpinner(url, successCallBack, errorCallBack) {
    $.ajax({
        type: 'GET',
        url: url,
        async: false,
        beforeSend: function () {
            //startAjaxLoader();
        },
        success: function (response) {
            bcSafeCallback(successCallBack, [response]);
        },
        error: function (response) {
            // stopAjaxLoader();
            bcSafeCallback(errorCallBack, [response]);
        },
        complete: function () {
            //stopAjaxLoader();
        }
    });
}