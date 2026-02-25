<?php
/**
 * Firebase 5.19 PHP FCM推送工具类
 * 支持单设备、多设备、主题推送
 */
require __DIR__ . '/vendor/autoload.php';

use Kreait\Firebase\Factory;
use Kreait\Firebase\Messaging\CloudMessage;
use Kreait\Firebase\Messaging\Notification;
use Kreait\Firebase\Exception\MessagingException;

class FcmPush1
{
    // Firebase服务账号密钥路径
    private $serviceAccountPath = __DIR__ . '/firebase-key.json';
    // FCM消息客户端
    private $messaging;

    public function __construct()
    {
        // 初始化Firebase工厂，加载服务账号
        $factory = (new Factory())->withServiceAccount($this->serviceAccountPath);
        // 获取FCM消息客户端
        $this->messaging = $factory->createMessaging();
    }

    /**
     * 单设备推送（最常用）
     * @param string $fcmToken 设备FCM Token
     * @param string $title 通知标题
     * @param string $body 通知内容
     * @param array $data 自定义数据（键值对，仅支持字符串，选填）
     * @return array 推送结果
     */
    public function pushToSingleDevice(string $fcmToken, string $title, string $body, array $data = [])
    {
        try {
            // 构建通知体（前端通知栏展示）
            $notification = Notification::create($title, $body);
            // 构建FCM消息
            $message = CloudMessage::withTarget('token', $fcmToken)
                ->withNotification($notification)
                ->withData($data); // 自定义数据，可选

            // 发送消息
            $response = $this->messaging->send($message);
            return [
                'code' => 200,
                'msg' => '推送成功',
                'data' => $response
            ];
        } catch (MessagingException $e) {
            // 捕获FCM专属异常（如Token无效、过期）
            return [
                'code' => 500,
                'msg' => '推送失败：' . $e->getMessage(),
                'error_code' => $e->getCode(),
                'invalid_token' => $e->getMessage() === 'The registration token is not a valid FCM registration token' // 标记无效Token
            ];
        } catch (\Exception $e) {
            // 捕获其他异常（如网络、配置错误）
            return [
                'code' => 500,
                'msg' => '系统异常：' . $e->getMessage(),
                'error_code' => $e->getCode()
            ];
        }
    }

    /**
     * 多设备批量推送（最多1000个Token，FCM限制）
     * @param array $fcmTokens 设备Token数组 ['token1', 'token2']
     * @param string $title 通知标题
     * @param string $body 通知内容
     * @param array $data 自定义数据
     * @return array 推送结果（包含成功/失败详情）
     */
    public function pushToMultiDevice(array $fcmTokens, string $title, string $body, array $data = [])
    {
        try {
            $notification = Notification::create($title, $body);
            // 构建批量消息
            $messages = [];
            foreach ($fcmTokens as $token) {
                $messages[] = CloudMessage::withTarget('token', $token)
                    ->withNotification($notification)
                    ->withData($data);
            }

            // 发送批量消息（sendMulticast为5.19版本原生方法）
            $response = $this->messaging->sendMulticast($messages);
            return [
                'code' => 200,
                'msg' => '批量推送完成',
                'data' => [
                    'success_count' => $response->successes()->count(), // 成功数
                    'failure_count' => $response->failures()->count(), // 失败数
                    'failures' => $response->failures() // 失败详情（含无效Token）
                ]
            ];
        } catch (\Exception $e) {
            return [
                'code' => 500,
                'msg' => '批量推送失败：' . $e->getMessage(),
                'error_code' => $e->getCode()
            ];
        }
    }

    /**
     * 主题推送（需先在Firebase控制台/客户端订阅主题）
     * @param string $topic 主题名（如：news、notice）
     * @param string $title 通知标题
     * @param string $body 通知内容
     * @param array $data 自定义数据
     * @return array 推送结果
     */
    public function pushToTopic(string $topic, string $title, string $body, array $data = [])
    {
        try {
            $notification = Notification::create($title, $body);
            // 构建主题消息
            $message = CloudMessage::withTarget('topic', $topic)
                ->withNotification($notification)
                ->withData($data);

            $response = $this->messaging->send($message);
            return [
                'code' => 200,
                'msg' => '主题推送成功',
                'data' => $response
            ];
        } catch (\Exception $e) {
            return [
                'code' => 500,
                'msg' => '主题推送失败：' . $e->getMessage(),
                'error_code' => $e->getCode()
            ];
        }
    }
}