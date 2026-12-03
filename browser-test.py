from playwright.sync_api import sync_playwright
import json, time
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server'])
 ctx=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2)
 page=ctx.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://127.0.0.1:8765/',wait_until='load',timeout=10000)
 print('initial',page.title(),page.url)
 page.wait_for_selector('#jobSelect option',timeout=5000,state='attached')
 page.evaluate("localStorage.clear(); localStorage.setItem('shift-v1',JSON.stringify({version:1,active:null,rate:25,shifts:[{id:'old',start:Date.now()-86400000*2,end:Date.now()-86400000*2+28800000,breakMs:1800000,note:'Migration test'}]}))")
 page.reload();page.wait_for_selector('#recent .record'); assert page.locator('#recent').inner_text().find('7h 30m')>=0
 page.locator('#clock').click();assert page.locator('#status').inner_text()=='CLOCKED IN';page.reload();page.wait_for_function("document.querySelector('#status').textContent==='CLOCKED IN'")
 page.locator('#break').click();assert page.locator('#status').inner_text()=='ON BREAK';page.locator('#break').click();page.wait_for_timeout(1100);page.locator('#clock').click();assert page.locator('#status').inner_text()=='OFF THE CLOCK'
 page.locator('nav [data-nav=work]').click();page.locator('#jobName').fill('Landscaping');page.locator('#jobRate').fill('30');page.locator('#jobForm button').click();assert 'Landscaping' in page.locator('#jobs').inner_text()
 page.locator('nav [data-nav=calendar]').click();page.locator('#add').click();page.locator('#start').fill('2026-11-20T08:00');page.locator('#end').fill('2026-11-20T17:00');page.locator('#deduct').fill('30');page.locator('#editJob').select_option(label='Landscaping');page.locator('#form button[type=submit]').click();assert not page.locator('#editor').is_visible();page.locator('[data-period=all]').click();assert '8h 30m' in page.locator('#rows').inner_text()
 page.locator('nav [data-nav=earnings]').click();page.locator('#from').fill('2026-11-20');page.locator('#through').fill('2026-11-20');assert page.locator('#gross').inner_text()=='$255.00';page.locator('#received').fill('240');assert page.locator('#difference').inner_text()=='-$15.00';page.screenshot(path='SHIFT-v02-earnings.png',full_page=True)
 page.locator('nav [data-nav=identity]').click();page.locator('#name').fill('Nik');page.locator('#theme').select_option('light');page.locator('#saveProfile').click();assert page.locator('html').get_attribute('data-theme')=='light';page.locator('#theme').select_option('dark');page.locator('#saveProfile').click()
 page.locator('nav [data-nav=clock]').click();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');page.screenshot(path='SHIFT-v02-preview.png',full_page=True)
 page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('navigator.serviceWorker.controller!==null',timeout=8000);ctx.set_offline(True);page.reload(wait_until='load');page.wait_for_selector('#recent .record',timeout=5000);assert page.locator('#jobSelect option').count()==2
 assert not errors,errors
 print('PASS: migration, clock/break/reload, jobs, manual entry, earnings, paycheck comparison, themes, responsive width, offline reload; no page errors')
 browser.close()
