// Ask content.js for page text
function getPageText() {
  return new Promise(resolve => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: "getText" }, (response) => {
        resolve(response ? response.text : "");
      });
    });
  });
}

// Send text to backend for spoiler detection
async function checkSpoiler(text) {
  const response = await fetch('http://127.0.0.1:5000/check_spoiler', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  const data = await response.json();
  return data;
}

// Ask content.js to block spoilers on page
function blockSpoilers(spoilerWords) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: "blockSpoilers", spoilerWords }, () => {});
  });
}

// UI and event handler
document.getElementById('blockBtn').addEventListener('click', async () => {
  const pageText = await getPageText();

  if (!pageText) {
    alert('Could not access page text!');
    return;
  }
  
  const response = await checkSpoiler(pageText);
  
  if (response.is_spoiler) {
    alert('Spoiler detected! Blocking content on the page now.');
    
    // This example assumes backend returns list of spoiler words
    // For demo, let's block the word spoiler itself
    const spoilers = response.spoiler_words || ['spoiler'];
    
    blockSpoilers(spoilers);
  } else {
    alert('No spoiler detected.');
  }
});
