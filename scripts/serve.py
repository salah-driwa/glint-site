"""Serves the site locally without caching, so a rebuild shows on the next reload."""

import functools
import http.server
import pathlib


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".wasm": "application/wasm",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


root = pathlib.Path(__file__).resolve().parent.parent
print("http://127.0.0.1:8788/", flush=True)
http.server.ThreadingHTTPServer(("127.0.0.1", 8788), functools.partial(Handler, directory=root)).serve_forever()
