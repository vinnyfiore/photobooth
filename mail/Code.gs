/*
  Emails photobooth prints from your own Gmail. Runs in your Google account, not on the web page.

  Anyone who has this script's web address can make it send, so keep that address to the iPad.
  The wording is fixed here, only JPEG pictures go out, and it stops at MAX_PER_DAY.
*/
const MAX_PER_DAY = 90;

function left_() {
  const p = PropertiesService.getScriptProperties();
  const sent = Number(p.getProperty(day_()) || 0);
  return Math.max(0, Math.min(MAX_PER_DAY - sent, MailApp.getRemainingDailyQuota()));
}
function day_() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
}
function reply_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* Run this once from the editor. It asks for permission to send and mails you a hello. */
function setUp() {
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Photobooth mail works', 'Next: Deploy, New deployment, Web app.');
}

function doGet() {
  return reply_({ ok: true, left: left_() });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    const d = JSON.parse(e.postData.contents);
    const to = (Array.isArray(d.to) ? d.to : []).map(String);
    if (!to.length || to.length > 6 || !to.every(a => a.length < 200 && /^[^@\s<>",;]+@[^@\s<>",;]+\.[a-z]{2,}$/i.test(a)))
      return reply_({ ok: false, error: 'Check the email address.' });
    if (to.length > left_()) return reply_({ ok: false, error: 'The booth has reached its email limit for today.' });
    if (String(d.photo).length > 4000000) return reply_({ ok: false, error: 'The picture is too big to email.' });
    const bytes = Utilities.base64Decode(d.photo);
    if (bytes[0] !== -1 || bytes[1] !== -40) return reply_({ ok: false, error: 'That isn’t a picture from the booth.' });
    const words = String(d.words || '').replace(/[\r\n]+/g, ' ').slice(0, 28);
    /* one message each, so guests don't see each other's addresses */
    to.forEach(a => {
      MailApp.sendEmail({
        to: a,
        name: 'Photobooth',
        subject: words ? 'Your photobooth print: ' + words : 'Your photobooth print',
        body: 'Here is your print from the photobooth. This message was sent automatically by the booth.',
        attachments: [Utilities.newBlob(bytes, 'image/jpeg', 'photobooth.jpg')]
      });
      const p = PropertiesService.getScriptProperties();
      p.setProperty(day_(), String(Number(p.getProperty(day_()) || 0) + 1));
    });
    return reply_({ ok: true, left: left_() });
  } catch (err) {
    return reply_({ ok: false, error: 'The mail script had a problem: ' + err.message });
  } finally {
    lock.releaseLock();
  }
}
