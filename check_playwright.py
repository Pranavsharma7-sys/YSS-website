from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        # Capture console logs
        def handle_console(msg):
            print(f"BROWSER CONSOLE LOG: {msg.type}: {msg.text}")
            
        page.on("console", handle_console)
        
        print("Navigating to http://localhost:8000/index.html...")
        page.goto("http://localhost:8000/index.html")
        
        # Wait for the grid to populate
        page.wait_for_timeout(3000)
        
        print("\nPORTFOLIO GRID INNER HTML:")
        try:
            grid = page.locator("#portfolioGrid")
            if grid.count() > 0:
                print(grid.inner_html()[:1000])
            else:
                print("Grid not found!")
        except Exception as e:
            print(f"Error finding grid: {e}")
            
        browser.close()

if __name__ == "__main__":
    run()
