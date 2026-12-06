/**
 * Serverless AI Job Aggregation & ATS Resume Tailoring Script
 * Author: Ashokkumar Nellore (https://github.com)
 */

function tailorResume(jobDescription) {
  if (!jobDescription) return "Paste Job Description in Column C";
  
  // Replace with your Google AI Studio Gemini API Key
  var apiKey = "YOUR_GEMINI_API_KEY";
  
  var myBaseResume = "AWS Certified Solutions Architect & Cloud DevOps Engineer with 3.5+ years experience in AWS, Terraform, Docker, Kubernetes, CI/CD, GitHub Actions, Linux, and Salesforce Administration.";
  
  var domain = "googleapis" + ".com";
  var url = "https://generativelanguage." + domain + "/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + apiKey;
  
  var prompt = "Create a 100% ATS-friendly output for this Job Description:\n1) Top 5 matching ATS Keywords.\n2) 4 high-impact resume bullet points tailored to the JD.\n3) A short 3-sentence cover letter pitch.\n\nJob Description:\n" + jobDescription + "\n\nMy Skills:\n" + myBaseResume;
  
  var payload = {
    "contents": [{
      "parts": [{ "text": prompt }]
    }]
  };
  
  var options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };
  
  try {
    var response = UrlFetchApp.fetch(url, options);
    var json = JSON.parse(response.getContentText());
    if (json.error) return "API Error: " + json.error.message;
    return json.candidates[0].content.parts[0].text;
  } catch (e) {
    return "Error: " + e.toString();
  }
}

function fetchAllJobs() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var titleKeywords = [
    "devops", "aws", "cloud", "kubernetes", "terraform", 
    "sre", "site reliability", "platform engineer", 
    "infrastructure", "linux", "sysadmin", "salesforce"
  ];
  
  // Clear old 'New' jobs while preserving 'Applied', 'Interview', and 'Offer' rows
  var lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    for (var r = lastRow; r >= 2; r--) {
      var status = sheet.getRange(r, 6).getValue();
      if (status !== "Applied" && status !== "Interview" && status !== "Offer") {
        sheet.deleteRow(r);
      }
    }
  }
  
  var row = sheet.getLastRow() + 1;
  
  // 1. Remotive DevOps & Sysadmin Remote Jobs API
  try {
    var d1 = "remotive" + ".com";
    var res1 = UrlFetchApp.fetch("https://" + d1 + "/api/remote-jobs?category=devops-sysadmin");
    var jobs1 = JSON.parse(res1.getContentText()).jobs;
    for (var i = 0; i < jobs1.length && row <= 15; i++) {
      var t1 = jobs1[i].title.toLowerCase();
      if (titleKeywords.some(k => t1.includes(k))) {
        addJobRow(
          sheet, 
          row++, 
          jobs1[i].title + " (" + jobs1[i].company_name + ")", 
          jobs1[i].url, 
          jobs1[i].description.replace(/<[^>]*>?/gm, ' ').substring(0, 3000), 
          "Remotive"
        );
      }
    }
  } catch (e) {}

  // 2. Arbeitnow Global & Europe Remote Jobs API
  try {
    var d2 = "arbeitnow" + ".com";
    var res2 = UrlFetchApp.fetch("https://www." + d2 + "/api/job-board-api");
    var jobs2 = JSON.parse(res2.getContentText()).data;
    for (var j = 0; j < jobs2.length && row <= 25; j++) {
      var t2 = jobs2[j].title.toLowerCase();
      if (titleKeywords.some(k => t2.includes(k))) {
        addJobRow(
          sheet, 
          row++, 
          jobs2[j].title + " (" + jobs2[j].company_name + ")", 
          jobs2[j].url, 
          jobs2[j].description.replace(/<[^>]*>?/gm, ' ').substring(0, 3000), 
          "Arbeitnow"
        );
      }
    }
  } catch (e) {}

  // 3. Jobicy Global Remote DevOps API
  try {
    var d3 = "jobicy" + ".com";
    var res3 = UrlFetchApp.fetch("https://" + d3 + "/api/v2/remote-jobs?count=15&tag=devops");
    var jobs3 = JSON.parse(res3.getContentText()).jobs;
    for (var m = 0; m < jobs3.length && row <= 35; m++) {
      addJobRow(
        sheet, 
        row++, 
        jobs3[m].jobTitle + " (" + jobs3[m].companyName + ")", 
        jobs3[m].url, 
        jobs3[m].jobDescription.replace(/<[^>]*>?/gm, ' ').substring(0, 3000), 
        "Jobicy"
      );
    }
  } catch (e) {}

  // 4. Gmail Job Alerts Parser (Naukri / LinkedIn / Indeed)
  try {
    var threads = GmailApp.search('(from:naukri OR from:linkedin OR from:indeed) (AWS OR DevOps OR Cloud OR SRE) newer_than:3d', 0, 10);
    for (var t = 0; t < threads.length && row <= 45; t++) {
      var msg = threads[t].getMessages()[0];
      var subject = msg.getSubject();
      var body = msg.getPlainBody();
      var linkMatch = body.match(/https?:\/\/[^\s"'<>]+/);
      var jobLink = linkMatch ? linkMatch[0] : "https://linkedin.com";
      var source = subject.toLowerCase().includes("naukri") ? "Naukri Alert" : (subject.toLowerCase().includes("indeed") ? "Indeed Alert" : "LinkedIn Alert");
      addJobRow(
        sheet, 
        row++, 
        subject.substring(0, 80), 
        jobLink, 
        body.substring(0, 3000), 
        source
      );
    }
  } catch (e) {}
}

function addJobRow(sheet, row, title, link, jd, source) {
  sheet.getRange(row, 1).setValue(title);
  sheet.getRange(row, 2).setValue(link);
  sheet.getRange(row, 3).setValue(jd);
  sheet.getRange(row, 4).setFormula("=tailorResume(C" + row + ")");
  sheet.getRange(row, 5).setValue(source);
  sheet.getRange(row, 6).setValue("New");
}
