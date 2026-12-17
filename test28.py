from playwright.sync_api import sync_playwright
from pathlib import Path
import mimetypes
p=Path(__file__).parent
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']); page=b.new_page(viewport={'width':390,'height':844}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  f=p/(r.request.url.split('deck.test/')[1].split('?')[0] or 'index.html');r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream') if f.is_file() else r.abort()
 page.route('https://deck.test/**',route);page.set_content(__import__('re').sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (p/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',__import__('re').sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+ (p/m[1]).read_text()+'</style>',(p/'index.html').read_text())).replace('<head>','<head><script>const store={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v}});crypto.randomUUID=()=>String(Math.random());</script>'));page.wait_for_timeout(300)
 assert page.locator('.category23').count()==3,errors
 page.click('#options23'); assert page.locator('.paletteChoice28').count()==6
 for key in ['casino','ocean','ember','royal','mono','original']:
  page.locator(f'[data-palette={key}]').click();assert page.locator('body').get_attribute('data-button-palette')==key
 page.locator('[data-palette=royal]').click();page.screenshot(path='/tmp/settings28.png');page.click('#home'); assert page.locator('.category23').first.evaluate('(e)=>getComputedStyle(e).backgroundColor')=='rgb(80, 66, 142)';page.screenshot(path='/tmp/home28.png');assert page.evaluate("JSON.parse(localStorage.getItem('deck-v2-beta16')).settings.buttonPalette")=='royal';page.click('#add');assert page.locator('.create27').count()==1;assert not errors,errors;print('Six palettes, application, persistance, création : OK');b.close()
