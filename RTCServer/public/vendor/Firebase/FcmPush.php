<?php
// 强制引入Firebase5目录下的Composer自动加载（必须最顶部）
require __DIR__ . '/vendor/autoload.php';

use GuzzleHttp\Client;
use GuzzleHttp\Exception\GuzzleException;

class FcmPush
{
    // 核心属性：Guzzle客户端、FCM鉴权Token、服务账号信息、FCM v1接口地址
    private $guzzle;
    private $accessToken;
    private $serviceAccount;
    private $fcmV1ApiUrl;

    // 构造方法：初始化Guzzle+解析服务账号+生成鉴权Token+拼接v1接口地址
    public function __construct()
    {
        try {
            // ########## 仅修改这里：你的Firebase服务账号JSON路径（和之前一致）##########
            $serviceAccountPath = __DIR__ . '/firebase-key.json';

            // 1. 校验并解析服务账号JSON
            if (!file_exists($serviceAccountPath)) {
                throw new \Exception('FCM服务账号JSON不存在：'.$serviceAccountPath);
            }
            $this->serviceAccount = json_decode(file_get_contents($serviceAccountPath), true);
            if (json_last_error() !== JSON_ERROR_NONE) {
                throw new \Exception('FCM服务账号JSON格式错误：'.json_last_error_msg());
            }
            // 校验核心字段（新增project_id强校验，v1接口必需）
            $requiredFields = ['client_email', 'private_key', 'project_id'];
            foreach ($requiredFields as $field) {
                if (empty($this->serviceAccount[$field])) {
                    throw new \Exception("服务账号JSON缺失核心字段：{$field}");
                }
            }

            // 2. 初始化Guzzle客户端（适配Guzzle6.5.8，Windows环境）
            $this->guzzle = new Client([
                'timeout' => 30,
                'verify' => false, // 测试环境关闭SSL，生产环境改为true并配置证书
                'headers' => [
                    'Content-Type' => 'application/json',
                    'Accept' => 'application/json'
                ]
            ]);

            // 3. 生成FCM鉴权Access Token（有效期3600秒，兼容v1接口）
            $this->accessToken = $this->generateFcmAccessToken();
            if (empty($this->accessToken)) {
                throw new \Exception('生成FCM鉴权Token失败');
            }

            // 4. 拼接FCM v1 官方最新接口地址（自动提取project_id，无需手动改）
            $this->fcmV1ApiUrl = "https://fcm.googleapis.com/v1/projects/{$this->serviceAccount['project_id']}/messages:send";

        } catch (\Exception $e) {
            die('FCM初始化失败：'.$e->getMessage());
        }
    }

    // 私有方法：生成FCM v1接口兼容的Google OAuth2 Access Token
    private function generateFcmAccessToken()
    {
        $now = time();
        // JWT头部（v1接口无修改）
        $header = json_encode(['alg' => 'RS256', 'typ' => 'JWT']);
        // JWT载荷（scope兼容v1接口，无需修改）
        $payload = json_encode([
            'iss' => $this->serviceAccount['client_email'],
            'scope' => 'https://www.googleapis.com/auth/firebase.messaging',
            'aud' => 'https://oauth2.googleapis.com/token',
            'exp' => $now + 3600,
            'iat' => $now
        ]);

        // JWT base64url编码（标准逻辑）
        $base64UrlHeader = $this->base64UrlEncode($header);
        $base64UrlPayload = $this->base64UrlEncode($payload);
        // 私钥签名
        $signature = '';
        openssl_sign($base64UrlHeader . '.' . $base64UrlPayload, $signature,
            $this->serviceAccount['private_key'], OPENSSL_ALGO_SHA256);
        $base64UrlSignature = $this->base64UrlEncode($signature);

        // 生成JWT并请求Access Token
        $jwt = $base64UrlHeader . '.' . $base64UrlPayload . '.' . $base64UrlSignature;
        try {
            $response = $this->guzzle->post('https://oauth2.googleapis.com/token', [
                'form_params' => [
                    'grant_type' => 'urn:ietf:params:oauth:grant-type:jwt-bearer',
                    'assertion' => $jwt
                ]
            ]);
            $result = json_decode((string)$response->getBody(), true);
            return $result['access_token'] ?? '';
        } catch (GuzzleException $e) {
            throw new \Exception('获取鉴权Token失败：'.$e->getMessage());
        }
    }

