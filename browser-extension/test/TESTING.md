# Browser Extension Testing Guide

## Overview

This folder contains mock platform test pages to validate the extension's detection and messaging pipeline.

## Test Files

### mock-leetcode.html

- Simulates a LeetCode problem accepted state
- Tests LeetCode platform detection
- Used to verify content script injection and detector logic

### mock-codeforces.html

- Simulates a Codeforces problem solution acceptance
- Tests Codeforces platform detection
- Used to verify content script injection and detector logic

## How to Test

### Step 1: Start Fresh

1. Delete any existing Engineering Journey extension from Chrome
2. Go to `chrome://extensions/` and toggle "Developer mode" ON
3. Click "Load unpacked"
4. Navigate to the `browser-extension` folder in this project
5. The extension should now appear in your extensions list

### Step 2: Verify Extension Loaded

1. Go to `chrome://extensions/`
2. Find "Engineering Journey"
3. Click on it to see the extension details
4. Verify it shows "Manifest version 3" and no errors

### Step 3: Test Content Script Injection

1. Open `file://<path-to>/browser-extension/test/mock-leetcode.html` in a new tab
2. The content script should inject (check DevTools console)
3. You should see `[ContentScript]` logs in the console

### Step 4: Test Detector

1. On the same test page, click "Trigger Accepted Submission"
2. You should see:
   - DOM indicator is injected
   - `[ContentScript]` logs "Submission detected!"
   - `[ContentScript]` logs "Submission sent to service worker"

### Step 5: Test Service Worker

1. Go to `chrome://extensions/`
2. Find "Engineering Journey"
3. Click "Inspect views: service_worker"
4. In the opened DevTools, check the Console
5. You should see:
   - `[ServiceWorker]` logs "Message received" with type "SUBMISSION_DETECTED"
   - `[ServiceWorker]` logs "Submission saved"

### Step 6: Test Storage

1. In the service worker DevTools tab, go to the "Storage" tab
2. Expand "Local Storage" → `chrome-extension://...`
3. You should see:
   - `submissions`: Array with saved submission object
   - `settings`: Object with capture/notification settings
   - `syncStatus`: "local"

### Step 7: Test Popup

1. Click the extension icon in the toolbar
2. A popup should appear showing:
   - "Capture Status: Active"
   - "Submissions: 1" (or more if you've triggered multiple times)
   - "Sync Status: local"
   - "Latest Submission" card with the problem title

### Step 8: Test Toggle Capture

1. In the popup, click "Pause Capture"
2. The status should change to "Inactive"
3. Go back to the test page and trigger another submission
4. The popup should still show the same submission count (capture was disabled)

### Step 9: Test Clear All

1. In the popup, click "Clear All"
2. Confirm the action
3. The popup should now show "Submissions: 0"
4. Go to Storage tab in service worker DevTools and verify `submissions` array is empty

## Common Issues

### Content script not injecting

- Check that your test page URL matches a supported platform in `manifest.json`
- For test pages, the URL should contain "leetcode.com" or "codeforces.com"
- Make sure you're using `file://` protocol (or test with real domains)

### Service worker not receiving messages

- Service worker may have gone to sleep (it does after 5 minutes of inactivity)
- Try refreshing the extension or the tab
- Check for errors in the service worker console

### Popup not showing data

- Service worker may be sleeping
- Try clicking on the extension icon multiple times
- Check the service worker console for errors

### Storage not persisting

- Chrome may have cleared extension storage
- Try reloading the extension via `chrome://extensions/`
- Check that you're looking in the right storage location

## Next Steps

After verifying all 9 test steps pass:

1. Phase 6 will add real platform-specific detectors (for LeetCode, Codeforces, etc.)
2. Phase 7 will replace local storage with backend API calls
3. Phase 8 will add dashboard synchronization

## Extension Debugging Tips

### View all extension logs

1. Open DevTools (F12) on any page
2. Go to Console
3. Filter by `[ContentScript]`, `[ServiceWorker]`, etc.

### Monitor messages being sent

1. Open service worker DevTools: `chrome://extensions/` → Engineering Journey → Inspect
2. Add this to console to log all messages:
   ```javascript
   chrome.runtime.onMessage.addListener((msg, sender) => {
     console.log("Message:", msg.type, msg.payload, sender.url);
   });
   ```

### Clear all extension data

1. Go to `chrome://extensions/`
2. Find Engineering Journey
3. Click the trash icon
4. Reload the extension

### Hot reload during development

1. After modifying source files, run `npm run build` in the `browser-extension` folder
2. Go to `chrome://extensions/`
3. Click the refresh icon on Engineering Journey
4. Changes should take effect immediately
