#!/usr/bin/env python3
"""Deploy exact Next static export (out/) to Workers Static Assets preview.
Uses vault surrogate custom.cloudflare; never prints credential/JWT.
No routes/custom domains: workers.dev preview only."""
import sys, os, json, hashlib, base64, mimetypes, urllib.request, uuid
sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response
ACCT = "05cfacc845b93389c4db14dfa2aaee2a"
BASE = f"https://api.cloudflare.com/client/v4/accounts/{ACCT}"
NAME = "zipangile-preview"
ROOT = os.path.join(os.path.dirname(__file__), "..", "out")

def call(method, path, data=None, ctype="application/json", jwt=None):
    req = urllib.request.Request(BASE + path, data=data, method=method, headers={"Content-Type": ctype})
    if jwt:
        req.add_header("Authorization", "Bearer " + jwt)
    else:
        add_surrogate_to_request(req, "custom.cloudflare", allowed_hosts=["api.cloudflare.com"])
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return read_json_response(r)
    except urllib.error.HTTPError as e:
        raise SystemExit(f"{method} {path} -> {e.code} {e.read().decode(errors='replace')[:1500]}")

files = {}
for dp, _, fns in os.walk(ROOT):
    for fn in fns:
        p = os.path.join(dp, fn)
        rel = "/" + os.path.relpath(p, ROOT).replace(os.sep, "/")
        data = open(p, "rb").read()
        ext = fn.rsplit(".", 1)[-1] if "." in fn else ""
        h = hashlib.sha256(base64.b64encode(data) + ext.encode()).hexdigest()[:32]
        files[rel] = {"hash": h, "size": len(data), "data": data, "ext": ext}
manifest = {k: {"hash": v["hash"], "size": v["size"]} for k, v in files.items()}
print(f"{len(files)} files, {sum(v['size'] for v in files.values())} bytes")
r = call("POST", f"/workers/scripts/{NAME}/assets-upload-session", json.dumps({"manifest": manifest}).encode())
res = r["result"]; jwt = res["jwt"]; buckets = res.get("buckets") or []
by_hash = {v["hash"]: v for v in files.values()}
completion = jwt if not buckets else None
for bucket in buckets:
    boundary = "----zip" + uuid.uuid4().hex
    body = b""
    for h in bucket:
        v = by_hash[h]
        mime = mimetypes.guess_type("x." + v["ext"])[0] or "application/octet-stream"
        body += (f"--{boundary}\r\nContent-Disposition: form-data; name=\"{h}\"; filename=\"{h}\"\r\n"
                 f"Content-Type: {mime}\r\n\r\n").encode() + base64.b64encode(v["data"]) + b"\r\n"
    body += f"--{boundary}--\r\n".encode()
    r = call("POST", "/workers/assets/upload?base64=true", body,
             f"multipart/form-data; boundary={boundary}", jwt=jwt)
    if r.get("result", {}).get("jwt"):
        jwt = r["result"]["jwt"]  # chain: each bucket returns token for next
        completion = jwt
    print("bucket uploaded", len(bucket))
assert completion, "no completion jwt"
worker = """const H={"Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://ubuntuplay.zipangile.tech; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"strict-origin-when-cross-origin","Permissions-Policy":"camera=(), microphone=(), geolocation=(), payment=()","Cross-Origin-Opener-Policy":"same-origin","Strict-Transport-Security":"max-age=31536000; includeSubDomains"};
export default { async fetch(req, env) { const r = await env.ASSETS.fetch(req); const h = new Headers(r.headers); for (const [k,v] of Object.entries(H)) h.set(k,v); if (new URL(req.url).pathname.startsWith("/_next/static/")) h.set("Cache-Control","public, max-age=31536000, immutable"); return new Response(r.body, {status:r.status, headers:h}); } };"""
metadata = {"main_module": "worker.js", "compatibility_date": "2026-12-01",
            "bindings": [{"type": "assets", "name": "ASSETS"}],
            "assets": {"jwt": completion, "config": {"html_handling": "auto-trailing-slash",
                                                      "not_found_handling": "404-page", "run_worker_first": True}}}
boundary = "----zip" + uuid.uuid4().hex
def part(field, content, filename=None, ct="application/json"):
    h = f"--{boundary}\r\nContent-Disposition: form-data; name=\"{field}\""
    if filename: h += f"; filename=\"{filename}\""
    return (h + f"\r\nContent-Type: {ct}\r\n\r\n").encode() + content + b"\r\n"
body = part("metadata", json.dumps(metadata).encode()) + \
       part("worker.js", worker.encode(), "worker.js", "application/javascript+module") + \
       f"--{boundary}--\r\n".encode()
r = call("PUT", f"/workers/scripts/{NAME}", body, f"multipart/form-data; boundary={boundary}")
print(NAME, "deployed", r.get("success"))
r = call("POST", f"/workers/scripts/{NAME}/subdomain",
         json.dumps({"enabled": True, "previews_enabled": True}).encode())
print("workers.dev enabled", r.get("success"))
