function updateSelection() {
    const selection = window.getSelection();
    const selectedText = selection.toString().trim();
    if (selectedText) {
        chrome.runtime.sendMessage({
            action: "updateSelection",
            text: selectedText
        });
    }
}

document.addEventListener("selectionchange", updateSelection);
