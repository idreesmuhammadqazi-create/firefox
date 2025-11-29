// Extension installation handler
browser.runtime.onInstalled.addListener(() => {
  console.log('PseudoRun extension installed');
});

// Action click handler (Manifest V3)
browser.action.onClicked.addListener((tab) => {
  browser.tabs.create({
    url: browser.runtime.getURL('index.html')
  });
});