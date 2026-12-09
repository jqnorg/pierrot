import sys, os
from playwright.sync_api import sync_playwright
jobs=[('../logo/pierrot-icon-square.svg','../logo/pierrot-icon-1024.png',1024,1024),('../logo/pierrot-icon.svg','../logo/pierrot-icon-512.png',512,512),('../logo/pierrot-icon-android-fg.svg','../logo/pierrot-adaptive-fg-432.png',432,432)]
with sync_playwright() as p:
    b=p.chromium.launch()
    for src,out,w,h in jobs:
        pg=b.new_page(viewport={'width':w,'height':h})
        pg.set_content(f'<body style="margin:0;background:transparent"><img src="file://{os.path.abspath(src)}" style="width:{w}px;height:{h}px;display:block">')
        pg.wait_for_timeout(200);pg.screenshot(path=out,omit_background=True);pg.close()
    b.close()
