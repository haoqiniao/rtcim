<?php
require_once("../class/fun.php");
//加载基础语言
//addLangModel("livechat");
$LangType=g("LangType",LANG_TYPE);
$filePath=__ROOT__ . "/livechat/langs/" . $LangType . "/lang.php";
if (!file_exists($filePath)) $LangType="en";

addLangModel2("livechat",$LangType);

ob_clean();
header("Content-type: text/html; charset=utf-8");
?>