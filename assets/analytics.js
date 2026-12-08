(() => {
  const measurementId = 'G-KCB8YZ9748';
  const preferenceKey = 'babab-analytics-v1';
  const panel = document.getElementById('analytics-choice');
  const settings = document.getElementById('analytics-settings');
  const accept = document.getElementById('analytics-accept');
  const decline = document.getElementById('analytics-decline');
  let choice;

  try { choice = localStorage.getItem(preferenceKey); } catch {}
  let started = false;

  function startAnalytics() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: location.hostname
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }

  function remember(value) {
    choice = value;
    try { localStorage.setItem(preferenceKey, value); } catch {}
    panel.hidden = true;
    settings.focus();
  }

  accept.addEventListener('click', () => {
    remember('granted');
    if (started && window['ga-disable-' + measurementId]) {
      window['ga-disable-' + measurementId] = false;
      location.reload();
    } else {
      startAnalytics();
    }
  });

  decline.addEventListener('click', () => {
    remember('denied');
    if (!started) return;
    window['ga-disable-' + measurementId] = true;
    for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
      const expired = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      document.cookie = expired;
      document.cookie = expired + '; Domain=' + location.hostname;
    }
  });

  settings.addEventListener('click', () => {
    panel.hidden = false;
    document.getElementById('analytics-heading').focus();
  });
  settings.hidden = false;
  panel.hidden = choice === 'granted' || choice === 'denied';
  if (choice === 'granted') startAnalytics();
})();
