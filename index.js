'use strict';

function fuzzysearch (needle, haystack) {
  var hlen = haystack.length;
  var nlen = needle.length;
  if (nlen > hlen) {
    return false;
  }
  if (nlen === hlen) {
    return needle === haystack;
  }
  outer: for (var i = 0, j = 0; i < nlen; i++) {
    var nch = needle.charCodeAt(i);
    if (nch >= 0xD800 && nch <= 0xDBFF) {
      var low = needle.charCodeAt(i + 1);
      if (low >= 0xDC00 && low <= 0xDFFF) {
        // The two halves must come from the same character.
        j = haystack.indexOf(needle.slice(i, i + 2), j);
        if (j === -1) {
          return false;
        }
        i++;
        j += 2;
        continue;
      }
    }
    while (j < hlen) {
      if (haystack.charCodeAt(j++) === nch) {
        continue outer;
      }
    }
    return false;
  }
  return true;
}

module.exports = fuzzysearch;
