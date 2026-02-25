var errors = {
    err_0:"未知エラー",
    err_10000:"データベース接続エラー",
    err_10009:"{name}を入力してください",
    err_10008:"{name}は既に存在します",

    err_101001:"権限がありません",
    err_102001:"アカウントが存在しません",
    err_102002:"パスワードが間違っています",
    err_102003:"アカウントが無効になりました",
    err_102004:"管理者アカウントではありません",
    err_102005:"認証コードが間違っています",
    err_102006:"エラー回数が上限を超えました、ログインが制限されました",
    err_102007:"管理者アカウントではないため、システムに入ることができません",

    err_102101:"ユーザーが存在しません",
    err_102102:"ユーザーは既に存在します",
    err_102103:"ユーザーを削除できません",
    err_102104:"ユーザー名に漢字を含めることはできません！",

    err_102201:"部署が存在しません",
    err_102202:"部署は既に存在します",
    err_102203:"部署の削除に失敗しました、サブ部署が存在する可能性があります",
    err_102204:"部署メンバーは既に存在します",
    err_102205:"部署をルートノードに移動できません",
    err_102206:"部署を自身または子孫ノードに移動できません",
    err_102211:"システムノードに人員を追加できません",
    err_102212:"人員をルートノードに設定できません",
    err_102213:"システムノードを変更または削除できません",
    err_102301:"ロールは既に存在します",
    err_102302:"ロールを入力してください",
    err_102401:"ビューは既に存在します",
    err_102501:"権限は既に存在します",
    err_102601:"設定対象を選択してください",
    err_102701:"この部署は既に権限が付与されています",

    err_999999:""
};


