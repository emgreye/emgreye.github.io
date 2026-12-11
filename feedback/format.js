"use strict";

function initiate() {
    try{
        document.getElementById('format').onclick = function() {formatText("N")};
        document.getElementById('copy').onclick = copyFeedback;
        document.getElementById('snq').onclick = function() {formatText("S")};
        document.getElementById('roa').onclick = function() {formatText("R")};
        document.getElementById('options').onclick = toggleOptions;
        document.getElementById('display').onclick = toggleDisplay;
        document.getElementById('saveopt').onclick = newTab;
        document.getElementById('kal').onclick = toggleDocs;
        document.getElementById('icons').onclick = toggleIcons;
    }
    catch (error){
        console.log("Help page loading...")
    }
    document.getElementById('light').onclick = lightMode;
    const params = new Proxy(new URLSearchParams(window.location.search), {
        get: (searchParams, prop) => searchParams.get(prop),
    });
    if (params.mode == "light"){
        lightMode();
    } else if (params.mode == "dark"){
        lightMode();
        lightMode();
    }
    if (params.assessor !== null){
        asr = params.assessor.replace("_"," ");
        document.getElementById("assr").placeholder = asr;
    }
    if (params.hidden == "false"){
        toggleOptions();
    }
    if (params.date == "true") {
        document.getElementById("date").checked = true;
    }
    if (params.qs == "true") {
        document.getElementById("upperq").checked = true;
    }
    if (params.canvas == "true") {
        document.getElementById("lms").checked = true;
    }
    if (params.accent == "bold") {
        document.getElementById("accent").value = "bold";
    }
    else if (params.accent == "hl") {
        document.getElementById("accent").value = "hl";
    }
    if (params.linetype == "question") {
        document.getElementById("linetype").value = "question";
    }
    else if (params.linetype == "thing") {
        document.getElementById("linetype").value = "thing";
    }
    if (params.pa == "true") {
        document.getElementById("pa").checked = true;
    }
    if (params.doc == "true") {
        document.getElementById("kal").checked = true;
        toggleDocs();
    }
    if (params.icons == "true") {
        document.getElementById("icons").checked = false;
        toggleIcons();
    }
}
let asr = ""
window.onload = initiate;
let mode = "default";

function toggleOptions(){
    let els = document.getElementsByClassName("checker");
        for (let i = 0; i < els.length; i++){
            els[i].classList.toggle("vis");
        }
    document.getElementById("options").classList.toggle("activated");
    if (document.getElementById("display").classList.contains("activated")){
        document.getElementById("saveholder").classList.toggle("vis");
        document.getElementById("saveholder").classList.toggle("ups");
    }
}

function toggleDisplay(){
    let els = document.getElementsByClassName("plaid");
        for (let i = 0; i < els.length; i++){
            els[i].classList.toggle("vis");
        }
    document.getElementById("display").classList.toggle("activated");
    if (!document.getElementById("options").classList.contains("activated")){
        document.getElementById("saveholder").classList.toggle("vis");
        document.getElementById("saveholder").classList.toggle("ups");
    }
}

function lightMode(){
    if (mode == "default"){
        mode = "light";
        document.body.classList.toggle("light");
        try{
            document.getElementById("helplink").href = "/fb-help.html?mode=light";
        }
        catch (error){
            mode = "light";
        }
    }
    else if (mode == "light"){
        mode = "dark";
        document.body.classList.toggle("light");
        document.body.classList.toggle("dark");
        try{
            document.getElementById("helplink").href = "/fb-help.html?mode=dark";
        }
        catch (error){
            mode = "dark";
        }
    } else {
        mode = "default"
        document.body.classList.toggle("dark");
        try{
            document.getElementById("helplink").href = "/fb-help.html";
        }
        catch (error){
            mode = "default";
        }
    }
}

