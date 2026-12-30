import getpass
import os

import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

ROOT = "http://42.194.239.196/appointment"
NAME = "0868罗梓荣"
SUFFIX = "0868"
NOTE = "期末考核" + SUFFIX


@pytest.fixture(scope="module")
def browser():
    options = webdriver.EdgeOptions()
    options.page_load_strategy = "none"
    options.add_argument("--disable-features=HttpsFirstBalancedMode")
    options.add_argument("--window-size=1440,960")
    # 可选：复用已打开且未登录的本地测试窗口。
    if address := os.getenv("QA_EDGE_ADDRESS"):
        assert address.split(":")[0] in ("localhost", "127.0.0.1")
        options.debugger_address = address
    driver = webdriver.Edge(options=options)
    try:
        yield driver
    finally:
        driver.quit()


def test_modify_appointment(browser):
    wait = WebDriverWait(browser, 150)

    def clickable(css):
        return wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR, css)))

    def find_appointment():
        # 桌面和移动版同时存在，限定桌面筛选区。
        field = clickable("input.filter-input[placeholder='输入患者姓名搜索']")
        field.clear()
        field.send_keys(SUFFIX)
        wait.until(EC.element_to_be_clickable(
            (By.XPATH, "//button[contains(@class,'btn-primary') and normalize-space(.)='查询']")
        )).click()

        def unique_row(driver):
            rows = driver.find_elements(By.XPATH, f"//tbody/tr[td[normalize-space(.)='{NAME}']]")
            matches = [row for row in rows if row.is_displayed()]
            assert len(matches) <= 1, "存在同名预约，停止操作"
            return matches[0] if matches else False

        return wait.until(unique_row, "未找到本人预约，请检查日期范围和姓名")

    browser.get(ROOT + "/login")
    fields = WebDriverWait(browser, 600).until(lambda d: d.find_elements(By.CSS_SELECTOR, "input.el-input__inner"))
    assert len(fields) == 3
    fields[0].send_keys(os.getenv("DOCTOR_USER", "20256030868"))
    fields[1].send_keys(getpass.getpass("请输入课堂账号密码："))
    # 无显示器时可指定临时路径，供本人查看验证码。
    if path := os.getenv("CAPTCHA_IMAGE"):
        image = clickable(".captcha-image")
        previous = image.get_attribute("src")
        image.click()
        wait.until(lambda d: image.get_attribute("src") != previous and
                   d.execute_script("return arguments[0].naturalWidth > 0", image))
        browser.execute_script(
            "arguments[0].style.cssText='position:fixed;top:60px;left:80px;"
            "width:640px;height:240px;max-width:none;object-fit:contain;z-index:10000'", image
        )
        try:
            assert image.screenshot(path)
        finally:
            browser.execute_script("arguments[0].removeAttribute('style')", image)
    fields[2].send_keys(input("请看着浏览器输入验证码后回车：").strip())
    clickable(".login-button").click()
    wait.until(EC.visibility_of_element_located(
        (By.XPATH, "//button[contains(.,'新增预约')]")
    ))

    target = find_appointment()
    target.find_element(By.CSS_SELECTOR, ".edit-action").click()
    wait.until(EC.text_to_be_present_in_element(
        (By.CSS_SELECTOR, ".el-dialog__title"), "编辑预约"
    ))
    memo = clickable(".el-dialog textarea")
    patient = clickable(".el-dialog input[placeholder='输入患者姓名']")
    assert patient.get_attribute("value") == NAME
    assert not memo.get_attribute("value"), "原备注非空，停止覆盖"
    memo.send_keys(NOTE)
    clickable(".el-dialog button.el-button--primary").click()
    wait.until(EC.invisibility_of_element(memo))

    old_page = browser.find_element(By.TAG_NAME, "html")
    browser.refresh()
    wait.until(EC.staleness_of(old_page))
    saved = find_appointment()
    actual = saved.find_element(By.CSS_SELECTOR, ".remark-cell").text.strip()
    assert actual == NOTE, f"保存后备注为 {actual!r}"
