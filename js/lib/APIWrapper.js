// Updated by Sean K. Friese for LMSDiag 2004

const _Debug = true;
const _NoError = 0;

let apiHandle = null;
let findAPITries = 0;

function doLMSInitialize() {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("doLMSInitialize");
    return "false";
  }

  const result = api.Initialize("");
  if (result.toString() !== "true") {
    const err = ErrorHandler();
    diag.log("Initialize was not successful: " + err, "text-danger");
  } else {
    diag.log("Initialize executed successfully");
  }
  return result.toString();
}

function doLMSTerminate() {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("doLMSTerminate");
    return "false";
  }

  const result = api.Terminate("");
  if (result.toString() !== "true") {
    const err = ErrorHandler();
    diag.log("Terminate was not successful: " + err, "text-danger");
  } else {
    diag.log("Terminate executed successfully");
  }
  return result.toString();
}

// Backward-compatible alias used by legacy code paths.
function doLMSFinish() {
  return doLMSTerminate();
}

function doLMSGetValueResult(name, options = {}) {
  const { logSuccess = true, logErrors = true } = options;
  const api = getAPIHandle();
  if (api == null) {
    noAPI("doLMSGetValue");
    return { value: "", errCode: "101", errDescription: "General Exception" };
  }

  const value = api.GetValue(name);
  const errCode = api.GetLastError().toString();
  if (errCode !== _NoError.toString()) {
    const errDescription = api.GetErrorString(errCode);
    if (logErrors) {
      diag.log("GetValue(" + name + ") failed. " + errDescription, "text-danger");
    }
    return { value: "", errCode, errDescription };
  }

  if (logSuccess) {
    diag.log("GetValue: " + name + " executed successfully (Received &quot;" + value + "&quot;)");
  }
  return { value: value.toString(), errCode: _NoError.toString(), errDescription: "" };
}

function doLMSGetValue(name) {
  const result = doLMSGetValueResult(name);
  return result.value;
}

function doLMSSetValue(name, value) {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("doLMSSetValue");
    return "false";
  }

  const result = api.SetValue(name, value);
  if (result.toString() !== "true") {
    const err = ErrorHandler();
    diag.log("SetValue: " + name + " was not successful: " + err, "text-danger");
  } else {
    diag.log("SetValue: " + name + " executed successfully (Sent &quot;" + value + "&quot;)");
  }

  return result.toString();
}

function doLMSCommit() {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("doLMSCommit");
    return "false";
  }

  const result = api.Commit("");
  if (result.toString() !== "true") {
    const err = ErrorHandler();
    diag.log("Commit was not successful: " + err, "text-danger");
  } else {
    diag.log("Commit executed successfully");
  }
  return result.toString();
}

function doLMSGetLastError() {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("doLMSGetLastError");
    return "101";
  }
  return api.GetLastError().toString();
}

function doLMSGetErrorString(errorCode) {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("doLMSGetErrorString");
    return "";
  }
  return api.GetErrorString(errorCode).toString();
}

function doLMSGetDiagnostic(errorCode) {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("doLMSGetDiagnostic");
    return "";
  }
  return api.GetDiagnostic(errorCode).toString();
}

function LMSIsInitialized() {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("LMSIsInitialized");
    return false;
  }

  api.GetValue("cmi.learner_name");
  return api.GetLastError().toString() === _NoError.toString();
}

function ErrorHandler() {
  const api = getAPIHandle();
  if (api == null) {
    noAPI("ErrorHandler");
    return "101";
  }

  const errCode = api.GetLastError().toString();
  if (errCode !== _NoError.toString()) {
    let errDescription = api.GetErrorString(errCode);
    if (_Debug === true) {
      errDescription += "\n";
      errDescription += api.GetDiagnostic("");
    }
    diag.log(errDescription, "text-danger");
  }
  return errCode;
}

function getAPIHandle() {
  if (apiHandle == null) {
    apiHandle = getAPI();
  }
  return apiHandle;
}

function findAPI(win) {
  while ((win.API_1484_11 == null) && (win.parent != null) && (win.parent != win)) {
    findAPITries++;
    if (findAPITries > 20) {
      diag.log("Error finding API -- too deeply nested.", "text-danger");
      return null;
    }
    win = win.parent;
  }
  return win.API_1484_11;
}

function getAPI() {
  let theAPI = findAPI(globalThis);
  if ((theAPI == null) && (globalThis.opener != null) && (globalThis.opener !== undefined)) {
    theAPI = findAPI(globalThis.opener);
  }
  if (theAPI == null) {
    diag.log("Unable to find an API adapter (API_1484_11)", "text-danger");
  }
  return theAPI;
}

function noAPI(func) {
  diag.log("Unable to locate the LMS API implementation. " + func, "text-danger");
}
