import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By

ROOT = "http://42.194.239.196/appointment"


@pytest.fixture(scope="module")
def browser():
    options = webdriver.EdgeOptions()
    options.add_argument("--disable-features=HttpsFirstBalancedMode")
    driver = webdriver.Edge(options=options)
    try:
        driver.implicitly_wait(15)
        yield driver
    finally:
        driver.quit()


def test_login_header(browser):
    print(id(browser))
    browser.get(ROOT + "/login")
    assert browser.find_element(By.CSS_SELECTOR, "h1.login-title").text == "放疗摆位预约"


def test_login_inputs(browser):
    print(id(browser))
    browser.get(ROOT + "/login")
    assert len(browser.find_elements(By.CSS_SELECTOR, "input.el-input__inner")) == 3


def test_login_button(browser):
    print(id(browser))
    browser.get(ROOT + "/login")
    assert browser.find_element(By.CSS_SELECTOR, ".login-button").text.strip() == "登 录"


def test_public_tv_screen(browser):
    print(id(browser))
    browser.get(ROOT + "/tv")
    assert browser.find_element(By.CSS_SELECTOR, "h1.hospital-title").text == "今日放疗摆位预约结果"
