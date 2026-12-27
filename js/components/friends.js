/* The guys: a few photographs, a note about Karan's friends and the cities between. */
(function (KM) {
  KM.Friends = {
    render: function (mount) {
      var F = window.WEDDING.friends, e = KM.esc;
      if (!F || F.visible === false) { mount.hidden = true; return; }

      mount.innerHTML =
        '<div class="wrap">' +
        '<header>' +
        '<p class="eyebrow reveal">' + e(F.eyebrow) + '</p>' +
        '<h2 class="guys__title display" id="guys-title" data-split>' +
        '<span>' + e(F.title[0]) + '</span> <span><em>' + e(F.title[1]) + '</em></span></h2>' +
        '</header>' +

        '<div class="guys__main">' +
        '<div class="guys__photos">' +
        F.photos.map(function (p, i) {
          return '<figure class="guys__print reveal" style="--d:' + i * 0.12 + 's"><span class="guys__tape" aria-hidden="true"></span>' +
            KM.media(p, { tone: ['blush', 'haldi', 'sage'][i % 3], label: 'Photo to come' }) + '</figure>';
        }).join('') +
        '</div>' +
        '<div class="guys__text">' +
        F.text.map(function (t) { return '<p class="lead reveal">' + e(t) + '</p>'; }).join('') +
        '</div></div>' +

        '<ol class="guys__places reveal">' +
        F.places.map(function (p) {
          return '<li><p class="guys__place">' + e(p.name) + '</p><p class="guys__note">' + e(p.note) + '</p></li>';
        }).join('') +
        '</ol>' +
        '<p class="guys__thanks reveal">' + e(F.thanks) + '</p>' +
        '</div>';
    },
  };
})(window.KM);
