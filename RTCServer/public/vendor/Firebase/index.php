<?php
require __DIR__ . '/FcmPush.php';
require __DIR__ . '/FcmPush1.php';
//FcmPushSingleDeviceNotification('d2Y-sSVbSAu63MHoNXuirm:APA91bHtHv6mYNnebd0Rstj2-OrMA8lIWiITjdp8G3DktT3Un6VPeGfP0T1Wc56ZXrN-U0lcp80ISeBV5qwbgwtQ9ZSF08evIWv84SBVih5ZgR_4ANqkYQA',1,'df','dfds');
function FcmPushSingleDeviceNotification($CID,$PlatForm,$FcName,$UserText)
{
	$fcmPush = new FcmPush1();
	$result = $fcmPush->pushToSingleDevice($CID, $FcName, $UserText, ['type' => 'batch', 'id' => '789']);
	// 打印返回结果
	print_r($result);
}

function FcmPushDeviceListMultipleNotification($deviceList,$PlatForm,$FcName,$UserText)
{
	$fcmPush = new FcmPush();
	$result = $fcmPush->pushToMultiDevice($deviceList, $FcName, $UserText, ['type' => 'batch', 'id' => '789']);
	// 打印返回结果
	print_r($result);
}
?>
