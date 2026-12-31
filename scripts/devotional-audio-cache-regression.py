import asyncio, json
from pathlib import Path
from playwright.async_api import async_playwright, expect

STALE_ID = 'f09204b4-eba8-4e2e-b24f-74ffcdc4c84d'
STALE_AUDIO = STALE_ID + '/female-1793674373133.mp3'

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        for width, height in [(1280, 1800), (393, 852)]:
            context = await browser.new_context(viewport={'width': width, 'height': height})
            page = await context.new_page()
            errors, paths = [], []
            page.on('pageerror', lambda error: errors.append(str(error)))
            def request(req):
                if '/functions/v1/devotional-audio-url' in req.url:
                    paths.append(json.loads(req.post_data or '{}').get('path'))
            page.on('request', request)
            try:
                await page.goto('http://localhost:8080/devotional', wait_until='domcontentloaded')
                await expect(page.get_by_role('region', name="Listen to today's devotional", exact=True)).to_be_visible()
                cached = await page.evaluate("JSON.parse(localStorage.getItem('doxazo.offline.current'))")
                assert cached, 'live devotional must be cached'
                live_title = cached['title']
                cached.update(id=STALE_ID, title='Confess the Word in the Storm', slug='confess-the-word-in-the-storm', publish_date='2026-11-04', audio_female_url=STALE_AUDIO, audio_male_url=None)
                await page.evaluate('(d) => localStorage.setItem("doxazo.offline.current", JSON.stringify(d))', cached)
                paths.clear()
                await page.reload(wait_until='domcontentloaded')
                await expect(page.get_by_role('heading', name=live_title, exact=True)).to_be_visible()
                await expect(page.get_by_role('button', name='Play narration', exact=True)).to_be_visible()
                assert STALE_AUDIO not in paths, 'must not request cached draft audio before live content'
                print(f'PASS {width}: stale cache replaced without requesting draft audio')
                await page.evaluate('(d) => localStorage.setItem("doxazo.offline.byId", JSON.stringify({[d.id]: d}))', cached)
                await page.goto('http://localhost:8080/devotional/' + STALE_ID, wait_until='domcontentloaded')
                await expect(page.get_by_role('heading', name='No devotional for this date', exact=True)).to_be_visible()
                assert STALE_AUDIO not in paths, 'successful empty lookup must not revive draft cache'
                print(f'PASS {width}: unpublished cached detail not revived')
                assert not errors, errors
                await page.screenshot(path=str(Path(__file__).parent / f'audio-{width}.png'))
                print(f'PASS {width}: no page errors')
            except Exception:
                print(await page.locator('body').aria_snapshot())
                raise
            finally:
                await context.close()
        await browser.close()

asyncio.run(main())