function formatText(preset) {
    let strings = document.getElementById("textarea").value.split("\n");
    let node;
    let node2;
    let assnode;
    let strong;
    let satis;
    let holder;
    let point;
    let bolden;
    let ital;
    let things = false;
    let single = false;
    let upperq = false;
    let resubmit = 0;
    let assessor = asr;
    if (assessor == ""){
        assessor = "Jake McAuliffe"
    }
    if (document.getElementById("assr").value != ""){
        assessor = document.getElementById("assr").value;
    }
    if (strings.length === 0 || strings[0] == ""){
        alert("Incorrect format!");
    } else {
        try{
            document.getElementById("resulta").id = "result"
        }
        catch{
            // this does nothing
        }
        let list = document.getElementById("result");
        while (list.hasChildNodes()) {
            list.removeChild(list.firstChild);
        }
        let jim = document.getElementById("info");
        while (jim.hasChildNodes()) {
            jim.removeChild(jim.firstChild);
        }
        // if (document.getElementById("assessor").checked){
        //     assessor = strings.pop();
        // }
        if (document.getElementById("upperq").checked){
            upperq = true;
        }
        if (document.getElementById("date").checked){
            const today  = new Date();
            assessor += ", " + today.toLocaleDateString("en-GB", {weekday: "long", year: "numeric", month: "long", day: "numeric"}).replace(",","")
        }
        for (let lyne = 0; lyne < strings.length; lyne++){
            strings[lyne] = strings[lyne].trim();
        }
        let name = strings[0].split(" ")[0].replace("_"," ");
        if (preset == "S"){
            node = document.createElement("p");
            node.appendChild(document.createTextNode(`Thank you for submitting your work, ${name}. It has been received and assessed as completed.`));
            holder = document.createElement("p");
            holder.appendChild(document.createTextNode(`Please remember, we are here to support you throughout your learning journey. If you require any assistance or have questions, don't hesitate to reach out. You are also welcome to book the `));
            satis = document.createElement("strong");
            satis.appendChild(document.createTextNode("Student Assistance Room"));
            holder.appendChild(satis);
            holder.appendChild(document.createTextNode(` for additional help or guidance at any time.`));
            node2 = document.createElement("p");
            node2.appendChild(document.createTextNode(`Keep up the great work, and we look forward to supporting you further in your studies.`));
            assnode = document.createElement("p");
            assnode.appendChild(document.createTextNode(assessor));
            document.getElementById("result").appendChild(node);
            document.getElementById("result").appendChild(holder);
            document.getElementById("result").appendChild(node2);
            document.getElementById("result").appendChild(assnode);
            
        }
        else if (preset == "R"){
            let unit;
            if (strings[0].split(" ").length < 2){
                unit = "N/A";
            }
            else {
                unit = strings[0].split(" ")[1].toLowerCase();
                switch (unit){
                    case "pc":
                        unit = "PREPHC405"
                        break;
                    case "as":
                        unit = "PREASU403"
                        break;
                    case "micro":
                        unit = "PREMHS402"
                        break;
                    case "ap":
                        unit = "PREAPU401"
                        break;
                    case "maths":
                        unit = "PREMHA404"
                        break;
                    case "td":
                    case "bsb":
                        unit = "BSBTEC301"
                        break;
                    case "med":
                    case "mt":
                        unit = "BSBMED301"
                        break;    
                    default:
                        unit = "N/A"
                }
            }
            node = document.createElement("p");
            if (unit == "N/A"){
                node.appendChild(document.createTextNode(`Hi, ${name}. Please resubmit this once all assessments in this unit have been completed and marked satisfactory.`));
            }
            else{
                node.appendChild(document.createTextNode(`Hi, ${name}. Please resubmit this once all ${unit} assessments have been completed and marked satisfactory.`));
            }
            assnode = document.createElement("p");
            assnode.appendChild(document.createTextNode(assessor));
            document.getElementById("result").appendChild(node);
            document.getElementById("result").appendChild(assnode);
        }
        else {
            document.getElementById("info").append(document.createTextNode(strings[0]));
            for (let line = 1; line < strings.length; line++){
                if (strings[line] == ""){
                    strings.splice(line, 1);
                    line--;
                }
            }
            let firstline = strings[0].split(/[\s,.]+/)
            if (!isNaN(firstline[firstline.length-1])){
                resubmit = Number(firstline[firstline.length-1]);
            }
            // if (/\d$/.test(strings[0])){
            //     if (/\d(?=.$)/.test(strings[0])){
            //         resubmit = Number(strings[0].slice(-2));
            //     }
            //     else{
            //         resubmit = Number(strings[0][strings[0].length-1]);
            //     }
            // }
            console.log(`Resubmit count: ${resubmit}`)
            switch (document.getElementById("linetype").value){
                case "thing":
                    things = true;
                    break;
                case "question":
                    things = false;
                    break;
                default:
                    if (strings.length > 1 && strings[1][0] != "Q"){
                        things = true;
                    }
            }
            let qs = 0;
            if (upperq && strings.length > 1 && strings[1][0] == "Q"){
                for (let i = 1; i < strings.length; i++){
                    qs += strings[i].split("Q").length - 1
                }
            } else {
                for (let i = 1; i < strings.length; i++){ 
                    qs++;
                }
            }
            switch (qs) {
                case 0:
                    satis = document.createElement("strong");
                    node = document.createElement("p");
                    if (resubmit > 1){
                        if (document.getElementById("kal").checked){
                            node.appendChild(document.createTextNode(`The result of this attempt is `));
                        }
                        else{
                            node.appendChild(document.createTextNode(`The combined result of your ${resubmit} attempts is `));
                        }
                        satis.appendChild(document.createTextNode("satisfactory."));
                        node.appendChild(satis);
                        if (!document.getElementById("pa").checked){
                            node.appendChild(document.createElement("br"));
                            node.appendChild(document.createTextNode(`Good job, ${name}.`));
                        }
                    }
                    else{
                        satis.appendChild(document.createTextNode("Satisfactory."));
                        node.appendChild(satis);
                        node.appendChild(document.createElement("br"));
                        node.appendChild(document.createTextNode(`Well done, ${name}.`));
                    }
                    if (document.getElementById("ai").checked){
                        node.appendChild(document.createElement("br"));
                        node.appendChild(document.createTextNode("However, some of your responses resemble AI. From now on, please only use AI for proofreading answers you wrote yourself."));
                    }
                    if (!document.getElementById("kal").checked || preset == "K"){
                        assnode = document.createElement("p");
                        assnode.appendChild(document.createTextNode(assessor));
                    }
                    document.getElementById("result").appendChild(node);
                    document.getElementById("result").appendChild(assnode);
                    break;

                case 1:
                    single = true;
                default:
                    let phrasing1 = ", but"
                    let phrasing2 = "still needs";
                    let plural = "";
                    if (!single){
                        plural = "s";
                        phrasing2 = "still need";
                    }
                    node = document.createElement("p");
                    strong = document.createElement("strong");
                    switch (resubmit) {
                        case 0:
                        case 1:
                            strong.appendChild(document.createTextNode("Resubmit needed."));
                            if (single){
                                phrasing1 = ". Only"
                                phrasing2 = "needs"
                            }
                            else{
                                phrasing2 = "need";
                            }
                            break;
                        // case 2:
                        //     strong.appendChild(document.createTextNode("2nd resubmit needed."));
                        //     break;
                        // case 3:
                        //     strong.appendChild(document.createTextNode("3rd resubmit needed."));
                        //     break;
                        default:
                            if (Math.floor(resubmit/10) != 1){
                                if (resubmit%10 == 1){
                                    strong.appendChild(document.createTextNode(`${resubmit}st resubmit needed.`));
                                } else if (resubmit%10 == 2){
                                    strong.appendChild(document.createTextNode(`${resubmit}nd resubmit needed.`));
                                } else if (resubmit%10 == 3){
                                    strong.appendChild(document.createTextNode(`${resubmit}rd resubmit needed.`));
                                } else {
                                    strong.appendChild(document.createTextNode(`${resubmit}th resubmit needed.`));
                                }
                            } else {
                                strong.appendChild(document.createTextNode(`${resubmit}th resubmit needed.`));
                            }
                    }
                    node.appendChild(strong);
                    node.appendChild(document.createElement("br"));

                    holder = document.createElement("ul");
                    holder.style.listStyleType = "none";
                    holder.setAttribute('id',"middle");

                    for (let i = 1; i < strings.length; i++){
                        point = document.createElement("li");
                        bolden = strings[i].split("''")
                        for (let j = 0; j < bolden.length; j++){
                            if (j % 2 == 0){
                                point.appendChild(document.createTextNode(bolden[j]));
                            } else {
                                let bolded;
                                switch (document.getElementById("accent").value){
                                    case "hl":
                                        bolded = document.createElement("mark");
                                        break;
                                    case "italic":
                                        bolded = document.createElement("em");
                                        break;
                                    default:
                                        bolded = document.createElement("strong");
                                }
                                
                                bolded.appendChild(document.createTextNode(bolden[j]));
                                point.appendChild(bolded);
                            }
                        }
                        holder.appendChild(point);
                    }
                    let string = "question"
                    if (things){
                        string = "thing"
                    }
                    if (document.getElementById("pa").checked){
                        node.appendChild(document.createTextNode(`Hi, ${name}. ${qs} ${string}${plural} ${phrasing2} to be changed:`));
                    } else {
                        node.appendChild(document.createTextNode(`Good job, ${name}${phrasing1} ${qs} ${string}${plural} ${phrasing2} to be changed:`));
                    }
                    document.getElementById("result").appendChild(node);
                    document.getElementById("result").appendChild(holder);

                    node2 = document.createElement("p");
                    if (document.getElementById("kal").checked){
                        let bottomtext = ""
                        if (single){
                            bottomtext = `For more detail, check the feedback section under the question in the attached document.`;
                        }
                        else{
                            bottomtext = `For more detail, check the feedback section under each question in the attached document.`;
                        }
                        if (preset != "K"){
                            bottomtext = bottomtext.slice(0,-26) + ".";
                        }
                        node2.appendChild(document.createTextNode(bottomtext));
                        node2.appendChild(document.createElement("br"));
                    } else {
                        if (!things && !document.getElementById("lms").checked){
                            if (single){
                                node2.appendChild(document.createTextNode("Please only change your answer to this question and leave all others blank."));
                            }
                            else{
                                node2.appendChild(document.createTextNode("Please only change your answers to these questions and leave all others blank."));
                            }
                            node2.appendChild(document.createElement("br"));
                        }
                    } 
                    if (document.getElementById("ai").checked){
                        node2.appendChild(document.createTextNode("Some of your responses resemble AI. From now on, please only use AI for proofreading answers you wrote yourself."));
                        node2.appendChild(document.createElement("br"));
                    }
                    if (node2.hasChildNodes()){
                        document.getElementById("result").appendChild(node2);  
                    }
                    if (preset == "K" || !document.getElementById("kal").checked){
                            assnode = document.createElement("p");
                            assnode.appendChild(document.createTextNode(assessor));
                            document.getElementById("result").appendChild(assnode);
                        }
            }
        }
        copyText("result");
    }
}

