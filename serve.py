import os, http.server, socketserver

PORT = int(os.environ.get('PORT', 5500))
Handler = http.server.SimpleHTTPRequestHandler
Handler.extensions_map.update({'.mov': 'video/mp4', '.MP4': 'video/mp4'})
with socketserver.TCPServer(('', PORT), Handler) as httpd:
    print(f'Serving on port {PORT}')
    httpd.serve_forever()
