#!/bin/bash
# 每次启动前同步 ai课件详情页
echo "[$(date '+%H:%M:%S')] 同步 ai课件详情页..."
rsync -a --delete "/Users/caolidan/Documents/曹力丹求职文档/简历/网页版本简历/详细的项目和作品介绍/ai课件/" "$(dirname "$0")/dist/ai-courseware-detail/"
echo "[$(date '+%H:%M:%S')] 同步完成"
cd "$(dirname "$0")/dist"
PORT=8765
open "http://localhost:$PORT"
python3 -c "
import http.server, socketserver

class RangeHandler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        import os, mimetypes
        if os.path.isdir(path):
            return super().send_head()
        ctype = mimetypes.guess_type(path)[0] or 'application/octet-stream'
        try:
            f = open(path, 'rb')
        except OSError:
            self.send_error(404); return None
        fs = os.fstat(f.fileno())
        size = fs.st_size
        rng = self.headers.get('Range')
        if rng:
            start, end = rng.replace('bytes=','').split('-')
            start = int(start)
            end = int(end) if end else size - 1
            length = end - start + 1
            self.send_response(206)
            self.send_header('Content-Type', ctype)
            self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
            self.send_header('Content-Length', length)
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
            self.end_headers()
            f.seek(start)
            return f
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', size)
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.end_headers()
        return f
    def log_message(self, *a): pass

with socketserver.TCPServer(('', $PORT), RangeHandler) as httpd:
    httpd.serve_forever()
"
