SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------------------------------------------------------
-- Table rtcdbms.OnlineHeat
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `OnlineHeat` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `OnlineID` INT NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `IsTop` INT NULL DEFAULT 0,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.OnlineForm
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `OnlineForm` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `Authority` INT NULL DEFAULT 0,
  `OnlineID` INT NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `IsTop` INT NULL DEFAULT 0,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.OnlineFile
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `OnlineFile` (
  `OnlineID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UsName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `FilPath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `FormFileType` SMALLINT NULL DEFAULT 7,
  `Authority1` INT NULL DEFAULT 0,
  `Authority2` INT NULL DEFAULT 0,
  `Authority3` INT NULL DEFAULT 1,
  `IsTop` INT NULL DEFAULT 0,
  `FileState` INT NULL DEFAULT 1,
  PRIMARY KEY (`OnlineID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Notice_Acks
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Notice_Acks` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `IsAck1` INT NULL DEFAULT 0,
  `IsAck2` INT NULL DEFAULT 0,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.News_Ro
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `News_Ro` (
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.News_Form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `News_Form` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Motif` VARCHAR(120) CHARACTER SET 'utf8mb4' NULL,
  `NContent` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Tel` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` DATETIME(6) NULL,
  `ToType` INT NULL DEFAULT 1,
  `LookOver` SMALLINT NULL DEFAULT 0,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MyTel_Ro
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MyTel_Ro` (
  `UpperID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TypeID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TypeName` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MyTel_Form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MyTel_Form` (
  `UpperID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TelID` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL,
  `TelName` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TelIco` TINYINT UNSIGNED NULL,
  `Tel1` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Tel2` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Tel3` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Email` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Rek` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`TelID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Msg_Acks
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Msg_Acks` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `ClotID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `IsReceipt1` INT NULL DEFAULT 0,
  `IsReceipt2` INT NULL DEFAULT 0,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Time` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengVerify_Type
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengVerify_Type` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `UserID1` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `ClotID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserID2` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `TO_IP` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TO_Date` DATETIME(6) NULL,
  `To_Type1` INT NULL DEFAULT 0,
  `To_Type2` INT NULL DEFAULT 0,
  `To_Type3` INT NULL DEFAULT 0,
  `To_Type4` INT NULL DEFAULT 0,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengVerify_Blacklist
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengVerify_Blacklist` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `YouID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TO_IP` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TO_Date` DATETIME(6) NULL,
  `To_Type` INT NULL DEFAULT 0,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengTel_Text
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengTel_Text` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `Telete` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL DEFAULT 1,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Time` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengNotice_Text
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengNotice_Text` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Ntitle` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Ncontent` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Nlink` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `TO_IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengKefuClot_Text
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengKefuClot_Text` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `ClotID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `PID` INT NULL DEFAULT 0,
  `TypeName` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Picture` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL DEFAULT 1,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Time` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `FontInfo` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengKefu_Type
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengKefu_Type` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `UserID1` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `UserID2` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `FcName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `TO_IP` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TO_Date` DATETIME(6) NULL,
  `To_Type` INT NULL DEFAULT 1,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengKefu_Text
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengKefu_Text` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Picture` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `ChatId` INT NULL,
  `To_Type` SMALLINT NULL DEFAULT 1,
  `IsReceipt` INT NULL DEFAULT 0,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Time` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `FontInfo` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `IsReceipt1` INT NULL DEFAULT 0,
  `IsReceipt2` INT NULL DEFAULT 0,
  `IsAck1` INT NULL DEFAULT 0,
  `IsAck2` INT NULL DEFAULT 0,
  `IsAck3` INT NULL DEFAULT 0,
  `IsAck4` INT NULL DEFAULT 0,
  `IsAck5` INT NULL DEFAULT 0,
  `IsAck6` INT NULL DEFAULT 0,
  `IsAck7` INT NULL DEFAULT 0,
  `IsAck8` INT NULL DEFAULT 0,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengClot_Type
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengClot_Type` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `UserID1` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `ClotID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserID2` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `TO_IP` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TO_Date` DATETIME(6) NULL,
  `To_Type` INT NULL DEFAULT 1,
  `FontInfo` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MessengClot_Text
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MessengClot_Text` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `ClotID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL DEFAULT 1,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Time` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `FontInfo` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Messeng_Type
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Messeng_Type` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `UserID1` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `UserID2` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `TO_IP` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TO_Date` DATETIME(6) NULL,
  `To_Type` INT NULL DEFAULT 1,
  `FontInfo` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Messeng_Text
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Messeng_Text` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL DEFAULT 1,
  `IsReceipt` TINYINT(1) NULL DEFAULT 0,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Time` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `FontInfo` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `IsReceipt1` INT NULL DEFAULT 0,
  `IsReceipt2` INT NULL DEFAULT 0,
  `IsAck1` INT NULL DEFAULT 0,
  `IsAck2` INT NULL DEFAULT 0,
  `IsAck3` INT NULL DEFAULT 0,
  `IsAck4` INT NULL DEFAULT 0,
  `IsAck5` INT NULL DEFAULT 0,
  `IsAck6` INT NULL DEFAULT 0,
  `IsAck7` INT NULL DEFAULT 0,
  `IsAck8` INT NULL DEFAULT 0,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MD5File
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MD5File` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(10) CHARACTER SET 'utf8mb4' NULL,
  `FormFileType` SMALLINT NULL DEFAULT 0,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `FilPath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `MD5Hash` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MD5BigFile
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MD5BigFile` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(10) CHARACTER SET 'utf8mb4' NULL,
  `FormFileType` SMALLINT NULL DEFAULT 0,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `FilPath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `BlobNum` INT NULL DEFAULT 0,
  `Context` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.MD5VideoFile
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `MD5VideoFile` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(10) CHARACTER SET 'utf8mb4' NULL,
  `FormFileType` SMALLINT NULL DEFAULT 0,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `FilPath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `Context` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_user_ro
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_user_ro` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `TypeName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Description` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL DEFAULT 0,
  `Status` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  `CreateTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_user_reception
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_user_reception` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL,
  `YouID` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL,
  `Ncontent` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `TO_IP` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TO_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Type` INT NULL DEFAULT 0,
  `ChaterReception` INT NULL DEFAULT 0,
  `Chater_RoReception` INT NULL DEFAULT 0,
  `DefaultReception` INT NULL DEFAULT 0,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_user_form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_user_form` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LoginName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypeID` INT NULL,
  `To_Type` INT NULL DEFAULT 0,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_user
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_user` (
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT 0,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Email` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Phone` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `QQ` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `WeChat` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Remarks` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `OtherTitle` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `OtherUrl` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `cookieHCID1` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `cookieHCID2` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `cookieHCID3` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `cookieHCID4` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `cookieHCID5` INT NULL DEFAULT 0,
  `cookieHCID6` INT NULL DEFAULT 0,
  `cookieHCID7` INT NULL DEFAULT 0,
  `cookieHCID8` INT NULL DEFAULT 0,
  `cookieHCID9` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `cookieHCID10` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `RegTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Area` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserIcoLine` TINYINT UNSIGNED NULL DEFAULT 0,
  `Status` INT NULL DEFAULT 0,
  `IsWeb` TINYINT UNSIGNED NULL DEFAULT 0,
  `ChatCount` INT NULL DEFAULT 0,
  `LastTime` DATETIME(6) NULL,
  `maxTypeID` INT NULL DEFAULT 0,
  `myChater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LoginName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypeID` INT NULL,
  `IsWeiXin` TINYINT UNSIGNED NULL DEFAULT 0,
  `subscribe` TINYINT UNSIGNED NULL DEFAULT 0,
  `sex` TINYINT UNSIGNED NULL DEFAULT 0,
  `language` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `city` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `province` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `country` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `headimgurl` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `privilege` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`UserId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_transfer
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_transfer` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `ChatId` INT NULL,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` INT NULL DEFAULT 1,
  `Todate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_track
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_track` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `SourceId` INT NULL,
  `ChatId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `GroupId` INT NULL DEFAULT 0,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TrackUrl` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Flag` INT NULL DEFAULT 0,
  `InTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `Ord` INT NULL DEFAULT 0,
  PRIMARY KEY (`id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_source
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_source` (
  `SourceId` INT NOT NULL AUTO_INCREMENT,
  `ChatId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `GroupId` INT NULL DEFAULT 0,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `SourceUrl` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `LaunchUrl` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `KeyWord` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `Flag` INT NULL DEFAULT 0,
  `IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Area` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Browser` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `InTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `Ord` INT NULL DEFAULT 0,
  PRIMARY KEY (`SourceId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_quicktalk
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_quicktalk` (
  `TalkId` INT NOT NULL DEFAULT 0,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Subject` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL DEFAULT 0,
  `Status` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  `CreateTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`TalkId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_question
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_question` (
  `QuestionId` INT NOT NULL DEFAULT 0,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Subject` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `UserText` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL DEFAULT 0,
  `col_match` SMALLINT NULL DEFAULT 0,
  `col_receive` SMALLINT NULL DEFAULT 0,
  `col_top` SMALLINT NULL DEFAULT 0,
  `Status` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  `CreateTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`QuestionId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_message
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_message` (
  `Id` INT NOT NULL DEFAULT 0,
  `GroupId` INT NULL DEFAULT 0,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Email` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Phone` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserText` VARCHAR(1024) CHARACTER SET 'utf8mb4' NULL,
  `CreateTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_link
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_link` (
  `LinkId` INT NOT NULL DEFAULT 0,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LinkName` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `LinkUrl` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `LinkType` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  `CreateTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`LinkId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_file
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_file` (
  `FileId` INT NOT NULL DEFAULT 0,
  `ChatId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `GroupId` INT NULL DEFAULT 0,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `FileName` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `FileSize` INT NULL DEFAULT 0,
  `FilePath` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `Flag` INT NULL DEFAULT 0,
  `CreateUser` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `CreateTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `Ord` INT NULL DEFAULT 0,
  PRIMARY KEY (`FileId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_wechat
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_wechat` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `GroupId` INT NULL DEFAULT 0,
  `TypeName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Description` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `domain` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `appid` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `sercet` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `token` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `moban_id` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `subscribe` INT NULL DEFAULT 0,
  `subscribe_id` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `subscribe_id2` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Description1` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `domain1` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `appid1` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `sercet1` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `moban_id1` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `customer_service_link` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Status` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  `CreateTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_theme
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_theme` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `GroupId` INT NULL DEFAULT 0,
  `TypeName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Description` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Status` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  `CreateTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_ro
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_ro` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `TypeName` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Description` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL DEFAULT 0,
  `Status` INT NULL DEFAULT 0,
  `WelCome` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `DefaultReception` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  `CreateTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_notice
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_notice` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LoginName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypeID` INT NULL,
  PRIMARY KEY (`id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.yfsdl
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `yfsdl` (
  `Id` INT NULL DEFAULT 0,
  `Mobile` VARCHAR(15) CHARACTER SET 'utf8mb4' NOT NULL,
  `Content` VARCHAR(255) CHARACTER SET 'utf8mb4' NOT NULL,
  `Deadtime` DATETIME(6) NOT NULL,
  `Status` INT NOT NULL,
  `msgid` INT NULL,
  `ImUserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_KefuMsg_Acks
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_KefuMsg_Acks` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `ClotID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `IsReceipt1` INT NULL DEFAULT 0,
  `IsReceipt2` INT NULL DEFAULT 0,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Time` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.WeatherForm
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `WeatherForm` (
  `ToDate` VARCHAR(10) CHARACTER SET 'utf8mb4' NOT NULL,
  `Temperature` VARCHAR(40) CHARACTER SET 'utf8mb4' NULL,
  `Morning` VARCHAR(40) CHARACTER SET 'utf8mb4' NULL,
  `Evening` VARCHAR(40) CHARACTER SET 'utf8mb4' NULL,
  `Weico` TINYINT UNSIGNED NULL,
  `ToTime` DATETIME(6) NULL,
  `City` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Users_WinInfo
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Users_WinInfo` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `WindowsInfo` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `UserName` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `Upan` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LocalIP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserIcoLine` TINYINT UNSIGNED NULL DEFAULT 0,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_form` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LoginName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypeID` INT NULL,
  PRIMARY KEY (`id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Users_Role
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Users_Role` (
  `UserID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `RoleID` INT NULL DEFAULT 0);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_domain
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_domain` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `GroupId` INT NULL DEFAULT 0,
  `TypeName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Description` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Status` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  `CreateTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Users_Ro
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Users_Ro` (
  `TypeID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TypeName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `ParentID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `Description` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `ItemIndex` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL DEFAULT 'admin',
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_Clot_Ro
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_Clot_Ro` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `PID` INT NULL,
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypeName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Remark` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Area` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `Sender` INT NULL DEFAULT 0,
  `UserState` INT NULL DEFAULT 0,
  `Disk_Space` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1024,
  `IsPublic` INT NULL DEFAULT 0,
  `OwnerID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `ItemIndex` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL DEFAULT 'admin',
  `Users_IDVesr` INT NULL DEFAULT 0,
  `Users_FormVesr` INT NULL DEFAULT 0,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Users_Pic
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Users_Pic` (
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `pic` INT NULL DEFAULT 0,
  `Sfile` INT NULL DEFAULT 0,
  PRIMARY KEY (`UserID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater_Clot_Form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater_Clot_Form` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `PID` INT NULL,
  `TypeID` INT NOT NULL,
  `UserID` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL,
  `IsAdmin` TINYINT UNSIGNED NULL,
  `remark` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `last_ack_typeid1` INT NULL DEFAULT 0,
  `last_ack_typeid2` INT NULL DEFAULT 0,
  `last_ack_typeid3` INT NULL DEFAULT 0,
  `last_ack_typeid4` INT NULL DEFAULT 0,
  `last_ack_typeid5` INT NULL DEFAULT 0,
  `last_ack_typeid6` INT NULL DEFAULT 0,
  `last_ack_typeid7` INT NULL DEFAULT 0,
  `last_ack_typeid8` INT NULL DEFAULT 0,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Users_ID
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Users_ID` (
  `UppeID` VARCHAR(200) CHARACTER SET 'utf8mb4' NOT NULL,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `UserName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `UserPaws` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Age` VARCHAR(5) CHARACTER SET 'utf8mb4' NULL,
  `Jod` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Tel1` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `Tel2` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `Address` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Say` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `UserIco` TINYINT UNSIGNED NULL DEFAULT 0,
  `UserIcoLine` TINYINT UNSIGNED NULL DEFAULT 0,
  `School` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Effigy` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Constellation` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `remark` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Sequence` INT NULL DEFAULT 0,
  `binding` TINYINT(1) NOT NULL DEFAULT 1,
  `LoginTime` DATETIME(6) NULL,
  `UserState` INT NULL DEFAULT 1,
  `NetworkIP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LocalIP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Mac` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Registration_Id` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `PlatForm` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ManuFacturer` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LocalIPList` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `MacList` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `IsVerify` INT NULL DEFAULT 1,
  `IsManager` INT NULL DEFAULT 0,
  `Fav_FormVesr` INT NULL DEFAULT 0,
  `Col_FormVesr` INT NULL DEFAULT 0,
  `Users_IDVesr` INT NULL DEFAULT 0,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL DEFAULT 'admin',
  `ExpireTime` BIGINT NULL DEFAULT 0,
  PRIMARY KEY (`UserID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chater
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chater` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `UserId` INT NOT NULL DEFAULT 0,
  `LoginName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `DeptName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `JobTitle` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Email` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Phone` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Mobile` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Picture` VARCHAR(100) CHARACTER SET 'utf8mb4' NULL,
  `Status` INT NULL DEFAULT 0,
  `WelCome` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `DefaultReception` INT NULL DEFAULT 0,
  `DefaultTargetLanguage` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserAutoTranslate` INT NULL DEFAULT 0,
  `UserTargetLanguage` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ChaterAutoTranslate` INT NULL DEFAULT 0,
  `ChaterTargetLanguage` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Reception` INT NULL DEFAULT 1000,
  `FreeTime` INT NULL DEFAULT 0,
  `EndSession` INT NULL DEFAULT 0,
  `Ord` INT NULL DEFAULT 0,
  PRIMARY KEY (`id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.UpDateForm
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `UpDateForm` (
  `ID` INT NULL,
  `Users_RoVesr` INT NULL DEFAULT 0,
  `Users_IDVesr` INT NULL DEFAULT 0,
  `Clot_RoVesr` INT NULL DEFAULT 0,
  `Clot_FormVesr` INT NULL DEFAULT 0,
  `ClotFile_Vesr` INT NULL DEFAULT 0,
  `SecInfoVesr` INT NULL DEFAULT 0,
  `Tel_FormVesr` INT NULL DEFAULT 0,
  `PtpFile_Vesr` INT NULL DEFAULT 0,
  `PtpFolder_Vesr` INT NULL DEFAULT 0,
  `PtpForm_Vesr` INT NULL DEFAULT 0,
  `LeaveFile_Vesr` INT NULL DEFAULT 0,
  `NewGo_Vesr` INT NULL DEFAULT 0,
  `NewRo_Vesr` INT NULL DEFAULT 0,
  `MyTel_RoVesr` INT NULL DEFAULT 0,
  `MyTel_FormVesr` INT NULL DEFAULT 0,
  `Plug_Vesr` INT NULL DEFAULT 0);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.ToInfo
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `ToInfo` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `TO_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Time` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Txt` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `FontInfo` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.lv_chat
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `lv_chat` (
  `ChatId` INT NOT NULL,
  `GroupId` INT NULL DEFAULT 0,
  `Chater` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserId` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Area` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `InTime` DATETIME(6) NULL,
  `ConnectTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `OutTime` DATETIME(6) NULL,
  `Status` INT NULL DEFAULT 0,
  `CloseRole` INT NULL DEFAULT 0,
  `Rate` INT NULL DEFAULT 0,
  `RateNote` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `ThemeId` INT NULL DEFAULT 0,
  `ChatLevel` INT NULL DEFAULT 0,
  `IsEnable` INT NULL DEFAULT 0,
  `AllowUploadFile` INT NULL DEFAULT 0,
  `NContent` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Ord` INT NULL DEFAULT 0,
  PRIMARY KEY (`ChatId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Tel_Form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Tel_Form` (
  `UppeID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `PaName` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TelName` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TelIco` TINYINT UNSIGNED NULL DEFAULT 1,
  `Telete1` VARCHAR(40) CHARACTER SET 'utf8mb4' NULL,
  `Telete2` VARCHAR(40) CHARACTER SET 'utf8mb4' NULL,
  `Remark` VARCHAR(100) CHARACTER SET 'utf8mb4' NULL,
  `To_Date` DATETIME(6) NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.LeaveFile
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `LeaveFile` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `UserID1` VARCHAR(10) CHARACTER SET 'utf8mb4' NULL,
  `UserID2` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `SendTy` TINYINT(1) NOT NULL,
  `FilPath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `OnlineID` INT NULL DEFAULT 0,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Tab_Meet_Msg_XXX
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Tab_Meet_Msg_XXX` (
  `Col_MeetID` VARCHAR(38) CHARACTER SET 'utf8mb4' NOT NULL,
  `Col_MsgID` VARCHAR(38) CHARACTER SET 'utf8mb4' NOT NULL,
  `Col_SendLogin` VARCHAR(80) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_SendName` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_Date` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `Col_Content` VARCHAR(512) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_ContentType` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_DataPath` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  PRIMARY KEY (`Col_MeetID`, `Col_MsgID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.KefuConfig
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `KefuConfig` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `IPAddress` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `User_ID` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `WebCode` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `welcome` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Tab_Meet_Member
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Tab_Meet_Member` (
  `Col_MeetID` VARCHAR(38) CHARACTER SET 'utf8mb4' NOT NULL,
  `Col_UserLogin` VARCHAR(80) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_UserID` INT NOT NULL DEFAULT 0,
  `Col_JoinState` SMALLINT NULL DEFAULT 0,
  `Col_JoinTime` DATETIME(6) NULL DEFAULT '1900-01-01 00:00:00',
  `Col_IsAdmin` INT NULL DEFAULT 0,
  `Col_LastMsgTime` DATETIME(6) NULL DEFAULT '1900-01-01 00:00:00',
  `Col_socketId` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Col_LoginType` SMALLINT NULL DEFAULT 1,
  `Col_IsAudio` SMALLINT NULL DEFAULT 0,
  `Col_IsVideo` SMALLINT NULL DEFAULT 0,
  `Col_State` SMALLINT NULL DEFAULT 0);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Kefu
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Kefu` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `City` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Tab_Meet_File_Group
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Tab_Meet_File_Group` (
  `Col_MeetID` VARCHAR(38) CHARACTER SET 'utf8mb4' NOT NULL,
  `Col_Name` VARCHAR(80) CHARACTER SET 'utf8mb4' NOT NULL,
  PRIMARY KEY (`Col_MeetID`, `Col_Name`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.jsdl2
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `jsdl2` (
  `ID` INT NULL DEFAULT 0,
  `Mobile` VARCHAR(15) CHARACTER SET 'utf8mb4' NOT NULL,
  `Content` VARCHAR(255) CHARACTER SET 'utf8mb4' NOT NULL,
  `Status` INT NOT NULL);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Tab_Meet_File
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Tab_Meet_File` (
  `Col_MeetID` VARCHAR(38) CHARACTER SET 'utf8mb4' NOT NULL,
  `Col_FileID` VARCHAR(38) CHARACTER SET 'utf8mb4' NOT NULL,
  `Col_FileName` VARCHAR(255) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_FileSize` BIGINT NOT NULL DEFAULT 0,
  `Col_FileSName` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_FileType` SMALLINT NOT NULL DEFAULT 0,
  `Col_SendLogin` VARCHAR(80) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_SendName` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_SendDate` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `Col_DownCount` INT NULL DEFAULT 0,
  `Col_Group` VARCHAR(80) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  PRIMARY KEY (`Col_MeetID`, `Col_FileID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.jsdl
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `jsdl` (
  `ID` INT NOT NULL,
  `Mobile` VARCHAR(15) CHARACTER SET 'utf8mb4' NOT NULL,
  `Content` VARCHAR(255) CHARACTER SET 'utf8mb4' NOT NULL,
  `Recetime` DATETIME(6) NOT NULL);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.jod
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `jod` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `TypeName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Tab_Meet
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Tab_Meet` (
  `Col_ID` VARCHAR(38) CHARACTER SET 'utf8mb4' NOT NULL,
  `Col_Name` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `Col_Desc` VARCHAR(128) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_Notice` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_CreateLogin` VARCHAR(80) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_CreateName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_CreateID` INT NULL DEFAULT 0,
  `Col_CreateDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `Col_IsDelete` TINYINT(1) NULL DEFAULT 0,
  `Col_Type` SMALLINT NULL DEFAULT 0,
  `Col_JoinVerify` SMALLINT NULL DEFAULT 0,
  `Col_Genre` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_UserCount` SMALLINT NULL DEFAULT 200,
  `Col_MsgIndex` SMALLINT NULL DEFAULT 0,
  `Col_DomainID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_IsAudio` SMALLINT NULL DEFAULT 0,
  `Col_IsVideo` SMALLINT NULL DEFAULT 0,
  `Col_State` SMALLINT NULL DEFAULT 0,
  `Col_SchDate` DATETIME(6) NULL DEFAULT '1900-01-01 00:00:00',
  PRIMARY KEY (`Col_ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Heat_Form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Heat_Form` (
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `Type` INT NULL,
  `LoCoun` VARCHAR(5) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`UserID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Tab_Config
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Tab_Config` (
  `Col_Name` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_Data` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_Genre` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_AntServer` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_LoginName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_HsItemID` INT NULL DEFAULT 0,
  `col_HsItemType` INT NULL DEFAULT 0,
  `Col_PackageName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_Disabled` TINYINT(1) NULL DEFAULT 0,
  `Col_ID` INT NOT NULL AUTO_INCREMENT,
  PRIMARY KEY (`Col_ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.FontForm1
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `FontForm1` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `FontName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `FontSize` INT NULL DEFAULT 0,
  `FontColro` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `Bold` TINYINT(1) NOT NULL,
  `Underline` TINYINT(1) NOT NULL,
  `Italic` TINYINT(1) NOT NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Tab_Chat
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Tab_Chat` (
  `ChatId` INT NOT NULL,
  `GroupId` INT NULL DEFAULT 0,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Area` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `InTime` DATETIME(6) NULL,
  `ConnectTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `OutTime` DATETIME(6) NULL,
  `socketId` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `IsAudio` SMALLINT NULL DEFAULT 0,
  `IsVideo` SMALLINT NULL DEFAULT 0,
  `LoginType1` SMALLINT NULL DEFAULT 1,
  `LoginType2` SMALLINT NULL DEFAULT 1,
  `IsAudio1` SMALLINT NULL DEFAULT 0,
  `IsVideo1` SMALLINT NULL DEFAULT 0,
  `IsAudio2` SMALLINT NULL DEFAULT 0,
  `IsVideo2` SMALLINT NULL DEFAULT 0,
  `Status` INT NULL DEFAULT 0,
  `CloseRole` INT NULL DEFAULT 0,
  `Rate` INT NULL DEFAULT 0,
  `RateNote` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `AllowUploadFile` INT NULL DEFAULT 0,
  `NContent` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Ord` INT NULL DEFAULT 0,
  PRIMARY KEY (`ChatId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.FontForm
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `FontForm` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `FontName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `FontSize` INT NULL DEFAULT 0,
  `FontColro` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `Bold` TINYINT(1) NOT NULL,
  `Underline` TINYINT(1) NOT NULL,
  `Italic` TINYINT(1) NOT NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.ServerLog
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `ServerLog` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `Todate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `Txt` VARCHAR(100) CHARACTER SET 'utf8mb4' NULL,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `Ip` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Ico` INT NULL DEFAULT 1,
  `To_Type` INT NULL DEFAULT 1,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Fav_Form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Fav_Form` (
  `UpperID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT 1,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.ServerErrLog
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `ServerErrLog` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `Todate` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Err1` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Err2` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.DownLoad
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `DownLoad` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(10) CHARACTER SET 'utf8mb4' NULL,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UsName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UsID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TypeS` INT NULL DEFAULT 1,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.SecInfo
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `SecInfo` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `InfoTime` VARCHAR(5) CHARACTER SET 'utf8mb4' NOT NULL,
  `Remark` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Col_Ro
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Col_Ro` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `TypeName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.rtc_sms_address
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `rtc_sms_address` (
  `col_id` INT NOT NULL AUTO_INCREMENT,
  `col_name` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_mobile` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_owner` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  PRIMARY KEY (`col_id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Col_Form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Col_Form` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `UpperID` INT NOT NULL,
  `Title` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `NContent` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `UsName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UsID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TypeS` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.rtc_sms_account
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `rtc_sms_account` (
  `Col_ID` INT NOT NULL AUTO_INCREMENT,
  `Col_account` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_password` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_emp_type` INT NULL DEFAULT 0,
  `Col_emp_id` INT NULL DEFAULT 0,
  `Col_emp_name` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_Creator_ID` INT NULL DEFAULT 0,
  `Col_Creator_Name` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `Col_Dt_Create` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Col_ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.ClotFile
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `ClotFile` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(10) CHARACTER SET 'utf8mb4' NULL,
  `UsName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ClotID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `FilPath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `OnlineID` INT NULL DEFAULT 0,
  `FileState` INT NULL DEFAULT 1,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.rtc_sms
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `rtc_sms` (
  `col_id` INT NOT NULL AUTO_INCREMENT,
  `col_content` VARCHAR(1024) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_recv_mobile` VARCHAR(1024) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_recv_name` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_send_name` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_send_time` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_send_url` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_creator_id` INT NULL DEFAULT 1,
  `col_creator_name` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_dt_create` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `col_status` INT NULL DEFAULT 0,
  `col_return` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  `col_flag` INT NULL DEFAULT 0,
  `col_send_loginname` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  PRIMARY KEY (`col_id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.rtc_keyword
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `rtc_keyword` (
  `col_id` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL,
  `col_type` INT NOT NULL DEFAULT 0,
  `col_keyword` VARCHAR(1024) CHARACTER SET 'utf8mb4' NOT NULL DEFAULT '',
  `col_date` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL DEFAULT '',
  PRIMARY KEY (`col_id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Clot_Silence
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Clot_Silence` (
  `TypeID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL,
  `YouID` VARCHAR(50) CHARACTER SET 'utf8mb4' NOT NULL,
  `Ncontent` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `TO_IP` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `TO_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Type` INT NULL DEFAULT 0,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Role
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Role` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `RoleName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Description` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Permissions` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Plug` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `PtpSize` INT NULL DEFAULT 0,
  `PtpType` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `PubSize` INT NULL DEFAULT 0,
  `PubType` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `ClotSize` INT NULL DEFAULT 0,
  `ClotType` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `UsersSize` INT NULL DEFAULT 0,
  `UsersType` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `DepartmentPermission` INT NULL DEFAULT 0,
  `Department` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `SmsCount` INT NULL DEFAULT 0,
  `DefaultRole` INT NULL DEFAULT 0,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL DEFAULT 'admin',
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Clot_Ro
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Clot_Ro` (
  `TypeID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `TypeName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Remark` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `To_Date` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `Sender` INT NULL DEFAULT 0,
  `UserState` INT NULL DEFAULT 0,
  `Disk_Space` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1024,
  `IsPublic` INT NULL DEFAULT 0,
  `OwnerID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `ItemIndex` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL DEFAULT 'admin',
  `Users_IDVesr` INT NULL DEFAULT 0,
  `Users_FormVesr` INT NULL DEFAULT 0,
  PRIMARY KEY (`TypeID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.remote_chat
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `remote_chat` (
  `ChatId` INT NOT NULL,
  `GroupId` INT NULL DEFAULT 0,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YouID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `UserName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `IP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Area` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `InTime` DATETIME(6) NULL,
  `ConnectTime` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `OutTime` DATETIME(6) NULL,
  `Status` INT NULL DEFAULT 0,
  `CloseRole` INT NULL DEFAULT 0,
  `Rate` INT NULL DEFAULT 0,
  `RateNote` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `AllowUploadFile` INT NULL DEFAULT 0,
  `NContent` VARCHAR(500) CHARACTER SET 'utf8mb4' NULL,
  `Ord` INT NULL DEFAULT 0,
  PRIMARY KEY (`ChatId`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Clot_Pic
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Clot_Pic` (
  `ClotID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `ClotInfo` INT NULL DEFAULT 0,
  `pic` INT NULL DEFAULT 0,
  `Sfile` INT NULL DEFAULT 0,
  PRIMARY KEY (`ClotID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.PtpForm
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `PtpForm` (
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `PtpFolderID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Clot_Form
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Clot_Form` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `UpperID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `IsAdmin` TINYINT UNSIGNED NULL,
  `remark` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `last_ack_typeid1` INT NULL DEFAULT 0,
  `last_ack_typeid2` INT NULL DEFAULT 0,
  `last_ack_typeid3` INT NULL DEFAULT 0,
  `last_ack_typeid4` INT NULL DEFAULT 0,
  `last_ack_typeid5` INT NULL DEFAULT 0,
  `last_ack_typeid6` INT NULL DEFAULT 0,
  `last_ack_typeid7` INT NULL DEFAULT 0,
  `last_ack_typeid8` INT NULL DEFAULT 0,
  PRIMARY KEY (`id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.PtpFolderForm
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `PtpFolderForm` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `UserID` VARCHAR(20) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` INT NULL,
  `DocAce` INT NULL DEFAULT 1,
  `PtpFolderID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Board_Visiter
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Board_Visiter` (
  `Col_ID` INT NOT NULL AUTO_INCREMENT,
  `col_BoardID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Col_HsItem` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Col_HsItem_Name` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `col_dt_Create` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `col_Readed` INT NULL DEFAULT 0,
  `col_Dt_Readed` DATETIME(6) NULL,
  `Col_HsItem_ID` INT NULL DEFAULT 0,
  PRIMARY KEY (`Col_ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.PtpFolder
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `PtpFolder` (
  `PtpFolderID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UsName` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `ParentID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 0,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `To_Type` SMALLINT NULL DEFAULT 3,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL DEFAULT 'admin',
  PRIMARY KEY (`PtpFolderID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.PtpFile
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `PtpFile` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `Msg_ID` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `MyID` VARCHAR(10) CHARACTER SET 'utf8mb4' NULL,
  `UsName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `PtpFolderID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `FilPath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `To_Type` SMALLINT NULL,
  `OnlineID` INT NULL DEFAULT 0,
  `FileState` INT NULL DEFAULT 1,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL DEFAULT 1,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL DEFAULT 'admin',
  PRIMARY KEY (`ID`));


-- ----------------------------------------------------------------------------
-- Table rtcdbms.Board_Attach
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Board_Attach` (
  `col_ID` INT NOT NULL AUTO_INCREMENT,
  `Col_BoardID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `col_FileSize` INT NULL,
  `col_FilePath` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `col_FileName` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `col_Dt_Create` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `col_Dt_Modify` DATETIME(6) NULL,
  PRIMARY KEY (`col_ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.PlugVesr
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `PlugVesr` (
  `Plug_Bie` INT NULL DEFAULT 0,
  `Plug_Vesr` INT NULL DEFAULT 0);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Plug
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Plug` (
  `Plug_ID` INT NOT NULL AUTO_INCREMENT,
  `Plug_Name` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Plug_Site` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Plug_Height` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Plug_Width` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Plug_TargetType` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Plug_Target` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Plug_DisplayName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Plug_Desc` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Plug_Param` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Plug_Image` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Plug_Enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `Plug_Index` INT NULL DEFAULT 0,
  `Plug_Bie` INT NULL DEFAULT 0,
  PRIMARY KEY (`Plug_ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.Board
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `Board` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `Col_ID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `col_Creator_ID` INT NULL DEFAULT 0,
  `col_Creator_Name` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `col_Modifyer_ID` INT NULL DEFAULT 0,
  `col_Dt_Modify` DATETIME(6) NULL,
  `col_Subject` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `Col_Content` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Col_AttachmentCount` INT NULL DEFAULT 0,
  `Col_ClickCount` INT NULL DEFAULT 0,
  `col_Dt_Create` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `col_Order` INT NULL DEFAULT 0,
  `col_G_ClassID` INT NULL DEFAULT 0,
  `col_G_ObjID` INT NULL DEFAULT 0,
  `col_IsPublic` INT NULL DEFAULT 0,
  `col_Creator` VARCHAR(64) CHARACTER SET 'utf8mb4' NULL,
  `Col_SenderIP` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Col_SenderMAC` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Col_ContentType` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `Col_DataPath` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `Col_CompanyId` INT NULL DEFAULT 0,
  `Col_Creator_Dept` VARCHAR(100) CHARACTER SET 'utf8mb4' NULL,
  `Col_Creator_DeptId` INT NULL DEFAULT 0,
  PRIMARY KEY (`id`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.OtherForm
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `OtherForm` (
  `ID` TINYINT UNSIGNED NOT NULL,
  `Paws` VARCHAR(20) CHARACTER SET 'utf8mb4' NOT NULL,
  `SUpDate` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `WebName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `WebUrl` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `WebRun` INT NULL DEFAULT 0,
  `Logo` INT NULL DEFAULT 0,
  `OneRun` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `RuDate` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `RuDate1` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `RuDate2` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `RuDate3` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `LastRun` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserCount` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YesID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YesID1` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YesID2` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `YesID3` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UpDateTime` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `UserApply` INT NULL DEFAULT 0,
  `IPAddress` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `User_ID` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `WebCode` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `welcome` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL);

-- ----------------------------------------------------------------------------
-- Table rtcdbms.AdminGrant
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `AdminGrant` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `UserID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `FcName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `UppeID` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `DeptName` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `CountUser` INT NULL DEFAULT 0,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  `CreateTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `Status` INT NULL DEFAULT 1,
  PRIMARY KEY (`ID`));

-- ----------------------------------------------------------------------------
-- Table rtcdbms.OnlineRevisedFile
-- ----------------------------------------------------------------------------
delimiter $$

CREATE TABLE `OnlineRevisedFile` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `MyID` VARCHAR(10) CHARACTER SET 'utf8mb4' NULL,
  `UsName` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `TypePath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `PcSize` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `ToDate` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `ToTime` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `OnlineID` INT NULL,
  `FilPath` VARCHAR(512) CHARACTER SET 'utf8mb4' NULL,
  `Description` VARCHAR(255) CHARACTER SET 'utf8mb4' NULL,
  `CallbackJSON` VARCHAR(3000) CHARACTER SET 'utf8mb4' NULL,
  `CreatorID` VARCHAR(50) CHARACTER SET 'utf8mb4' NULL,
  `CreatorName` VARCHAR(200) CHARACTER SET 'utf8mb4' NULL,
  PRIMARY KEY (`ID`));
delimiter $$
SET FOREIGN_KEY_CHECKS = 1;
