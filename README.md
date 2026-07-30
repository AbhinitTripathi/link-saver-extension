# Link Saver Extension

A lightweight Chrome extension that lets you save the current tab with one click during classes, lectures, or research sessions, then copy all saved links.

## Features

* Save the current tab instantly
* Delete individual saved links
* Copy all saved links with one click
* Clear the entire list
* Automatically stores links using Chrome local storage
* Horizontally scroll long URLs for better readability

---

# Installation

## 1. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/AbhinitTripathi/link-saver-extension
```

Move into the project directory:

```bash
cd link-saver-extension
```

---

## 2. Open Chrome Extensions

Open Chrome and visit:

```
chrome://extensions
```

(Works for any chromium based browser, Firefox & Safari with Developer Mode, if there are any other browser please let me know)
---

## 3. Enable Developer Mode

Turn on **Developer mode** using the toggle in the top-right corner.

---

## 4. Load the Extension

Click:

```
Load unpacked
```

Select the cloned project folder.

Example:

```
LinkSaver/
```

The extension is now installed.

---

## 5. Pin the Extension

Click the **Extensions (🧩)** icon in Chrome.

Find **Link Saver** and click the **📌 Pin** icon.

The extension will now appear in your browser toolbar.

---

# Usage

1. Open any webpage.
2. Click the **Link Saver** extension.
3. Press **Save Current Tab** to save the page.
4. Repeat for any number of tabs.
5. If needed, remove individual links using the **🗑️** icon beside each saved link.
6. Long URLs can be viewed by **horizontally scrolling** within the link row.
7. At the end of your session, click **Copy All Links** to copy every saved URL.
8. Use **Clear List** to remove all saved links and start fresh.

---

## Storage

All links are stored locally using Chrome's local storage, so your saved links remain available even after restarting the browser.

---

## Tech Stack

* HTML
* CSS
* JavaScript
* Chrome Extensions API
* Chrome Local Storage API