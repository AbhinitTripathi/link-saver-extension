const linksContainer = document.getElementById("links-container");
const saveButton = document.getElementById("save-btn");
const copyButton = document.getElementById("copy-btn");
const clearButton = document.getElementById("clear-btn");

saveButton.addEventListener("click", saveCurrentTab);
copyButton.addEventListener("click", copyAllLinks);
clearButton.addEventListener("click", clearAllLinks);

// Load saved links whenever popup opens
document.addEventListener("DOMContentLoaded", renderLinks);

/*
 * Save the currently opened tab
 */
async function saveCurrentTab() {
    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    const links = await getSavedLinks();

    // Prevent duplicates
    if (links.includes(tab.url)) {
        alert("This link is already saved.");
        return;
    }

    links.push(tab.url);

    await chrome.storage.local.set({
        savedLinks: links
    });

    renderLinks();
}

/*
 * Get all saved links from storage
 */
async function getSavedLinks() {
    const result = await chrome.storage.local.get("savedLinks");
    return result.savedLinks || [];
}

/*
 * Render links in popup
 */
async function renderLinks() {
    const links = await getSavedLinks();

    linksContainer.innerHTML = "";

    if (links.length === 0) {
        linksContainer.innerHTML = "<li>No links saved.</li>";
        return;
    }

    links.forEach(link => {
        const li = document.createElement("li");
        li.textContent = link;
        linksContainer.appendChild(li);
    });
}

/*
 * Copy all links
 */
async function copyAllLinks() {

    const links = await getSavedLinks();

    if (links.length === 0) {
        alert("Nothing to copy.");
        return;
    }

    await navigator.clipboard.writeText(
        links.join("\n")
    );

    alert("Copied!");
}

/*
 * Clear everything
 */
async function clearAllLinks() {

    await chrome.storage.local.set({
        savedLinks: []
    });

    renderLinks();
}