    // 工具方法：base64url编码（FCM标准要求）
    private function base64UrlEncode($data)
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');

    }

	public function pushToMultiDevice($tokens, $title, $body, $data = [])
	{
		// 原有基础校验：完全不变
		if (empty($tokens) || !is_array($tokens)) {
			return ['code' => 400, 'msg' => '设备Token数组不能为空且必须为数组', 'data' => []];
		}
		if (empty($title) || empty($body)) {
			return ['code' => 400, 'msg' => '推送标题和正文不能为空', 'data' => []];
		}
	
		// 格式化data：强制纯字符串键值对
		$formatData = array_map(function ($val) {
			return is_scalar($val) ? (string)$val : json_encode($val, JSON_UNESCAPED_UNICODE);
		}, $data);
	
		// 结果统计：完全不变
		$total = count($tokens);
		$successCount = 0;
		$failCount = 0;
		$failDetails = [];
	
		// FCM v1请求头：完全不变
		$headers = [
			'Authorization' => 'Bearer ' . $this->accessToken,
			'Content-Type' => 'application/json'
		];
	
		try {
			// 循环遍历Token：完全不变
			foreach ($tokens as $token) {
				$token = trim($token);
				if (empty($token)) {
					$failCount++;
					$failDetails[] = ['token' => $token, 'error' => 'Token为空，跳过推送'];
					continue;
				}
	
				try {
					// ########## 核心修正：FCM v1 合规请求体（sound分端配置）##########
					$postData = [
						'message' => [
							'token' => $token,
							'notification' => [
								'title' => $title,
								'body' => $body
							],
							'data' => $formatData,
							'android' => [
								'priority' => 'high',
								'notification' => ['sound' => 'default']
							],
							'apns' => [
								'payload' => [
									'aps' => ['priority' => 10, 'sound' => 'default']
								]
							]
						]
					];
	
					// 发送请求到FCM v1接口：完全不变
					$response = $this->guzzle->post($this->fcmV1ApiUrl, [
						'headers' => $headers,
						'json' => $postData
					]);
	
					// 解析FCM v1响应：完全不变
					$fcmResult = json_decode((string)$response->getBody(), true);
					if (isset($fcmResult['name']) && strpos($fcmResult['name'], 'projects/') !== false) {
						$successCount++;
					} else {
						$failCount++;
						$failDetails[] = ['token' => $token, 'error' => 'FCM v1接口返回无有效消息ID'];
					}
	
				} catch (GuzzleException $e) {
					// 解析v1接口错误信息：完全不变
					$errorBody = $e->getResponse() ? (string)$e->getResponse()->getBody() : '无错误详情';
					$errorJson = json_decode($errorBody, true);
					$errorMsg = $errorJson['error']['message'] ?? '网络请求失败：'.$e->getMessage();
					$failCount++;
					$failDetails[] = ['token' => $token, 'error' => $errorMsg];
					continue;
				} catch (\Exception $e) {
					$failCount++;
					$failDetails[] = ['token' => $token, 'error' => $e->getMessage()];
					continue;
				}
			}
	
			// 统一返回结果：完全不变
			return [
				'code' => 200,
				'msg' => "FCM批量推送完成：成功{$successCount}条 | 失败{$failCount}条 | 总计{$total}条",
				'data' => [
					'total' => $total,
					'success_count' => $successCount,
					'fail_count' => $failCount,
					'fail_details' => $failDetails
				]
			];
	
		} catch (\Exception $e) {
			return [
				'code' => 500,
				'msg' => 'FCM批量推送全局异常：'.$e->getMessage(),
				'data' => ['error_code' => $e->getCode()]
			];
		}
	}
}