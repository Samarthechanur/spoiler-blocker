// Get all visible text on the webpage
function getPageText() {
  return document.body.innerText;
}

// Function to block spoilers visually by blurring spoiler words
function blockSpoilersOnPage(spoilerWords) {
  const regex = new RegExp(`\\b(${spoilerWords.join('|')})\\b`, 'gi');

  function blurSpoilersInElement(element) {
    if (element.nodeType === Node.TEXT_NODE) {
      if (regex.test(element.textContent)) {
        const span = document.createElement('span');
        span.textContent = element.textContent;
        span.style.filter = 'blur(5px)';
        span.style.backgroundColor = '#000';
        span.title = 'Spoiler Blocked';
        element.parentNode.replaceChild(span, element);
      }
    } else {
      element.childNodes.forEach(child => blurSpoilersInElement(child));
    }
  }

  blurSpoilersInElement(document.body);
}

// Listen for messages from popup.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getText") {
    sendResponse({ text: getPageText() });
  } else if (request.action === "blockSpoilers") {
    blockSpoilersOnPage(request.spoilerWords);
    sendResponse({ success: true });
  }
});
