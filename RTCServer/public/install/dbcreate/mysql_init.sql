SET AUTOCOMMIT=1;
INSERT INTO Users_Ro (TypeID, TypeName, ParentID, Description, ItemIndex, CreatorID, CreatorName) VALUES ('000001', 'Finance Department', '000000', NULL, '0', '1', 'admin');

INSERT INTO Users_ID (UppeID, UserID, UserName, UserPaws, FcName, Age, Jod, Tel1, Tel2, Address, Say, UserIco, UserIcoLine, School, Effigy, Constellation, remark, Sequence, binding, LoginTime, UserState, NetworkIP, LocalIP, Mac, Registration_Id, PlatForm, ManuFacturer, LocalIPList, MacList, IsVerify, IsManager, Fav_FormVesr, Col_FormVesr, CreatorID, CreatorName) VALUES ('000001', '1', 'admin', '', 'admin', '', NULL, '', '', '', '', 1, 0, '', '', '', '', 0, 1, NULL, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1, 1, 0, 0, '1', 'admin');
INSERT INTO Users_ID (UppeID, UserID, UserName, UserPaws, FcName, Age, Jod, Tel1, Tel2, Address, Say, UserIco, UserIcoLine, School, Effigy, Constellation, remark, Sequence, binding, LoginTime, UserState, NetworkIP, LocalIP, Mac, Registration_Id, PlatForm, ManuFacturer, LocalIPList, MacList, IsVerify, IsManager, Fav_FormVesr, Col_FormVesr, CreatorID, CreatorName) VALUES ('000001', '2', 'zhoulin', '', 'zhoulin', '20', NULL, '', '', '', '', 2, 0, '', '', '', '', 0, 1, NULL, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1, 0, 0, 0, '1', 'admin');

INSERT INTO Users_Pic (UserID, pic, Sfile) VALUES ('1', 3, 0);
INSERT INTO Users_Pic (UserID, pic, Sfile) VALUES ('2', 1, 0);

INSERT INTO Role (ID, RoleName, Description, Permissions, Plug, PtpSize, PtpType, PubSize, PubType, ClotSize, ClotType, UsersSize, UsersType, DepartmentPermission, Department, SmsCount, DefaultRole, CreatorID, CreatorName) VALUES (1, 'Staff', 'Staff', ',0,2,3,4,5,6,7,9,10,11,12,14,16,17,18,22,24,25', NULL, 500, '*', 500, '*', 500, '*', 500, '*', 0, NULL, 100, 1, '1', 'admin');
INSERT INTO Role (ID, RoleName, Description, Permissions, Plug, PtpSize, PtpType, PubSize, PubType, ClotSize, ClotType, UsersSize, UsersType, DepartmentPermission, Department, SmsCount, DefaultRole, CreatorID, CreatorName) VALUES (2, 'Leadership', 'Leadership', ',0,1,2,3,4,5,6,7,9,10,11,12,14,16,17,18,22,24', NULL, 500, '*', 500, '*', 500, '*', 500, '*', 0, NULL, 500, 0, '1', 'admin');
INSERT INTO Role (ID, RoleName, Description, Permissions, Plug, PtpSize, PtpType, PubSize, PubType, ClotSize, ClotType, UsersSize, UsersType, DepartmentPermission, Department, SmsCount, DefaultRole, CreatorID, CreatorName) VALUES (3, 'Administrator', 'Administrator', ',0,1,2,3,4,5,6,7,9,10,11,12,14,16,17,18,21,22,24', NULL, 500, '*', 500, '*', 500, '*', 1000, '*', 0, NULL, 1000, 0, '1', 'admin');

INSERT INTO Users_Role (UserID, RoleID) VALUES ('1', 2);
INSERT INTO Users_Role (UserID, RoleID) VALUES ('2', 2);
INSERT INTO Users_Role (UserID, RoleID) VALUES ('1', 3);
INSERT INTO Users_Role (UserID, RoleID) VALUES ('2', 3);

INSERT INTO PtpFolder (PtpFolderID, MyID, UsName, ParentID, ToDate, ToTime, To_Type, CreatorID, CreatorName) VALUES (1, '1', 'RTC', '0', '2026-01-08 20:46:00', '2026-01-08 20:46:00', 3, '1', 'admin');
INSERT INTO PtpFolder (PtpFolderID, MyID, UsName, ParentID, ToDate, ToTime, To_Type, CreatorID, CreatorName) VALUES (2, '2', 'RTC', '0', '2026-01-08 20:46:00', '2026-01-08 20:46:00', 3, '2', 'zhoulin');

INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (1, 'RoamingMessageUrl', '10', '600', '1000', '1', 'http://[ServerIp]:98/addin/msg_list.html?loginname=[UserName]&chater=[SelUserName]&Token=[Token]', 'RTC_RoamingMessageUrl', '消息漫游', NULL, NULL, 1, 0, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (2, 'PushMessageUrl', '11', '600', '1000', '1', 'http://[ServerIp]:98/addin/push.php', 'RTC_PushMessageUrl', '消息推送', NULL, NULL, 1, 1, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (20, 'Meeting', '12', '600', '1000', '1', '', 'RTC_Meeting', '实时音视频', 'https://meeting.rtcim.com', '', 1, 2, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (18, 'SMS_List', '2', '625', '1080', '1', 'http://[ServerIp]:98/addin/sms_list.html?loginname=[UserName]&password=[PassWord]', 'RTC_SMS_List', '短信', '', 'http://[ServerIp]:98/static/addin/sms.ico', 1, 3, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (17, 'Board', '2', '625', '1080', '1', 'http://[ServerIp]:98/addin/board_list.html?loginname=[UserName]&password=[PassWord]', 'RTC_Board', '公告', '', 'http://[ServerIp]:98/static/addin/notice.ico', 1, 4, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (8, 'OfficeOnlineServer', '2', '600', '800', '2', 'http://[ServerIp]:98/cloud/include/onlinefile.html?loginname=[UserName]&password=[PassWord]', 'RTC_OfficeOnlineServer', '需要部署在线文档服务器，参数那里填(在线文档服务器的服务器网址,触点通RTC服务器网址).考虑到网速,强烈建议内网部署在线文档服务器.', 'http://127.0.0.1,http://127.0.0.1:98', 'http://[ServerIp]:98/static/addin/onlinefile.ico', 1, 7, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (16, 'Online_Service', '2', '868', '1440', '1', 'http://[ServerIp]:97/?loginname=[UserName]&password=[PassWord]', 'online_service', '将客服代码复制到网站上，即可实现网站用户与公司指定的客服人员沟通.', '', 'http://[ServerIp]:98/static/addin/livechat.ico', 1, 6, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (21, 'CloudDisk', '2', '868', '1440', '2', 'http://[ServerIp]:98/cloud/include/yunpan.html?loginname=[UserName]&password=[PassWord]', 'RTC_PC_CloudDisk', '云盘', '', 'http://[ServerIp]:98/static/addin/pan.gif', 1, 5, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (5, 'MiniPage', '2', '600', '800', '1', 'http://www.haoqiniao.cn/', 'RTC_MiniPage', '迷你网页', '', 'http://[ServerIp]:98/static/addin/Corp.ico', 1, 8, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (19, 'phone_CloudDisk', '7', '600', '800', '3', '', '云盘', '云盘', '', 'http://[ServerIp]:98/static/addin/head2.png', 1, 9, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (22, 'phone_NetDisk', '7', '600', '800', '3', '', '好奇云', '好奇云', '', 'http://[ServerIp]:98/static/addin/cloud.png', 1, 10, 0);
INSERT INTO Plug (Plug_ID, Plug_Name, Plug_Site, Plug_Height, Plug_Width, Plug_TargetType, Plug_Target, Plug_DisplayName, Plug_Desc, Plug_Param, Plug_Image, Plug_Enabled, Plug_Index, Plug_Bie) VALUES (9, 'phone_OfficeOnlineServer', '7', '600', '800', '3', 'http://[ServerIp]:98/cloud/include/onlinefile.html?loginname=[UserName]&Token=[Token]', '在线文档', '需要部署在线文档服务器，参数那里填(在线文档服务器的服务器网址,触点通RTC服务器网址).考虑到网速,强烈建议内网部署在线文档服务器.', 'http://127.0.0.1,http://127.0.0.1:98', 'http://[ServerIp]:98/static/addin/onlinefile.png', 1, 11, 0);


INSERT INTO OtherForm (ID, Paws, SUpDate, WebName, WebUrl, WebRun, Logo, OneRun, RuDate, RuDate1, RuDate2, RuDate3, LastRun, UpDateTime, UserApply, IPAddress, User_ID, WebCode, welcome) VALUES (1, '', NULL, '好奇鸟RTC', '/', 0, 3, 'BFVgDN4x5j0=', 'aInYhh4R1tY=', 'aInYhh4R1tY=', '9vR6az1y120=', 'aInYhh4R1tY=', 'iWBdyIuv2VqCEbk3Ixxe/Q==', NULL, 1, '127.0.0.1:99', '', '', '您好!有什么需要帮忙吗?');

INSERT INTO KefuConfig (IPAddress, User_ID, WebCode, welcome) VALUES (NULL, NULL, NULL, '您好!有什么需要帮忙吗?');


INSERT INTO jod (ID, TypeName) VALUES (1, '总经理');
INSERT INTO jod (ID, TypeName) VALUES (2, '部门经理');
INSERT INTO jod (ID, TypeName) VALUES (3, '部门副经理');
INSERT INTO jod (ID, TypeName) VALUES (4, '主任');
INSERT INTO jod (ID, TypeName) VALUES (5, '员工');
INSERT INTO jod (ID, TypeName) VALUES (6, '习惯员工');


INSERT INTO Heat_Form (UserID, Type, LoCoun, FcName) VALUES ('Clot001', 2, '02', '内部测试(20)');


INSERT INTO FontForm1 (ID, FontName, FontSize, FontColro, Bold, Underline, Italic) VALUES (1, '宋体', 10, '8388863', 0, 0, 0);
INSERT INTO FontForm1 (ID, FontName, FontSize, FontColro, Bold, Underline, Italic) VALUES (2, '宋体', 10, '8388863', 0, 0, 0);



INSERT INTO FontForm (ID, FontName, FontSize, FontColro, Bold, Underline, Italic) VALUES (1, '宋体', 10, '8388863', 0, 0, 0);
INSERT INTO FontForm (ID, FontName, FontSize, FontColro, Bold, Underline, Italic) VALUES (2, '宋体', 10, '8388863', 0, 0, 0);



INSERT INTO Col_Ro (TypeID, TypeName, ToDate, ToTime, MyID) VALUES (1, 'RTC', '2026-01-08 20:46:00', '2026-01-08 20:46:00', '1');
INSERT INTO Col_Ro (TypeID, TypeName, ToDate, ToTime, MyID) VALUES (2, 'RTC', '2026-01-08 20:46:00', '2026-01-08 20:46:00', '2');


INSERT INTO Clot_Ro (TypeID, TypeName, Remark, To_Date, Sender, UserState, Disk_Space, IsPublic, OwnerID, ItemIndex, CreatorID, CreatorName) VALUES ('Clot000002', 'RTC Light office', 'RTC Light office', '2026-01-08 20:46:00', 0, 1, '1024', 0, '1', '0', '1', 'admin');

INSERT INTO Clot_Pic (ClotID, ClotInfo, pic, Sfile) VALUES ('Clot000002', 0, 0, 0);

INSERT INTO Clot_Form (UpperID, UserID, IsAdmin, remark) VALUES ('Clot000002', '2', 1, 'zhoulin');
INSERT INTO Clot_Form (UpperID, UserID, IsAdmin, remark) VALUES ('Clot000002', '1', 1, 'admin');


INSERT INTO lv_chater_theme (TypeID, GroupId, TypeName, Description, Status, Ord, CreateTime) VALUES (7, 0, '咨询', '咨询', 1, 1000, '2026-01-08 20:46:00');
INSERT INTO lv_chater_theme (TypeID, GroupId, TypeName, Description, Status, Ord, CreateTime) VALUES (8, 0, '投诉', '投诉', 1, 1000, '2026-01-08 20:46:00');



INSERT INTO lv_user_ro (TypeName, Description, Status, Ord) VALUES ('潜在客户', '', 1, 1000);
INSERT INTO lv_user_ro (TypeName, Description, Status, Ord) VALUES ('日常客户', '', 1, 1000);
INSERT INTO lv_user_ro (TypeName, Description, Status, Ord) VALUES ('VIP用户', '', 1, 1000);
INSERT INTO lv_user_ro (TypeName, Description, Status, Ord) VALUES ('合作伙伴', '', 1, 1000);
INSERT INTO lv_user_ro (TypeName, Description, Status, Ord) VALUES ('失效客户', '', 1, 1000);



INSERT INTO Col_Ro (TypeID, TypeName, ToDate, ToTime, MyID) VALUES (3, '默认', '2026-01-08 20:46:00','2026-01-08 20:46:00', 'Public');

INSERT INTO Col_Form (UpperID, Title, NContent, UsName, UsID, TypeS, MyID) VALUES (3, 'Welcome to visit our website', '%u6B22%u8FCE%u8BBF%u95EE%u6211%u4EEC%u7684%u7F51%u7AD9%uFF0C%u6709%u4EC0%u4E48%u53EF%u4EE5%u5E2E%u52A9%u60A8%u5417%3F', NULL, '2', '', 'Public');



INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('RTCServer_IP', 'http://127.0.0.1:98', 'SysConfig', '', '', 0, 0, '', 0, 1);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('Jump_RTCServer_IP', 'http://127.0.0.1:98', 'SysConfig', '', '', 0, 0, '', 0, 71);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('RTC_DATADIR', '', 'SysConfig', '', '', 0, 0, '', 0, 2);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('RTC_CONSOLE', 'd:/RTCServer/Web/Data', 'SysConfig', '', '', 0, 0, '', 0, 3);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('LOG_LEVEL', '0', 'SysConfig', '', '', 0, 0, '', 0, 4);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('LOGIN_ERROR_COUNT', '', 'SysConfig', '', '', 0, 0, '', 0, 5);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('EXPORT_USER_FIELD', 'UserName@@@FcName@@@UserIco@@@Effigy@@@Tel1@@@Jod@@@UserPaws', 'SysConfig', '', '', 0, 0, '', 0, 6);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('ACCESS_TOKE', '23456', 'SysConfig', '', '', 0, 0, '', 0, 7);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('ApiReturnType', 'JSO', 'SysConfig', '', '', 0, 0, '', 0, 8);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('BackOnlineMinute', '5', 'SysConfig', '', '', 0, 0, '', 0, 9);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('UserApply', '1', 'SysConfig', '', '', 0, 0, '', 0, 10);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SMS_PUSH', '0', 'SysConfig', '', '', 0, 0, '', 0, 11);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SmtpServer', 'smtp.163.com', 'SysConfig', '', '', 0, 0, '', 0, 12);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SmtpPort', '25', 'SysConfig', '', '', 0, 0, '', 0, 13);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SmtpAccount', 'qiyeim@163.com', 'SysConfig', '', '', 0, 0, '', 0, 14);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SmtpPassword', '8763250', 'SysConfig', '', '', 0, 0, '', 0, 15);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('EMAIL_PUSH', '1', 'SysConfig', '', '', 0, 0, '', 0, 16);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SMS_URL', '', 'SysConfig', '', '', 0, 0, '', 0, 17);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('LiveChat', '1', 'SysConfig', '', '', 0, 0, '', 0, 18);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('OpenPlatForm', '0', 'SysConfig', '', '', 0, 0, '', 0, 19);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('EnableKeyWord', '1', 'SysConfig', '', '', 0, 0, '', 0, 20);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('CustomerServiceMode', '0', 'SysConfig', '', '', 0, 0, '', 0, 46);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('VerifyUserDevice', '1', 'SysConfig', '', '', 0, 0, '', 0, 21);

INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('ipaddress', 'http://127.0.0.1:97', 'LivechatConfig', '', '', 0, 0, '', 0, 22);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('waitTime', '60', 'LivechatConfig', '', '', 0, 0, '', 0, 23);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('intervalTime', '45', 'LivechatConfig', '', '', 0, 0, '', 0, 24);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('welcomeText', '您好,请问有什么可以帮助您?', 'LivechatConfig', '', '', 0, 0, '', 0, 25);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('welcomeType', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 63);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('websiteType', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 64);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('chaterDistribution', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 65);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('oldVisitorType', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 66);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('oldVisitorTime', '60', 'LivechatConfig', '', '', 0, 0, '', 0, 67);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('switchType', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 26);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('rejectType', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 27);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weixinType', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 70);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('cdnType', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 72);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('cdnLink', 'cdn.qiyeim.com', 'LivechatConfig', '', '', 0, 0, '', 0, 73);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('dialogType', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 74);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('GuestSession', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 75);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('clearHistoryTime', '12', 'LivechatConfig', '', '', 0, 0, '', 0, 76);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('ChatGPTTransferType', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 77);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('ChatGPTAutoTransferType', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 78);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('ChatGPTAutoTransferTime', '3', 'LivechatConfig', '', '', 0, 0, '', 0, 79);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('InquiryBox', '1', 'SysConfig', '', '', 0, 0, '', 0, 80);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('beatTime', '1', 'LivechatConfig', '', '', 0, 0, '', 0, 81);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('Jump_Domain', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 82);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('chaterMode', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 28);

INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('tokenexpiredtime', '1558517490', 'PushConfig', '', '', 0, 0, '', 0, 29);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('accesstoken', 'CFzlFvjoM11a76HkhtKKSkhCplrT3sYU7sbBnt2AxaJF1xysnDoLyuec8rRF848mDqOZMjQWTVeIMT2ruk2ofg==', 'PushConfig', '', '', 0, 0, '', 0, 30);

INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('P2PThreshold', '0', 'BigAntClientExt', '', '', 0, 0, '', 0, 31);

INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SyncPushTargetType', '0', 'AntServerExConfig', '', '', 0, 0, '', 0, 32);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SyncPushLog', '0', 'AntServerExConfig', '', '', 0, 0, '', 0, 33);

INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('AntServerFlag', '0', 'AntServerConfig', '', '', 0, 0, '', 0, 34);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('ServerFlagEx', '0', 'AntServerConfig', '', '', 0, 0, '', 0, 35);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('MsgLife', '0', 'AntServerConfig', '', '', 0, 0, '', 0, 36);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('AutoClear', '0', 'AntServerConfig', '', '', 0, 0, '', 0, 37);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('AutoAway', '0', 'AntServerConfig', '', '', 0, 0, '', 0, 38);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('AutoAwayTime', '0', 'AntServerConfig', '', '', 0, 0, '', 0, 39);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('IOSPush', '0', 'AntServerConfig', '', '', 0, 0, '', 0, 40);

INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('SyncPushTarget', '', 'AntAuthenConfig', '', '', 0, 0, '', 0, 41);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('Type', '0', 'AntAuthenConfig', '', '', 0, 0, '', 0, 42);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('Target', '', 'AntAuthenConfig', '', '', 0, 0, '', 0, 43);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('TargetReturn', 'JSO', 'AntAuthenConfig', '', '', 0, 0, '', 0, 44);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('domain', '', 'AntAuthenConfig', '', '', 0, 0, '', 0, 45);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('switchAd', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 51);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('adlink', '', 'LivechatConfig', '', '', 0, 0, '', 0, 52);

INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('switchWeChat', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 53);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_domain', '', 'LivechatConfig', '', '', 0, 0, '', 0, 54);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_appid', '', 'LivechatConfig', '', '', 0, 0, '', 0, 55);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_sercet', '', 'LivechatConfig', '', '', 0, 0, '', 0, 56);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_token', '', 'LivechatConfig', '', '', 0, 0, '', 0, 57);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_moban_id', '', 'LivechatConfig', '', '', 0, 0, '', 0, 58);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_subscribe', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 69);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_subscribe_id', '', 'LivechatConfig', '', '', 0, 0, '', 0, 59);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_subscribe_id2', '', 'LivechatConfig', '', '', 0, 0, '', 0, 68);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_Mode', '0', 'LivechatConfig', '', '', 0, 0, '', 0, 60);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_customer_service_link', '', 'LivechatConfig', '', '', 0, 0, '', 0, 61);
INSERT INTO Tab_Config (Col_Name, Col_Data, Col_Genre, col_AntServer, col_LoginName, col_HsItemID, col_HsItemType, Col_PackageName, Col_Disabled, Col_ID) VALUES ('weChat_wechat_customer_service_link', '', 'LivechatConfig', '', '', 0, 0, '', 0, 62);

INSERT INTO UpDateForm (ID, Users_RoVesr, Users_IDVesr, Clot_RoVesr, Clot_FormVesr, ClotFile_Vesr, SecInfoVesr, Tel_FormVesr, PtpFile_Vesr, PtpFolder_Vesr, PtpForm_Vesr, LeaveFile_Vesr, NewGo_Vesr, NewRo_Vesr, MyTel_RoVesr, MyTel_FormVesr, Plug_Vesr) VALUES (1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
SET AUTOCOMMIT=0;