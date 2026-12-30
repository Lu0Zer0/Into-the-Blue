# 放疗摆位预约系统考核 · 罗梓荣 20256030868

01–03 分别为登录与权限、医生预约、物理师排班。第 1、2 题使用各自提供的 11 列模板，第 3 题沿用同一格式。实际结果列标注已验证结果及受限项目。本人测试姓名为 0868罗梓荣。物理师端使用授权的 physicist2 账号。

04–06 分别为修改预约、业务断言、浏览器复用。安装 Edge 和匹配的驱动，运行 python -m pip install selenium pytest。在各题目录用下列命令运行并截取实际结果。

```
python -m pytest -v -s "20256030868+罗梓荣+test_modify_appointment.py"
python -m pytest -v -s "20256030868+罗梓荣+test_assert_business.py"
python -m pytest -v -s "20256030868+罗梓荣+test_fixture_reuse.py"
```

第 4 题仅在授权的课堂测试环境运行。先用本人账号创建唯一的 0868罗梓荣 预约，备注留空。脚本默认使用工号 20256030868，可通过 DOCTOR_USER 更换。按提示输入密码与图形验证码，保存后会写入期末考核0868。题面地址使用明文 HTTP，请勿使用真实医疗数据。
