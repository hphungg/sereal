let currentSelection = "";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "updateSelection") {
        currentSelection = message.text;
    } else if (message.action === "getSelection") {
        sendResponse({ text: currentSelection });
    }
});
