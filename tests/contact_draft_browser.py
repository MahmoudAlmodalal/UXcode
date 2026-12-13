"""Contact flow smoke test. Run against a local Vite preview with Chromium."""
import asyncio
import os
from urllib.parse import parse_qs, urlparse

from playwright.async_api import async_playwright, expect

URL = os.environ.get("UXCODE_TEST_URL", "http://127.0.0.1:4173/")


async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_PATH"), args=["--no-sandbox"]
        )
        for width in (390, 1440):
            page = await browser.new_page(viewport={"width": width, "height": 900})
            async def only_preview(route):
                if urlparse(route.request.url).netloc == urlparse(URL).netloc:
                    await route.continue_()
                else:
                    await route.abort()
            await page.route("**/*", only_preview)
            await page.goto(URL + "#contact")
            name = page.get_by_label("Full Name")
            await name.fill("   ")
            await page.get_by_label("Email Address").fill("visitor+test@example.org")
            await page.get_by_label("Interested In").select_option("consulting")
            await page.get_by_label("Message", exact=True).fill("Design & UX?")
            prepare = page.get_by_role("button", name="Prepare email draft")
            await prepare.click()
            await expect(page.get_by_role("alert")).to_be_visible()
            await name.fill("Test Visitor")
            await prepare.click()
            draft = page.get_by_role("link", name="Open email draft")
            await expect(draft).to_be_visible()
            uri = urlparse(await draft.get_attribute("href"))
            assert uri.scheme == "mailto" and uri.path
            data = parse_qs(uri.query)
            assert data["subject"] == ["UXCode project enquiry"]
            assert "visitor+test@example.org" in data["body"][0]
            assert "Service: Consulting" in data["body"][0]
            assert "Design & UX?" in data["body"][0]
            assert await name.input_value() == "Test Visitor"
            await page.get_by_label("Message", exact=True).fill("Updated message")
            await expect(draft).to_have_count(0)
            print(f"{width}px: validation, draft contents and stale link check passed")
            await page.close()
        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
