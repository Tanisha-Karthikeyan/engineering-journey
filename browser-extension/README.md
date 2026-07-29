# Engineering Journey - Browser Extension

This is the browser extension component of Engineering Journey (Phase 5).

## Overview

The browser extension automatically detects when you solve coding problems on supported platforms (LeetCode, Codeforces, HackerRank, GeeksforGeeks) and captures the submission details.

**Status**: Foundation complete (Phase 5 - Partially Complete)

## Structure

```
src/
  ├── background/          # Service worker (background logic)
  ├── content/             # Content scripts (injected into pages)
  ├── popup/               # Popup UI (React component)
  ├── messaging/           # Message protocol definitions
  ├── storage/             # Storage abstraction layer
  ├── types/               # TypeScript types
  ├── utils/               # Utilities
  └── constants/           # Constants and configuration

public/
  ├── popup.html           # Popup entry point
  └── icons/               # Extension icons (SVG)

test/
  ├── mock-leetcode.html   # Test page for LeetCode detection
  ├── mock-codeforces.html # Test page for Codeforces detection
  └── TESTING.md           # Comprehensive testing guide

manifest.json             # Manifest V3 configuration
package.json              # Dependencies and scripts
tsconfig.json             # TypeScript configuration
esbuild.config.js         # Build configuration
```

## Architecture

### Message Flow

```
Coding Platform Tab
      ↓
Content Script
      ↓ (DetectionMessage)
Service Worker
      ↓ (SaveSubmission)
Chrome Storage
      ↓ (StatusRequest)
Popup
```

### Key Components

- **Service Worker**: Main extension logic, receives detection events, manages storage
- **Content Script**: Injected into pages, monitors DOM for submissions
- **Detector**: Platform-agnostic detection logic (currently mock)
- **Storage**: Abstraction over `chrome.storage.local` (ready for Phase 7 backend swap)
- **Popup**: React UI showing status, submission count, capture toggle

## Development

### Install Dependencies

```bash
npm install
```

### Build

```bash
npm run build
```

Output goes to `build/` folder.

### Watch Mode (for development)

```bash
npm run dev
```

Files will rebuild automatically when you save.

### Type Checking

```bash
npm run type-check
```

## Loading in Chrome

1. Go to `chrome://extensions/`
2. Toggle "Developer mode" in the top right
3. Click "Load unpacked"
4. Select the `browser-extension` folder
5. The extension should appear in your toolbar

## Testing

### Quick Test

1. Open the mock test page: `file://<path>/browser-extension/test/mock-leetcode.html`
2. Click "Trigger Accepted Submission"
3. Open DevTools (F12) → Console to see logs
4. Open `chrome://extensions/` → Engineering Journey → "Inspect views: service_worker"
5. Check the service worker console for logs
6. Click the extension icon to see the popup

### Full Testing Guide

See [test/TESTING.md](test/TESTING.md) for comprehensive testing instructions.

## Current Implementation (Sprint 1)

✅ **Completed**:

- Manifest V3 configuration
- Service worker with message handling
- Content script injection on supported platforms
- Mock detector (hardcoded "accepted" state detection)
- Storage abstraction layer (chrome.storage.local)
- Popup UI with status display and capture toggle
- Message protocol definitions
- Comprehensive logging utility
- Test pages for validation

❌ **Not Yet Implemented** (Future Phases):

- Real platform detection (Phase 6)
- Backend synchronization (Phase 7)
- GitHub integration (Phase 8)
- Dashboard sync (Phase 7+)

## Storage Structure

Chrome storage contains:

```javascript
{
  "submissions": [
    {
      id: "string",
      title: "string",
      platform: "LeetCode | Codeforces | HackerRank | GeeksforGeeks",
      url: "string",
      status: "accepted | rejected | pending",
      detectedAt: number,
      syncStatus: "local | syncing | synced | failed",
      language?: "string",
      sourceCode?: "string"
    }
  ],
  "settings": {
    captureEnabled: boolean,
    notificationsEnabled: boolean,
    autoSync: boolean
  },
  "syncStatus": "local | syncing | synced | failed"
}
```

## Future Phases

### Phase 6: Platform Detection

- Replace mock detector with real platform-specific parsers
- Extract language, runtime, memory, attempts
- Parse source code from platform pages

### Phase 7: Synchronization

- Replace `extension-storage.ts` with backend API calls
- Sync submissions to dashboard database
- Handle offline scenarios

### Phase 8: GitHub Integration

- Create automatic commits to GitHub
- Link submissions to repositories
- Update commit metadata

## Security Considerations

- Content scripts only run on whitelisted domains (manifest.json)
- Messages are validated using TypeScript types
- Storage is scoped to extension (not accessible by websites)
- No external dependencies execute user code
- Permissions are minimal (storage, scripting, tabs)

## Debugging

### Enable Logging

All components use the Logger utility. Logs are prefixed with context:

- `[ServiceWorker]`: Service worker logs
- `[ContentScript]`: Content script logs
- `[Detector]`: Detection logic logs
- `[Popup]`: Popup component logs
- etc.

Check DevTools console to see all logs.

### Common Commands

```javascript
// In service worker console:
// Get all submissions
chrome.storage.local.get(["submissions"], (data) =>
  console.log(data.submissions),
);

// Get settings
chrome.storage.local.get(["settings"], (data) => console.log(data.settings));

// Clear all storage
chrome.storage.local.clear();
```

## Performance Notes

- Service worker stays alive using 20-second keep-alive pings
- Content scripts use MutationObserver for efficient DOM monitoring
- Mock detector is O(1) for current implementation
- Storage access is async to avoid blocking UI

## Contributing

When making changes:

1. Follow existing architecture (Repository pattern)
2. Update types in `src/types/index.ts` if adding new data
3. Add logging for debugging
4. Test in Chrome before committing
5. Run TypeScript type check: `npm run type-check`

## Related Documentation

- [TESTING.md](test/TESTING.md) - Comprehensive testing guide
- [../docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md) - Project architecture
- [../docs/PROJECT_BIBLE.md](../docs/PROJECT_BIBLE.md) - Project bible with full roadmap
