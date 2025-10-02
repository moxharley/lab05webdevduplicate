function addBtnF() {
    x = $("#op1").val();
    y = $("#op2").val();
    result = parseInt(x) + parseInt(y);
    $("#resultPara").html(`Result: ${x} + ${y} = ${result}`);
    $("#historyDiv").append(`<div class='bg-green-200'> Result: ${x} + ${y} = ${result} <button class="hideBtns">Hide Me!</button> </div>`)
}
function subBtnF() {
    x = $("#op1").val();
    y = $("#op2").val();
    result = parseInt(x) - parseInt(y);
    $("#resultPara").html(`Result: ${x} - ${y} = ${result}`);
    $("#historyDiv").append(`<div class='bg-yellow-200'> Result: ${x} + ${y} = ${result} <button class="hideBtns">Hide Me!</button> </div>`)
}
function mulBtnF() {
    x = $("#op1").val();
    y = $("#op2").val();
    result = parseInt(x) * parseInt(y);
    $("#resultPara").html(`Result: ${x} * ${y} = ${result}`);
    $("#historyDiv").append(`<div class='bg-blue-200'> Result: ${x} + ${y} = ${result} <button class="hideBtns">Hide Me!</button> </div>`)
}
function divBtnF() {
    x = $("#op1").val();
    y = $("#op2").val();
    result = parseInt(x) / parseInt(y);
    $("#resultPara").html(`Result: ${x} / ${y} = ${result}`);
    $("#historyDiv").append(`<div class='bg-red-200'> Result: ${x} + ${y} = ${result} <button class="hideBtns">Hide Me!</button> </div>`)
}
function delBtnF() {
    $(this).parent().hide();
}
function setup() {
    console.log("Setup Complete");
    $("#addBtn").click(addBtnF);
    $("#subBtn").click(subBtnF);
    $("#mulBtn").click(mulBtnF);
    $("#divBtn").click(divBtnF);
    $("body").on("click", ".hideBtns", delBtnF);
}
 
$(document).ready(setup);