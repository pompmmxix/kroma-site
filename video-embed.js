// Click-to-play YouTube videos. Nothing loads from YouTube until the visitor
// presses play. Without JavaScript the link opens the video on YouTube.
document.querySelectorAll('.video-play[data-youtube]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.youtube +
      '?autoplay=1&playsinline=1&rel=0';
    frame.title = link.dataset.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    // YouTube refuses to play embeds that send no referrer.
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    link.replaceWith(frame);
    frame.focus();
  });
});