var cmds = {
    cmd_101:"メッセージサーバーを起動",
    cmd_102:"メッセージサーバーを再起動",
    cmd_103:"メッセージサーバーを停止",
    cmd_201:"音声サーバーを起動",
    cmd_202:"音声サーバーを再起動",
    cmd_203:"音声サーバーを停止",
    cmd_301:"ドキュメントサーバーを起動",
    cmd_302:"ドキュメントサーバーを再起動",
    cmd_303:"ファイルサーバーを停止",
    cmd_401:"ファイルサーバーを起動",
    cmd_402:"ファイルサーバーを再起動",
    cmd_403:"ファイルサーバーを停止",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"男性",
    sex_2:"女性",
    yes:"はい",
    no:"いいえ",

    btn_create:"新規追加",
    btn_edit:"編集",
    btn_delete:"削除",
    btn_close:"閉じる",
    btn_clear:"クリア",
    btn_save:"保存",
    btn_set:"設定",
    btn_cancel:"キャンセル",
    
    text_loading:"読み込み中..." ,
    text_uploading:"アップロード中..." ,
    text_connecting:"接続中..." ,
    text_saveing:"保存中..." ,
    text_select_data:"データを選択してください",
    text_delete_confirm:"削除しますか？" ,
    text_clear_confirm:"クリアしますか？" ,
    text_norecord:"データがありません" ,
    text_user_count:"合計%1人のユーザー",
    text_op_success:"操作が成功しました",
    text_set_success:"設定が完了しました",
    text_tip:"ヒント",
    text_about:"について",
    text_register:"登録情報",
    text_status_success:"成功",
    text_status_fail:"失敗",
    text_allow:"許可",
    text_disabled:"無効",
    text_no_power:"権限がありません",
    
    pager_error_content:"入力内容が正しくありません",
    pager_info:"{PageIndex}ページ / 合計{PageCount}ページ、1ページ{PageSize}件 ",
 
    
    vaild_special_char:"特殊文字は入力できません",
    valid_integer:"シーケンス番号は正の整数でなければなりません",
    valid_select_file:"アップロードファイルを選択してください",
    valid_select_pic:"画像ファイルを選択してください",
    valid_select_file_limit:"ファイルタイプは[{FileType}]のいずれかでなければなりません",
    
    field_loginname:"アカウント",
    field_password:"パスワード",
    field_username:"名前",
    field_sex:"性別",
    field_deparment:"部署",
    field_job:"役職",
    field_mobile:"携帯電話",
    field_phone:"電話",
    field_expiretime:"長期有効",
    
    dept:"部署",
    dept_create:"部署の新規追加",
    dept_edit:"部署の編集",
    dept_delete:"部署の削除",
    dept_member:"部署メンバー",
    dept_move:"部署の移動",
    dept_select:"部署の選択",
    dept_set:"部署の設定",
    dept_select_text:"部署を選択してください",
    dept_member_move:"部署に移動" ,
    dept_member_copy:"部署にコピー",
    dept_set_member:"メンバーの設定",
    dept_delete_confirm:"部署を削除しますか",
    dept_root_delete_error:"ルートノードを削除できません",
    dept_move_error:"ルートノードを移動できません",
    dept_move_target_root:"ルートノードを選択できません",
    dept_move_target_self:"自分自身に移動できません",
    
    user:"ユーザー",
    user_create:"人員の新規追加",
    user_edit:"人員の編集",
    user_delete:"人員の削除",
    user_set:"人員の設定",
    user_delete_confirm:"ユーザーを削除しますか",
    user_select_text:"ユーザーを選択してください",
    user_attr:"属性の一括変更",
    user_exists:"人員[{user}]は既に存在します",
    user_select:"選択した人数が多すぎます、段階的にロードしてください",
    
    role:"ロール",
    role_create:"ロールの新規追加",
    role_edit:"ロールの編集",
    role_copy:"ロールの複製",
    role_delete:"ロールの削除",
    role_set:"ロールの設定",
    role_delete_system:"adminアカウントはこの操作を実行できません",
    role_delete_default:"デフォルトロールは削除できません",
    role_create_batch_doing:"ロールを一括作成中です、しばらくお待ちください...",
    
    group_create:"グループの新規追加",
    group_edit:"グループの編集",
    group_delete:"グループの削除",
    group_type_fixed:"固定グループ",
    group_type_temp:"個人グループ",
    group_name_require:"グループ名を入力してください",
    group_order_require_integer:"シーケンス番号は正の整数でなければなりません",
    group_diskspace_require_integer:"共有スペースサイズは正の整数でなければなりません",
    group_warning:"グループメンバーは2人以上でなければなりません",
    
    grant_create:"権限の新規追加",
    grant_edit:"権限の編集",
    grant_delete:"権限の削除",
    
    import_user:"ユーザーのインポート",
    import_txt:"検証ファイルのインポート",
    import_dept:"部署のインポート",
    import_ad:"ドメインユーザーのインポート",
    import_rtx:"RTXユーザーのインポート",
    import_plugins:"プラグインのインポート",
    import_doing:"インポート中です、しばらくお待ちください...",
    import_success:"操作が成功しました、ページを更新して内容を表示してください",
    
    export_user:"ユーザーのエクスポート",
    export_dept:"部署のエクスポート",
    export_doing:"エクスポート中です、しばらくお待ちください...",
    export_fail:"エクスポートに失敗しました",
    export_user_require:"エクスポートするユーザーを選択してください",
    
    syncpush_org_success:"プッシュが完了しました",
    syncpush_org_doing:"プッシュ中です、しばらくお待ちください...",

    
    
    emp_pinyin_seting:"ピンインを一括設定中です、しばらくお待ちください...",
    emp_deptpath_seting:"部署長パスを一括設定中です、しばらくお待ちください...",
    emp_order_seting:"人員の並び順を一括設定中です、しばらくお待ちください...",
    ace_set:"権限設定",

    hl_config_save:"設定情報を保存",

    push_create:"プッシュの新規追加",
    push_edit:"プッシュの編集",

    reg_success:"登録が成功しました",
    
    link_view:"リンクを表示",
    
    pos_edit:"ネームプレートの編集",
    pos_create:"ネームプレートの新規追加",
    pos_delete:"ネームプレートの削除",
    pos_icon_tip:"アイコンサイズは16px*16pxです",
    pos_name_require:"ネームプレート名を入力してください",
    pos_icon_require:"ネームプレートアイコンをアップロードしてください",

    client_edit:"クライアントの編集",
    client_create:"クライアントの公開",
    client_name_require:"クライアント名を入力してください",
    client_version_require:"クライアントバージョンを入力してください",
    client_pack_require:"クライアントインストールパッケージをアップロードしてください！",
    client_uploading:"インストールパッケージをアップロード中です、しばらくお待ちください...",
    
    doc_root_create:"ルートディレクトリの新規追加",
    doc_root_edit:"ルートディレクトリの新規追加",
    doc_dir_create:"ディレクトリの新規追加",
    doc_dir_edit:"ディレクトリの編集",
    doc_dir_require:"ディレクトリを選択してください",
    doc_dir_delete_confirm:"{dir}を削除しますか？",
    doc_dir_delete_fail:"ドキュメントディレクトリの削除に失敗しました、サブディレクトリが存在する可能性があります",
    doc_dir_clean:"フォルダをクリーンアップ",
    doc_dir_warning1:"フォルダのクリーンアップが成功しました！",
    doc_dir_warning:"メンバーを入力してください！",
    doc_public_file:"公開ドキュメント",
    
    livechat_status_open:"オープン",
    livechat_status_close:"クローズ",
    livechat_history_view:"チャット履歴を表示",
    livechat_chater_create:"オペレーターの新規追加",
    livechat_chater_edit:"オペレーターの編集",
    livechat_user_edit:"訪問者の編集",
    livechat_code_bulid:"サポートコードを生成",
    livechat_code_bulid_tip:"入力ボックス内のコードをWebページに貼り付けてください！",
    livechat_serverip:"サーバーアドレスを入力してください",
    livechat_warning:"オンラインオペレーターは少なくとも1人必要です",
    livechat_edit:"オンラインサポート",
    livechat_edit_reception_require_integer:"最大受付容量は正の整数でなければなりません",
    
    livechat_blackip_create:"ブラックリストIPレコードの新規追加",
    livechat_blackip_edit:"ブラックリストIPレコードの編集",
    livechat_blackip_youid_require:"訪問者IDを入力してください",
    livechat_blackip_to_ip_require:"IPを入力してください",
    livechat_blackip_create_ok:"ブラックリストIPレコードの新規追加が成功しました",
    livechat_blackip_to_type3:"単一チャット",
    livechat_blackip_to_type6:"グループチャット",
    
    livechat_chater_ro_create:"エントリーの新規追加",
    livechat_chater_ro_edit:"エントリーの編集",
    livechat_chater_ro_name_require:"エントリー名を入力してください",
    livechat_chater_ro_order_require_integer:"シーケンス番号は正の整数でなければなりません",
    livechat_chater_ro_warning:"メンバーを入力してください",
    
    livechat_user_ro_create:"訪問者タグの新規追加",
    livechat_user_ro_edit:"訪問者タグの編集",
    livechat_user_ro_name_require:"タグ名を入力してください",
    livechat_user_ro_order_require_integer:"シーケンス番号は正の整数でなければなりません",
    
    livechat_chater_theme_create:"チャットテーマの新規追加",
    livechat_chater_theme_edit:"チャットテーマの編集",
    livechat_chater_theme_name_require:"チャットテーマ名を入力してください",
    livechat_chater_theme_order_require_integer:"シーケンス番号は正の整数でなければなりません",
    livechat_chater_theme_ro1:"テーマを使用",
    livechat_chater_theme_ro2:"履歴テーマ",
    
    livechat_chater_domain_create:"リダイレクト後のドメインの新規追加",
    livechat_chater_domain_edit:"リダイレクト後のドメインの編集",
    livechat_chater_domain_name_require:"ページリダイレクト後のドメインアドレスを入力してください",
    livechat_chater_domain_order_require_integer:"シーケンス番号は正の整数でなければなりません",
    livechat_chater_domain_delete_default:"使用中のドメインはこの操作を実行できません",
    livechat_chater_domain_ro2:"履歴テーマ",
    
    livechat_chater_wechat_create:"WeChat公式アカウント/ミニプログラムの新規追加",
    livechat_chater_wechat_edit:"WeChat公式アカウント/ミニプログラムの編集",
    livechat_chater_domain_name_require:"Web認証ドメインを入力してください",
    livechat_chater_wechat_delete_default:"使用中のWeChat公式アカウント/ミニプログラムは削除できません",
    
    link_create:"リンクの新規追加",
    link_edit:"リンクの編集",
    link_name_require:"リンク名を入力してください",
    link_url_require:"リンクアドレスを入力してください",
    
    question_create:"質問の新規追加",
    question_edit:"質問の編集",
    question_subject_require:"質問を入力してください",
    question_usertext_require:"回答を入力してください",
    question_ord_require:"シーケンス番号を入力してください",
    
    quicktalk_create:"よく使うテキストの新規追加",
    quicktalk_edit:"よく使うテキストの編集",
    quicktalk_subject_require:"タイトルを入力してください",
    quicktalk_usertext_require:"内容を入力してください",
    quicktalk_ord_require:"シーケンス番号を入力してください",
    
    file_create:"ファイルの新規追加",
    file_edit:"ファイルの編集",
    file_name_require:"ファイル名を入力してください",
    file_path_require:"ファイルパスを入力してください",
    
    service_port_set:"ポートを設定",
    service_select_tip:"操作するサービスを選択してください",
    
    config_ios_title:"iOSプッシュ設定",
    config_clear_confim:"{days}日前のデータを削除しますか！",
    config_clear_tip:"データを削除した後は復元できません",
    config_clear_days_error:"正しい日数を入力してください",
    config_clear_doing:"クリア中です",
    config_clear_success:"クリアが完了しました",
    
    skin_cancel_doing:"スキン適用をキャンセル中です...",
    skin_set_doing:"スキン設定を適用中です...",
    
    status_online:"オンライン",
    status_offline:"オフライン",
    status_go_away:"離席中",
    status_mobile_online:"モバイルオンライン",
    
    software_upgrade:"ソフトウェアアップグレード",
    
    rtc_console:"データディレクトリが正しくありません",
    
    doc_clipboardData:"リンクのコピーに成功しました",
    doc_jsclipboardData:"コードのコピーに成功しました",
    
    text_delete_config:"ファイルを削除しますか？",
    
    lv_chat_file:"[ファイル]",
    lv_chat_location : "[位置]",
    lv_chat_pic:"[画像]",
    lv_chat_expression : "[表情]",
    lv_chat_video:"[動画]",
    lv_chat_voice:"[音声メッセージ]",
    lv_chat_link:"[リンク]",
    lv_chat_card:"[名刺]",
    lv_voice_call:"[音声通話]",
    lv_video_call:"[ビデオ通話]",
    
    lv_ChatGPT_warning:"ChatGPT apikeyエラー！",
    
    doc_set:"権限設定",
    user_select_text:"ユーザーを選択してください",
    user_exists:"人員[{user}]は既に存在します",
    user_curr_userid:"人員[{user}]は自分自身にすることはできません",
    text_loading:"読み込み中..." ,
    btn_delete:"削除",
    onlinefile_text:"オンラインドキュメントを空にすることはできません",
    
    end:""
};


var serviceState = {

    running:"実行中",
    stop:"停止中",
    pause:"一時停止中",
    error:"未知の状態",
    unknown:"サービスを開けません"

};


var pushDataType = {
    org:"組織",
    user:"人員",
    dept:"部署",
    group:"グループ",
    msg:"メッセージ"

};