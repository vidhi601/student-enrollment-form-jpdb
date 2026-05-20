var connToken = "90935203|-31949243592472846|90958761";

var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";
var baseUrl = "http://api.login2explore.com:5577";

function resetForm() {

    $("#rollNo").val("");
    $("#fullName").val("");
    $("#studentClass").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");

}

resetForm();



function saveData() {

    var jsonStr = {
        rollNo: $("#rollNo").val(),
        fullName: $("#fullName").val(),
        studentClass: $("#studentClass").val(),
        birthDate: $("#birthDate").val(),
        address: $("#address").val(),
        enrollmentDate: $("#enrollmentDate").val()
    };

    var putReqStr = createPUTRequest(
        connToken,
        JSON.stringify(jsonStr),var connToken = "90935203|-31949243592472846|90958761";

var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";
var baseUrl = "http://api.login2explore.com:5577";

/* ---------------- RESET ---------------- */

function resetForm() {

    $("#rollNo").val("");
    $("#fullName").val("");
    $("#studentClass").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");

}

resetForm();



function saveData() {

    var jsonStr = {
        rollNo: $("#rollNo").val(),
        fullName: $("#fullName").val(),
        studentClass: $("#studentClass").val(),
        birthDate: $("#birthDate").val(),
        address: $("#address").val(),
        enrollmentDate: $("#enrollmentDate").val()
    };

    var putReqStr = createPUTRequest(
        connToken,
        JSON.stringify(jsonStr),
        dbName,
        relName
    );

    jQuery.ajaxSetup({ async: false });

    var resultObj = executeCommandAtGivenBaseUrl(
        putReqStr,
        baseUrl,
        "/api/iml"
    );

    jQuery.ajaxSetup({ async: true });

    alert(JSON.stringify(resultObj));

    resetForm();
}

function getStudent() {

    var rollNoJson = {
        rollNo: $("#rollNo").val()
    };

    var getReqStr = createGET_BY_KEYRequest(
        connToken,
        dbName,
        relName,
        JSON.stringify(rollNoJson)
    );

    jQuery.ajaxSetup({ async: false });

    var resultObj = executeCommandAtGivenBaseUrl(
        getReqStr,
        baseUrl,
        "/api/irl"
    );

    jQuery.ajaxSetup({ async: true });

    if (resultObj.status === 200) {

        var data = JSON.parse(resultObj.data).record;

        $("#fullName").val(data.fullName);
        $("#studentClass").val(data.studentClass);
        $("#birthDate").val(data.birthDate);
        $("#address").val(data.address);
        $("#enrollmentDate").val(data.enrollmentDate);
    }
}



function updateData() {

    var jsonStr = {
        rollNo: $("#rollNo").val(),
        fullName: $("#fullName").val(),
        studentClass: $("#studentClass").val(),
        birthDate: $("#birthDate").val(),
        address: $("#address").val(),
        enrollmentDate: $("#enrollmentDate").val()
    };

    var updateReqStr = createUPDATERecordRequest(
        connToken,
        JSON.stringify(jsonStr),
        dbName,
        relName,
        "SCHOOL-DB-RELATION",
        "rollNo"
    );

    jQuery.ajaxSetup({ async: false });

    var resultObj = executeCommandAtGivenBaseUrl(
        updateReqStr,
        baseUrl,
        "/api/iml"
    );

    jQuery.ajaxSetup({ async: true });

    alert(JSON.stringify(resultObj));

    resetForm();
}
        dbName,
        relName
    );

    jQuery.ajaxSetup({ async: false });

    var resultObj = executeCommandAtGivenBaseUrl(
        putReqStr,
        baseUrl,
        "/api/iml"
    );

    jQuery.ajaxSetup({ async: true });

    alert(JSON.stringify(resultObj));

    resetForm();
}