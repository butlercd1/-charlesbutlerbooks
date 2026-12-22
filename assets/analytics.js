/* Privacy-minded, optional Umami analytics.
 * Set websiteId to the public ID from Charles's own Umami Hobby dashboard.
 * Until configured, this file makes no network calls.
 */
(function () {
  "use strict";
  var websiteId = "";
  var allowed = ["charlesbutlerbooks.com", "www.charlesbutlerbooks.com"];
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(websiteId) ||
      allowed.indexOf(window.location.hostname) < 0 ||
      navigator.globalPrivacyControl === true ||
      navigator.doNotTrack === "1" || navigator.doNotTrack === "yes" ||
      window.doNotTrack === "1") return;

  // Retain only the referrer's origin, not potentially identifying paths.
  window.butlerAnalyticsBeforeSend = function (type, payload) {
    if (payload.referrer) {
      try { payload.referrer = new URL(payload.referrer).origin; }
      catch (error) { payload.referrer = ""; }
    }
    return payload;
  };

  var tracker = document.createElement("script");
  tracker.src = "https://cloud.umami.is/script.js";
  tracker.async = true;
  tracker.setAttribute("data-website-id", websiteId);
  tracker.setAttribute("data-domains", allowed.join(","));
  tracker.setAttribute("data-exclude-search", "true");
  tracker.setAttribute("data-exclude-hash", "true");
  tracker.setAttribute("data-do-not-track", "true");
  tracker.setAttribute("data-salt-rotation", "daily");
  tracker.setAttribute("data-before-send", "butlerAnalyticsBeforeSend");
  tracker.referrerPolicy = "no-referrer";
  document.head.appendChild(tracker);
}());
