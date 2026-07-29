const linksContainer = document.getElementById("links-container");
const saveButton = document.getElementById("save-btn");
const copyButton = document.getElementById("copy-btn");
const clearButton = document.getElementById("clear-btn");

saveButton.addEventListener("click", saveCurrentTab);
copyButton.addEventListener("click", copyAllLinks);
clearButton.addEventListener("click", clearAllLinks);
linksContainer.addEventListener("click", deleteLink);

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

        // Button To delete individual links
        li.innerHTML = `
            <span>${link}</span>

            <button class="delete-btn" data-link="${link}">
                <svg xmlns="http://www.w3.org/2000/svg"
                     viewBox="0 0 640 640"
                     width="18"
                     height="18">
                    <path fill="rgb(169, 32, 32)"
                        d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 56.8 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z"/>
                </svg>
            </button>
        `;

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
* Delete Individual Link
*/
async function deleteLink(e) {
    const deleteBtn = e.target.closest(".delete-btn");

    if (!deleteBtn)
        return;

    const linkToDelete = deleteBtn.dataset.link;

    const links = await getSavedLinks();

    const updatedLinks = links.filter(link => link !== linkToDelete);

    await chrome.storage.local.set({
        savedLinks: updatedLinks
    });

    renderLinks();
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