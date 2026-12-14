"""Local Chromium smoke checks; requires playwright and a running static server."""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':1280,'height':800})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto('http://127.0.0.1:8000')
    page.get_by_role('heading',name='Understand machine learning from the inside.').wait_for()
    page.get_by_role('link',name='Explore courses').click()
    assert page.locator('article').count()==36
    page.get_by_role('searchbox').fill('gradient descent')
    assert page.locator('article').count()==1
    page.get_by_role('link',name='Gradient descent').click()
    page.get_by_role('radio',name='-0.6',exact=True).check()
    page.get_by_role('button',name='Check answer').click()
    assert 'Not yet' in page.locator('form [role=status]').inner_text()
    page.get_by_role('radio',name='0.6',exact=True).check()
    page.get_by_role('button',name='Check answer').click()
    assert 'Completed' in page.locator('form [role=status]').inner_text()
    page.get_by_role('link',name='Progress',exact=True).click()
    assert page.locator('.metric').inner_text()=='1/4'
    page.reload()
    assert page.locator('.metric').inner_text()=='1/4'
    page.get_by_role('link',name='Lab',exact=True).click()
    page.get_by_role('button',name='Next step').click()
    assert 'Step 1 | weight 0.9000' in page.locator('article p').inner_text()
    page.get_by_role('button',name='Play',exact=True).click()
    page.wait_for_timeout(800)
    page.get_by_role('button',name='Pause').click()
    assert int(page.locator('article p').inner_text().split()[1])>=2
    page.get_by_role('button',name='Reset').click()
    assert 'Step 0' in page.locator('article p').inner_text()
    page.get_by_role('link',name='Account').click()
    assert page.get_by_role('button',name='Continue with Google').is_disabled()
    page.get_by_role('button',name='Switch color theme').click()
    assert page.locator('html').get_attribute('data-theme')=='light'
    page.get_by_role('link',name='Home',exact=True).click()
    page.set_viewport_size({'width':375,'height':812})
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.get_by_role('link',name='Skip to content').focus()
    page.keyboard.press('Enter')
    assert page.locator('main').evaluate('(e)=>document.activeElement===e')
    assert not errors,errors
    browser.close()
print('PASS: desktop/mobile, catalog, quiz, persisted progress, lab animation, guest auth gate, theme, skip link; no page errors')