function copyFeedback(){ 
    if (document.getElementById("kal").checked){
        formatText("K");
    }
    else{
        if (document.getElementById("middle") !== null){
            copyText("middle");
        }
        else{
            alert("There is no text to copy.")
        }
    }
}

function toggleDocs(){
    if (document.getElementById("kal").checked){
        if (!document.getElementById("icons").checked){
            document.getElementById("copy").innerHTML = "📎";
        }
        else{
            document.getElementById("copy").innerHTML = "📎 LMS Format";
        }
        document.getElementById("snq").style.display = 'none';
        document.getElementById("roa").style.display = 'none';
    }
    else {
        if (!document.getElementById("icons").checked){
            document.getElementById("copy").innerHTML = "➕";
        }
        else{
            document.getElementById("copy").innerHTML = "➕ Copy Qs";
        }
        document.getElementById("snq").style.display = 'inline-block';
        document.getElementById("roa").style.display = 'inline-block';
    }
}

function toggleIcons(){
    if (document.getElementById("icons").checked){
        document.getElementById("format").innerHTML = "✍️ Format";
        if (document.getElementById("kal").checked){
            document.getElementById("copy").innerHTML = "📎 LMS Format";
        }
        else{
            document.getElementById("copy").innerHTML = "➕ Copy Qs";
        }
        document.getElementById("snq").innerHTML = "🔰 SNQ";
        document.getElementById("roa").innerHTML = "🈸 ROA";
        document.getElementById("light").innerHTML = "🔄 Theme";
    }
    else {
        document.getElementById("format").innerHTML = "✍️";
        if (document.getElementById("kal").checked){
            document.getElementById("copy").innerHTML = "📎";
        }
        else {
            document.getElementById("copy").innerHTML = "➕";
        }
        document.getElementById("snq").innerHTML = "🔰";
        document.getElementById("roa").innerHTML = "🈸";
        document.getElementById("light").innerHTML = "🔄";
    }
    document.getElementById("format").classList.toggle("left");
    document.getElementById("copy").classList.toggle("left");
    document.getElementById("snq").classList.toggle("left");
    document.getElementById("roa").classList.toggle("left");
    document.getElementById("light").classList.toggle("left");

}

