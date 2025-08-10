document.addEventListener('DOMContentLoaded', function() {
    const toggleSwitch = document.getElementById('toggleExtension');
    const statusText = document.getElementById('statusText');
  
    // Load saved state
    chrome.storage.sync.get(['enabled'], function(result) {
      toggleSwitch.checked = result.enabled || false;
      statusText.textContent = toggleSwitch.checked ? 'Enabled' : 'Disabled';
    });
  
    // Save state when changed
    toggleSwitch.addEventListener('change', function() {
      const enabled = toggleSwitch.checked;
      chrome.storage.sync.set({ enabled: enabled });
      statusText.textContent = enabled ? 'Enabled' : 'Disabled';
    });
  });