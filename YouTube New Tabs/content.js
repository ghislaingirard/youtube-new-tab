function modifyVideoLinks() {
    chrome.storage.sync.get(['enabled'], function(result) {
      if (!result.enabled) return;
  
      // Target both video thumbnails and title links
      const videoLinks = document.querySelectorAll('a[href^="/watch"]');
      
      videoLinks.forEach(link => {
        if (!link.dataset.modifiedByExtension) {
          link.dataset.modifiedByExtension = 'true';
          
          link.addEventListener('click', function(e) {
            // Prevent the default click behavior
            e.preventDefault();
            e.stopPropagation();
            
            // Get the full video URL
            const videoPath = link.getAttribute('href');
            const fullVideoUrl = window.location.origin + videoPath;
            
            // Send message to background script to open in background tab
            chrome.runtime.sendMessage({
              action: 'openInBackground',
              url: fullVideoUrl
            });
            
            // Find and stop any video that might be playing on the current page
            const currentVideo = document.querySelector('video');
            if (currentVideo) {
              currentVideo.pause();
            }
            
            return false;
          }, true);
        }
      });
    });
  }
  
  // Initial setup
  modifyVideoLinks();
  
  // Create an observer instance to handle dynamically loaded content
  const observer = new MutationObserver(function(mutations) {
    modifyVideoLinks();
  });
  
  // Start observing the document with the configured parameters
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });