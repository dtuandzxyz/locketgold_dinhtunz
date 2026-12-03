// deleteHeader_Firebase by dtuandzxyz
const strip = new Set(['x-revenuecat-etag', 'if-none-match', 'if-modified-since', 'x-goog-if-none-match']);
const headers = Object.assign({}, (typeof $request !== "undefined" && $request && $request.headers) || {});
for (const k of Object.keys(headers)) {
  if (strip.has(k.toLowerCase())) delete headers[k];
}
$done({ headers });
