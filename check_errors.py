from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

options = Options()
# options.add_argument('--headless')
# options.add_argument('--no-sandbox')
# options.add_argument('--disable-gpu')
# options.add_argument('--disable-dev-shm-usage')
options.set_capability('goog:loggingPrefs', {'browser': 'ALL'})

driver = webdriver.Chrome(options=options)
driver.get("http://localhost:8000/index.html")

time.sleep(3)

print("BROWSER CONSOLE LOGS:")
for log in driver.get_log('browser'):
    print(log)

print("\nPORTFOLIO GRID INNER HTML:")
try:
    grid = driver.find_element(By.ID, 'portfolioGrid')
    print(grid.get_attribute('innerHTML')[:1000])
except Exception as e:
    print(f"Error finding grid: {e}")

driver.quit()
