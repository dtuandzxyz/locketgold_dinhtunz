// deleteHeader_RC by dtuandzxyz
const strip = new Set(['x-revenuecat-etag', 'if-none-match', 'if-modified-since']);
const headers = Object.assign({}, (typeof $request !== "undefined" && $request && $request.headers) || {});
for (const k of Object.keys(headers)) {
  if (strip.has(k.toLowerCase())) delete headers[k];
}
$done({ headers });