function newTab(){
    let url = "https://emgreye.github.io/feedback?";
    if (document.getElementById("date").checked){
        url += "date=true&";
    }
    if (document.getElementById("kal").checked){
        url += "doc=true&";
    }
    if (document.getElementById("upperq").checked){
        url += "qs=true&";
    }
    if (document.getElementById("accent").value != "italic"){
        url += `accent=${document.getElementById("accent").value}&`;
    }
    if (document.getElementById("linetype").value != "auto"){
        url += `linetype=${document.getElementById("linetype").value}&`;
    }
    if (document.getElementById("lms").checked){
        url += "canvas=true&";
    }
    if (document.getElementById("pa").checked){
        url += "pa=true&";
    }
    if (!document.getElementById("icons").checked){
        url += "icons=true&";
    }
    if (document.getElementById("assr").value != ""){
        url += `assessor=${document.getElementById("assr").value.replace(" ","_")}&`;
    }
    if (mode != "default"){
        url += `mode=${mode}&`;
    }
    url = url.slice(0, -1);
    alert('The new tab will have your options saved in the URL.');
    window.open(url,"_blank");
    
}

function fade(id) {
    let element = document.getElementById(id);
    element.style.display = "block";
    let op = 1;  // initial opacity
    element.style.opacity = op;
    let delay = 10
    let timer = setInterval(function () {
        if (delay == 0){
            if (op <= 0.1){
                clearInterval(timer);
                element.style.display = 'none';
            }
            element.style.opacity = op;
            element.style.filter = 'alpha(opacity=' + op * 100 + ")";
            op -= op * 0.5;
        }
        else{
            delay--;
        }
    }, 50);
}

async function copyText(id) {
    try {
    const div = document.getElementById(id);

    // Get the HTML content of the div
    const htmlContent = div.outerHTML;

    // Create a ClipboardItem with HTML type
    await navigator.clipboard.write([
      new ClipboardItem({
        'text/html': new Blob([htmlContent], { type: 'text/html' }),
        'text/plain': new Blob([div.innerText], { type: 'text/plain' }) // fallback
      })
    ]);

    fade("clipboard");

  } catch (err) {
    console.error('Failed to copy: ', err);
  }
}