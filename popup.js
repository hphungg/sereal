async function translateText(text, targetLang) {
    try {
        const url = `https://translate.google.so/translate_a/t?client=sereal&sl=auto&tl=${targetLang}&q=${encodeURIComponent(text)}&tbb=1&ie=UTF-8&oe=UTF-8`;
        const res = await fetch(url);
        const data = await res.json();

        return {
            translatedText: data[0][0],
            detectedLanguage: { language: data[0][1] },
        };
    } catch (error) {
        return null;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const textElement = document.getElementById("selected-text");
    const languageInfo = document.getElementById("language-info");
    const languageSelect = document.getElementById("language-select");

    chrome.runtime.sendMessage({ action: "getSelection" }, async (response) => {
        if (response && response.text) {
            const originalText = response.text;
            textElement.dataset.original = originalText;
            const targetLang = languageSelect.value.toLowerCase();

            textElement.textContent = "Đang dịch...";
            const result = await translateText(originalText, targetLang);
            if (result) {
                textElement.textContent = result.translatedText;
                languageInfo.textContent = `Ngôn ngữ gốc được phát hiện: ${result.detectedLanguage.language.toUpperCase()}`;
            } else {
                textElement.textContent = "Dịch thất bại";
            }
        } else {
            textElement.textContent = "Không có văn bản được chọn";
        }
    });

});