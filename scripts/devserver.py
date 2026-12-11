#!/usr/bin/env python3
"""Servidor local para desarrollo, sin caché nunca.
Uso: python scripts/devserver.py [puerto]  (default 8743)
"""
import sys
import http.server
import functools

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8743


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


handler = functools.partial(NoCacheHandler, directory=".")
with http.server.ThreadingHTTPServer(("", port), handler) as httpd:
    print(f"Sirviendo en http://localhost:{port} (sin caché)")
    httpd.serve_forever()
