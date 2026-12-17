from playwright.sync_api import sync_playwright
from pathlib import Path
import mimetypes
p=Path('/tmp/b20')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  f=p/(r.request.url.split('deck.test/')[1].split('?')[0] or 'index.html');r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream') if f.is_file() else r.abort()
 page.route('https://deck.test/**',route);page.set_content(__import__('re').sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (p/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',__import__('re').sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+ (p/m[1]).read_text()+'</style>',(p/'index.html').read_text())).replace('<head>','<head><script>Object.defineProperty(window,"localStorage",{value:{getItem:()=>null,setItem:()=>{}}});crypto.randomUUID=()=>String(Math.random());</script>'));page.wait_for_timeout(300);print('home',page.locator('.stack').count(),errors);page.screenshot(path='/tmp/home20.png');page.click('#add');page.fill('#quick','Faire les courses');page.click('#submit');page.wait_for_timeout(1300);print('created',page.locator('.pile-count').all_text_contents(),errors);page.locator('.stack').first.click();page.wait_for_timeout(650);page.locator('[data-card]').first.click();page.screenshot(path='/tmp/card20.png');page.click('#done');page.wait_for_timeout(1800);print('completed',page.locator('#main').inner_text()[:200],errors);assert not errors;b.close()
