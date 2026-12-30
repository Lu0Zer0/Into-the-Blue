import getpass
import os

import pytest
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium import webdriver
from selenium.webdriver.common.by import By

ROOT = "http://42.194.239.196/appointment"


@pytest.fixture(scope="module")
def browser():
    options = webdriver.EdgeOptions()
    options.add_argument("--disable-features=HttpsFirstBalancedMode")
    driver = webdriver.Edge(options=options)
    try:
        driver.implicitly_wait(0)
        yield driver
    finally:
        driver.quit()


def test_modify_appointment(browser):
    wait = WebDriverWait(browser, 20)
    name = "0868罗梓荣"
    note = "期末考核0868"
    row = f"//tr[td[normalize-space(.)='{name}']]"

    def clickable(xpath):
        return wait.until(EC.element_to_be_clickable((By.XPATH, xpath)))

    def search():
        field = clickable("//input[contains(@placeholder,'患者姓名') or "
                          "ancestor::*[contains(@class,'el-form-item')][label[contains(.,'患者姓名')]]]")
        field.clear()
        field.send_keys("0868")
        clickable("//button[normalize-space(.)='查询']").click()
        wait.until(EC.invisibility_of_element_located((By.CSS_SELECTOR, ".el-loading-mask")))

    def unique_row(driver):
        matches = [r for r in driver.find_elements(By.XPATH, row) if r.is_displayed()]
        if len(matches) > 1:
            pytest.fail("同名记录不唯一，停止操作")
        return matches[0] if matches else False

    browser.get(ROOT + "/login")
    fields = wait.until(lambda d: d.find_elements(By.CSS_SELECTOR, "input.el-input__inner")
                        if len(d.find_elements(By.CSS_SELECTOR, "input.el-input__inner")) == 3 else False)
    fields[0].send_keys(os.getenv("DOCTOR_USER", "12345605"))
    fields[1].send_keys(getpass.getpass("请输入课堂账号密码："))
    fields[2].send_keys(input("请看着浏览器输入验证码后回车：").strip())
    wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR, ".login-button"))).click()
    clickable("//button[contains(.,'新增预约')]")
    search()
    target = wait.until(unique_row)
    target.find_element(By.XPATH, ".//*[self::button or self::a][normalize-space(.)='编辑']").click()
    dialog = "//div[contains(@class,'el-dialog') and .//*[normalize-space(.)='编辑预约']]"
    memo = clickable(dialog + "//textarea | " + dialog + "//label[contains(.,'备注')]/..//input")
    assert not memo.get_attribute("value"), "原备注非空，停止覆盖"
    memo.send_keys(note)
    clickable(dialog + "//button[normalize-space(.)='保存']").click()
    wait.until(EC.invisibility_of_element(memo))
    browser.refresh()
    search()
    saved = wait.until(unique_row)
    assert note in [cell.text.strip() for cell in saved.find_elements(By.TAG_NAME, "td")]
