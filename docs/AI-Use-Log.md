# AI use log

SENG303 · Team 2 · Automation Exercise · Source for Section 10.1 of the final report

AI use in Phase 1 and Phase 2 is recorded in the AI log of [Test Plan v1.2](Test_Plan_v1.2.pdf). This file covers the final phase, from 21 December 2026.

- [Ahmet Alp Keleş](#ahmet-alp-keleş)
- [Bekir Kaan Çalışkan](#bekir-kaan-çalışkan)
- [Yağız Yalçınöz](#yağız-yalçınöz)
- [Sıla Yıldız](#sıla-yıldız)
- [İrem Ozan](#i̇rem-ozan)
- [Rasül Hakan Fidan](#rasül-hakan-fidan)

## Ahmet Alp Keleş

```text
AI USE LOG – Ahmet Alp Keleş

Tool: Claude (Anthropic)
Used for: drafting Playwright code, checking pull requests, run results and the sheet, tracking project progress
Checked by / how: Ahmet ran the suite on the real site, reviewed and committed the code, and made the final decisions
Prompt: multi-turn chat; examples A1–A3 below

PROMPT EXAMPLES (December 25–28, 2026; original Turkish as typed, English translation in brackets)

A1, Playwright code: "r1 için 8 ödeme case'i daha ekleyelim: chk-004, 008, 009, 014, 016, 018, 031, 032. f3-checkout.spec.ts'e yaz.
girdileri ve beklenen sonuçları donmuş suite'ten al, değiştirme. yeni helper yazma, var olan geçersiz ödeme testini kullan.
her case'e kendi defektini bağla. defekt açıkken bunlar kalmalı, geçsin diye bir şey değiştirme.
sadece team2 verisi kullan, şifreyi koda yazma.
bitince typecheck yap, testleri listele, emin olamadığın bir şey varsa söyle. commit atma, sitede ben koşup kendim atıcam."

Result: Claude drafted eight payment cases. Ahmet ran them on the real site and committed them, and Yağız reviewed them in PR #52.

A2, project progress: "bugün 26 aralık, teslim 31'inde. projenin durumunu plana göre çıkar.
repoya, açık pr'lara, issue'lara ve sheet'e şimdi bak, eski bilgiyle yazma.
her bileşen için (playwright, api, manuel, ai, rapor, video): ne bitti, ne kaldı, kimde, son tarihi ne.
geciken ya da birkaç gündür hareket olmayan işi ayrıca göster, en riskli olanı en başa yaz.
sadece kayıtlarda gördüğünü "bitti" say, göremediğini "doğrulanmadı" yaz.
en sonda benim bugün yapacağım en fazla 3 işi sırala."

Result: the repository, the open pull requests and the sheet were compared with the work plan. 25 of 41 tasks were finished, and the AI section was identified as the main risk because no new AI work had been recorded since December 24. Ahmet set the next priorities from this.

A3, file review: "açık pr'ları son yüklenen dosyalarla incele.
her biri için: ne değişmiş, istediğim düzeltmeler yapılmış mı, yanlışlıkla bozulan bir şey var mı?
excel ve pdf'lerin içini aç, bir önceki sürümle ve dondurulmuş v1.0 ile karşılaştır. merge etme, ben edicem."

Result: Claude compared the new Manual Suite v1.1 file with the previous upload cell by cell. The file name said v1.1, but the content was v1.0 again: all 22 corrected preconditions and one title had been lost. Ahmet asked "56 da sıkıntı olduğuna emin misin" [Are you sure there is a problem in PR 56?], and a second check with a different method gave the same result. The file was corrected before merge.

ACCEPTED
- Add eight payment cases: R1 is the highest product risk and the existing test could be reused.
- Reject a run with the expected 8/14 count: one test had failed because of site overload.
- Set two Postman checks back to 404: they had been changed to pass although the defects are open.

REJECTED OR CHANGED
- Automate seven more cases: rejected, the scope would have grown too much; we stayed at 22.
- Rename evidence files and edit an issue comment in PR #54: dropped after Ahmet questioned it; only the folder and one log note were needed.
- Replace the Playwright delivery report with a fully clean run: changed after five combined runs, because the shared site failed in at least one browser each time. We kept the run with one affected result and stated the limitation in the report.

MISSED OR WRONG
- Missed: Claude listed the issues that needed a review comment but left out #6. Ahmet noticed that it had no comment, and Bekir reviewed it the same day.
- Wrong: Claude first told the team to look for "payment_done" in each failure to confirm a defect. This word also appears in the printed test code, so one failure caused by site overload (TC-CHK-016) was not noticed at first. Since then we check the exact result URL (/payment_done/500) and the screenshot.
```

## Bekir Kaan Çalışkan

```text
AI USE LOG – Bekir Kaan Çalışkan

Tools: Gemini (Google), ChatGPT (OpenAI), Claude (Anthropic)
Correction: the AI log of Test Plan v1.2 names only ChatGPT for Bekir. Gemini generated the ten ideas of the AI Idea Check
on 17 December 2026.
Used for: Gemini for the AI Idea Check; ChatGPT for generating the AI-1 cases, the first AI-2 comparison and the first AI-3 runs (step guidance);
Claude for the clean-run comparison, step guidance in AI-3, drafting AI-2 to AI-5, and checking uploads and PR #53
Checked by / how: Bekir ran every AI-3 case himself in Chrome and Postman and captured the screenshots.
Ahmet reviewed AI-1 and AI-2 in PR #47 and AI-3 in PR #51.
Prompt: multi-turn chats; examples B0-B4 below

PROMPT EXAMPLES (December 17-25, 2026; Turkish prompts as typed or spoken, English translation in brackets)

B0, AI Idea Check (Gemini, Phase 2; original in English, copied from the Gemini chat history):
"I am conducting manual software testing for a university project using Automation Exercise.
Generate exactly 10 distinct manual test ideas for the Checkout and Payment feature.
Include a balanced selection of positive, negative, boundary-value and edge-case scenarios.
Focus on:

* Address and order review
* Checkout comments
* Payment form validation
* Order confirmation

For each idea, provide:

1. Test scenario title
2. Preconditions
3. Test data
4. Execution steps
5. Expected result
6. Testing technique

Do not generate test cases related to registration, login, product search, shopping cart functionality, invoice downloads or real payment processing.
Avoid duplicating obvious scenarios. If a scenario depends on functionality that may not exist on the website, explicitly state the assumption.
Return the results in a structured table."

Result: 10 ideas for F3. 4 were covered, 5 overlapped partly and 1 was conditional (docs/AI-Idea-Check.md).

B1, test case generation (ChatGPT): the full approved prompt is in docs/AI-1.md, section "Approved prompt".

Result: 20 cases in the first chat. The same prompt in a clean temporary chat gave 31 cases (docs/AI-1-clean-run.txt).

B2, clean-run comparison (Claude; the test lead's review request, passed on as the prompt):
"Temiz çıktıdaki 31 case'i olduğu gibi ekle. Eski 20'de karşılığı olmayanları manuel suite ile de karşılaştır.
Aralarında yeni olan çıkarsa AI-3'te onları da koş."
[Add the 31 cases of the clean output as they are. Compare the ones with no match in the old 20 with the manual suite too.
If any of them are new, run them in AI-3 as well.]

Result: 17 cases had no match. 12 were duplicates, 1 overlapped partly and 4 were new. Bekir ran the 4 new ones.

B3, reading times from screenshots (ChatGPT): "For each test I ran yesterday (AI-F1-02, AI-F1-03, AI-F1-04, AI-F2-03, AI-F3-02,
AI-API-14), list the time (hh:mm) shown in the bottom-right corner of the screenshots I sent you. Use only times you can
actually see in a screenshot. If you cannot see one, write "not visible". Do not guess."

Result: two times were given, and one of them belonged to an abandoned attempt. See "Missed or wrong".

B4, pull request review (Claude, spoken): "GitHub'da İrem şey açmış, PR açmış da beni reviewer seçmiş. Ne yapmış bir bak bakalım.
Ona göre review ekleyelim, onaylayalım."
[İrem has opened a PR on GitHub and chose me as reviewer. Have a look at what she did. Let's add a review accordingly and approve it.]

Result: Claude advised against approval, because TC-API-103 had become a copy of TC-API-102 and the report described H1 and H3
incorrectly. Bekir requested changes and approved PR #53 after they were made.

ACCEPTED
- Run the four new clean-run cases: they cover inputs that the manual suite does not have.
- Request changes in PR #53 instead of approving it: the unregistered-email check would have been lost.
- Mask the real-domain address in two screenshots before upload.

REJECTED OR CHANGED
- A rerun with 75 cases: discarded, because ChatGPT memory was on and the chat was not clean.
- Execute all 20 original cases: changed to 15 cases, because repeating the 9 duplicates adds nothing.
- Report the CLN-F1-003 failure as a possible defect: kept as an observation by the test lead's decision.

MISSED OR WRONG
- Missed: ChatGPT labelled AI-F3-02 as new and did not see that AI-Idea-Check already had the same order. Ahmet found it in PR #47.
- Wrong: ChatGPT said the time was "not visible" for three tests although the clock is in the screenshots.
- Wrong: Claude assumed that a test account was old. Ahmet compared the account ids and the text was corrected.
The full list is in docs/AI-4-5.md, section 2.
```

## Yağız Yalçınöz

```text
AI USE LOG – Final phase (F3 and Playwright)

Tool: ChatGPT (OpenAI)
Used for: drafting Playwright checkout tests, preparing the demo, investigating failed and flaky tests, and drafting Section 5 of the final report and the evidence notes for PR #57.
Checked by / how: I reviewed the code, ran the tests on the live site in Chrome and Firefox, and checked the results against Playwright assertions, screenshots and retry histories.
Prompt: multi-turn chat, examples Y1–Y3 below.

PROMPT EXAMPLES (December 25–26, 2026, original Turkish as typed, English translations in brackets)

Y1, Playwright browser visibility: "bu arada komutta --headed yok, tarayıcı açılmayacak mı? videoda playwright'ın çalıştığını da göstermeyecek miyiz"
[By the way, the command doesn’t include --headed. Will the browser open? Aren’t we going to show Playwright running in the video too?]

Result: I spotted the missing flag while reviewing the demo command. We discussed how to show browser actions during execution. I recorded the run and a separate walkthrough of the HTML report, where I checked the delivery and invoice address assertions for TC-CHK-021.

Y2, distinguishing a checkout defect from a server error: "şu an devam ediyor koşum da site yoğunluğuna takılıp takılmadığımızı nasıl kontrol edeceğiz"
[The run is still in progress. How will we check whether site overload affected it?]

Result: ChatGPT suggested comparing the URL in the assertion’s Received field with /payment_done/500 and checking screenshots. In the third combined run, I found 23 matches across 24 negative payment tests. For Firefox TC-CHK-003, the call log showed that cart preparation failed and the screenshot showed HTTP 520. The test never submitted the 15-digit card number, so this run could not confirm DEF-012 for that case.

Y3, isolating an unexpected failure: "fazladan failed olan testi de terminalden komutla bulamaz mıyız"
[Could we also use a terminal command to identify the extra failed test?]

Result: The fifth run showed 29 failures instead of 28, plus one flaky test. I proposed checking the saved report from the terminal. ChatGPT supplied a Python script that compared test IDs with the 14 known failing cases per browser and read each attempt’s status from the embedded JSON. I ran it and checked the Firefox results. TC-REG-001 timed out and passed on retry. TC-CHK-001 failed on its only attempt, accounting for the extra failure.

ACCEPTED
- I kept separate backups of the combined HTML reports. This let me check the exact result for each browser and test ID without mixing evidence from different runs.

REJECTED OR CHANGED
- ChatGPT suggested filtering the failed tests by feature and checking the list manually. I asked for a terminal check instead so I could compare both browsers and distinguish a failed test from one that passed on retry.

MISSED OR WRONG
- ChatGPT’s first check matched “payment_done” in a source code excerpt. A teammate spotted the overload page in the screenshot for Chrome TC-CHK-016. I rechecked the actual URLs in the delivered report and corrected the summary in PR #57. Of 28 failed executions, 27 reproduced known defects. The remaining test produced no payment result.
```

## Sıla Yıldız

```text
AI USE LOG – Sıla Yıldız

Tool: Gemini (Google)
Used for: checking pull request review comments (#56, #58, #59), verifying Manual Suite v1.1 spreadsheet contents, calculating E8 Section 8.2 "Ran" counts from the Execution log and Final runs tabs, drafting PR commit messages/comments and team updates, and checking the demo video (Scene 3)
Checked by / how: Sıla verified every spreadsheet edit directly in Excel, uploaded and committed the files on GitHub (silay1-patch-7/8/9), re-requested reviews from Ahmet Alp Keleş, reviewed the final figures against the live team sheet, and confirmed the recorded Scene 3 video before sharing with Hakan
Prompt: multi-turn chat; examples S1–S3 below

PROMPT EXAMPLES (December 25–28, 2026; original Turkish as typed, English translation in brackets)

S1, PR #56 file recovery: "[screenshot of Alsoren's review comment requesting changes on PR #56]
[uploaded SENG303_Team2_Manual_Suite_v1.1 (1).xlsx from commit 549d4b9]
PR #56 için dosyayı commit 549d4b9 üzerinden geri yükleyip commit mesajı ve review yorumu hazırla." [Restore the file for PR #56 from commit 549d4b9 and prepare the commit message and review comment.]

Result: Gemini inspected the uploaded workbook from commit 549d4b9 and verified that both the v1.1 changes (62 v1.0 / 22 v1.1 cases, TC-CHK-025 title update) and the Execution log run 123 note were already present. Sıla renamed the file to remove "(1)", uploaded it directly to silay1-patch-7 under test-cases/, left a clear review comment, and re-requested review; Ahmet merged PR #56.

S2, README updates (PR #58 and #59): "[screenshots of Alsoren's review comments on PR #58 and PR #59]
PR #58 ve #59 için README tablolarını ve PW-5 sonuç satırını inceleme yorumlarına göre güncelle, commit ve yorum metinlerini hazırla." [Update the README tables and PW-5 result line for PR #58 and #59 per the review comments, and prepare the commit and comment texts.]

Result: Gemini drafted the updated Repository layout table for README.md (syncing docs/, api/, automation/, and evidence/ with main and pointing the delivery report to evidence/final/playwright) and the revised Reports & Evidence bullet for automation/README.md with the final PW-5 results (44 results: 16 passed, 28 failed). Sıla committed both changes directly to silay1-patch-8 and silay1-patch-9 and left PR comments; Ahmet merged #58 and #59.

S3, E8 Section 8.2 "Ran" counts and demo video check: "[uploaded Final_Report_Merged_Draft.docx, SENG303 Team 2 - Test Cases and Execution Log (10).xlsx, and Recording 2026-12-25 191151.mp4]
Execution log ve Final runs sekmelerinden 8.2 Ran sütunu sayılarını çıkar, Scene 3 demo videosunu doğrula ve 28 Aralık Hours girişini hazırla." [Extract the Section 8.2 Ran column counts from the Execution log and Final runs tabs, verify the Scene 3 demo video, and prepare the December 28 Hours entry.]

Result: Gemini calculated per-member execution counts from the Execution log (123 manual runs: 120 Phase 2 + 3 final runs) and Final runs (19 Playwright runs: 10 valid, 9 invalid) to fill the empty "Ran" column in Section 8.2. It also confirmed that Recording 2026-12-25 191151.mp4 covers Scene 3 (DEF-011 / TC-CHK-002 Run #123) and prepared a concise Hours log entry for December 28.

ACCEPTED
- Restore SENG303_Team2_Manual_Suite_v1.1.xlsx directly from commit 549d4b9 without re-exporting from the live sheet, preserving both the 22 v1.1 preconditions / TC-CHK-025 title and the run 123 note.
- Update PR #58 and PR #59 README files to match the exact folder layout and PW-5 report path (evidence/final/playwright) already on main.
- Populate the E8 Section 8.2 "Ran" column directly from the Execution log (123 manual runs) and Final runs (19 Playwright runs) tabs, and log December 28 review fixes in the Hours tab.

REJECTED OR CHANGED
- Re-editing the v1.1 file to add the run 123 note: not needed after checking commit 549d4b9 cell by cell, because the note was already in row 123 of that copy.
- Recording a new demo video for Scene 3: dropped after verifying that Recording 2026-12-25 191151.mp4 already shows the full DEF-011 reproduction and Issue #11 Run #123 comment.

MISSED OR WRONG
- Note on demo video audio: background voices are audible in Recording 2026-12-25 191151.mp4, so Sıla noted that Hakan can mute the clip and add voiceover during editing.
```

## İrem Ozan

```text
AI USE LOG – İrem Ozan

Tool: Claude (Anthropic) and ChatGPT (OpenAI)

Used for: Preparing API test cases, setting up Postman, checking test results and running Playwright tests on Firefox.

Checked by / how: I ran the tests myself, checked the responses and screenshots, and reviewed the changes with my teammates.

PROMPT EXAMPLES

A1 – Postman test results:
"postmanda testleri koştum bazıları fail verdi 003 ve 012 hesap oluşturmuş H1 ve H3 de 404 beklerken 200 dönmüş. bunlar hata mı yoksa testler mi yanlış? hangilerini tekrar çalıştırmam gerektiğini ve hesapları nasıl temizleyeceğimi adım adım anlat"

Result: The guidance helped me check the failed tests and clean up the temporary accounts. I verified the responses in Postman.

A2 – PR feedback:
"kaan pra bakmış 103 yanlışlıkla 102nin aynısı olmuş diyo, bir de H1 ve H3'ün beklenen değerleri yanlışmış. collectionı ve raporu nasıl düzeltmem gerektiğini adım adım anlat hangi testleri tekrar çalıştırmam lazım onları da söyle"

Result: I corrected TC-API-103 and the H1/H3 assertions, reran the collection and updated the report and evidence.

A3 – Firefox tests:
"alp güncel maini lokale çekip firefox'ta playwright testlerini çalıştırmamı istedi. bana en baştan nasıl yapacağımı yaz windows kullanıyorum terminalde hangi komutları sırayla yazacağımı ve koşum bitince sheete neleri girmem gerektiğini de söyle"

Result: ChatGPT explained the setup and commands. I ran the tests on my laptop and recorded the results in the shared sheet.

ACCEPTED
- Checking both HTTP status and JSON responseCode.
- Adding helper requests for account cleanup.
- Keeping passwords in the local environment.

REJECTED OR CHANGED
- H1 and H3 were corrected to expect responseCode 404. When accounts were created, we kept the failed results.
- The report wording was updated to clearly separate HTTP status and JSON responseCode.

MISSED OR WRONG
- The initial review missed that TC-API-103 was the same as TC-API-102. We corrected it to test an unregistered email.
- The first review did not catch the incorrect expected values in H1 and H3. We corrected them after Kaan's feedback.
```

## Rasül Hakan Fidan

```text
AI USE LOG – Rasül Hakan Fidan

Tool: Claude (Anthropic)
Used for: final phase only (after December 21): the final report section template and merge, checking figures against the repository and the sheet, the video script and slides
Checked by / how: Claude compared the figures with the repository, GitHub Issues and the team sheet; Hakan passed questions and changed sentences to the members concerned and brought back their approvals and corrections
Prompt: multi-turn chat in Turkish; H1 and H2 below quote the parts of the messages about the report as typed

PROMPT EXAMPLES (December 26–28, 2026)

H1, report check (Dec 26):
"Raporu incele bi hata var mı bak"
(English translation: "Review the report and check whether there are any errors.")

Result: Claude listed the errors; those in Hakan's own parts were fixed, and two wording problems in Section 3 were sent to Sıla, who approved the fix.

H2, final check (Dec 28):
"Bi kontrol et raporda yanlış bişey olmasın"
(English translation: "Check the report and make sure nothing in it is wrong.")

Result: Claude updated the hours table with new Hours entries, removed a duplicated lesson, and reported one minor wording inconsistency in an approved section to Hakan; the approved text was left unchanged.

ACCEPTED
- Sending the two Section 3 wording fixes to Sıla instead of changing her text; she approved both (Dec 26).

REJECTED OR CHANGED
- The section template was changed after Ahmet's review on Dec 23: the AI comparison categories became Duplicate, Partial overlap, New coverage and Invalid, Playwright results come only from the delivered HTML report, and video scene 5 may run up to six minutes.

MISSED OR WRONG
- When Claude added #50 to the Section 3 defect table, it did not update the sentence above it ("18 issues"), so the text and the table disagreed. The Dec 26 check found it and a sentence about #50 was added.
```
