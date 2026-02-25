var errors = {
    err_0:"알 수 없는 오류",
    err_10000:"데이터베이스 연결 오류",
    err_10009:"{name}을(를) 입력해주세요",
    err_10008:"{name}이(가) 이미 존재합니다",

    err_101001:"권한이 없습니다",
    err_102001:"계정이 존재하지 않습니다",
    err_102002:"비밀번호가 잘못되었습니다",
    err_102003:"계정이 비활성화되었습니다",
    err_102004:"관리자 계정이 아닙니다",
    err_102005:"인증코드가 잘못되었습니다",
    err_102006:"오류 횟수 초과, 로그인이 제한되었습니다",
    err_102007:"관리자 계정이 아니므로 시스템에 접근할 수 없습니다",

    err_102101:"사용자가 존재하지 않습니다",
    err_102102:"사용자가 이미 존재합니다",
    err_102103:"사용자를 삭제할 수 없습니다",
    err_102104:"사용자 이름에 한글이 포함될 수 없습니다!",

    err_102201:"부서가 존재하지 않습니다",
    err_102202:"부서가 이미 존재합니다",
    err_102203:"부서 삭제 실패, 하위 부서가 있을 수 있습니다",
    err_102204:"부서 구성원이 이미 존재합니다",
    err_102205:"루트 노드로 부서를 이동할 수 없습니다",
    err_102206:"자기 자신 또는 하위 노드로 부서를 이동할 수 없습니다",
    err_102211:"시스템 노드에는 인원을 추가할 수 없습니다",
    err_102212:"루트 노드에 인원을 설정할 수 없습니다",
    err_102213:"시스템 노드는 수정하거나 삭제할 수 없습니다",
    err_102301:"역할이 이미 존재합니다",
    err_102302:"역할을 입력해주세요",
    err_102401:"뷰가 이미 존재합니다",
    err_102501:"권한이 이미 존재합니다",
    err_102601:"설정할 대상을 선택해주세요",
    err_102701:"이 부서는 이미 권한이 부여되었습니다",

    err_999999:""
};


var cmds = {
    cmd_101:"메시지 서버 시작",
    cmd_102:"메시지 서버 재시작",
    cmd_103:"메시지 서버 종료",
    cmd_201:"음성 서버 시작",
    cmd_202:"음성 서버 재시작",
    cmd_203:"음성 서버 종료",
    cmd_301:"문서 서버 시작",
    cmd_302:"문서 서버 재시작",
    cmd_303:"파일 서버 종료",
    cmd_401:"파일 서버 시작",
    cmd_402:"파일 서버 재시작",
    cmd_403:"파일 서버 종료",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"남성",
    sex_2:"여성",
    yes:"예",
    no:"아니오",

    btn_create:"新增",
    btn_edit:"수정",
    btn_delete:"삭제",
    btn_close:"닫기",
    btn_clear:"초기화",
    btn_save:"저장",
    btn_set:"설정",
    btn_cancel:"취소",
    
    text_loading:"로딩 중..." ,
    text_uploading:"업로드 중..." ,
    text_connecting:"연결 중..." ,
    text_saveing:"저장 중..." ,
    text_select_data:"데이터를 선택해주세요",
    text_delete_confirm:"삭제하시겠습니까?" ,
    text_clear_confirm:"초기화하시겠습니까?" ,
    text_norecord:"데이터가 없습니다" ,
    text_user_count:"총 %1명의 사용자",
    text_op_success:"작업이 성공했습니다",
    text_set_success:"설정이 완료되었습니다",
    text_tip:"알림",
    text_about:"정보",
    text_register:"등록 정보",
    text_status_success:"성공",
    text_status_fail:"실패",
    text_allow:"허용",
    text_disabled:"비활성화",
    text_no_power:"권한이 없습니다",
    
    pager_error_content:"입력 내용이 올바르지 않습니다",
    pager_info:"{PageIndex} 페이지 / 총 {PageCount} 페이지, 페이지당 {PageSize} 건 ",
 
    
    vaild_special_char:"특수 문자는 입력할 수 없습니다",
    valid_integer:"순서는 양의 정수여야 합니다",
    valid_select_file:"업로드할 파일을 선택해주세요",
    valid_select_pic:"이미지 파일을 선택해주세요",
    valid_select_file_limit:"파일 유형은 [{FileType}] 중 하나여야 합니다",
    
    field_loginname:"계정",
    field_password:"비밀번호",
    field_username:"이름",
    field_sex:"성별",
    field_deparment:"부서",
    field_job:"직책",
    field_mobile:"휴대폰",
    field_phone:"전화",
    field_expiretime:"무기한 유효",
    
    dept:"부서",
    dept_create:"부서 추가",
    dept_edit:"부서 수정",
    dept_delete:"부서 삭제",
    dept_member:"부서 구성원",
    dept_move:"부서 이동",
    dept_select:"부서 선택",
    dept_set:"부서 설정",
    dept_select_text:"부서를 선택해주세요",
    dept_member_move:"부서로 이동" ,
    dept_member_copy:"부서로 복사",
    dept_set_member:"구성원 설정",
    dept_delete_confirm:"부서를 삭제하시겠습니까",
    dept_root_delete_error:"루트 노드는 삭제할 수 없습니다",
    dept_move_error:"루트 노드는 이동할 수 없습니다",
    dept_move_target_root:"루트 노드를 선택할 수 없습니다",
    dept_move_target_self:"자기 자신으로 이동할 수 없습니다",
    
    user:"사용자",
    user_create:"사용자 추가",
    user_edit:"사용자 수정",
    user_delete:"사용자 삭제",
    user_set:"사용자 설정",
    user_delete_confirm:"사용자를 삭제하시겠습니까",
    user_select_text:"사용자를 선택해주세요",
    user_attr:"속성 일괄 수정",
    user_exists:"사용자 [{user}]이(가) 이미 존재합니다",
    user_select:"선택한 사용자가 너무 많습니다, 단계별로 로드해주세요",
    
    role:"역할",
    role_create:"역할 추가",
    role_edit:"역할 수정",
    role_copy:"역할 복제",
    role_delete:"역할 삭제",
    role_set:"역할 설정",
    role_delete_system:"admin 계정은 이 작업을 수행할 수 없습니다",
    role_delete_default:"기본 역할은 삭제할 수 없습니다",
    role_create_batch_doing:"역할을 일괄 생성 중입니다, 잠시만 기다려주세요...",
    
    group_create:"그룹 추가",
    group_edit:"그룹 수정",
    group_delete:"그룹 삭제",
    group_type_fixed:"고정 그룹",
    group_type_temp:"개인 그룹",
    group_name_require:"그룹 이름을 입력해주세요",
    group_order_require_integer:"순서는 양의 정수여야 합니다",
    group_diskspace_require_integer:"공유 공간 크기는 양의 정수여야 합니다",
    group_warning:"그룹 구성원은 2명 이상이어야 합니다",
    
    grant_create:"권한 추가",
    grant_edit:"권한 수정",
    grant_delete:"권한 삭제",
    
    import_user:"사용자 가져오기",
    import_txt:"검증 파일 가져오기",
    import_dept:"부서 가져오기",
    import_ad:"도메인 사용자 가져오기",
    import_rtx:"rtx 사용자 가져오기",
    import_plugins:"플러그인 가져오기",
    import_doing:"가져오는 중입니다, 잠시만 기다려주세요...",
    import_success:"작업이 성공했습니다, 페이지를 새로고침하여 내용을 확인해주세요",
    
    export_user:"사용자 내보내기",
    export_dept:"부서 내보내기",
    export_doing:"내보내는 중입니다, 잠시만 기다려주세요...",
    export_fail:"내보내기 실패",
    export_user_require:"내보낼 사용자를 선택해주세요",
    
    syncpush_org_success:"푸시가 완료되었습니다",
    syncpush_org_doing:"푸시 중입니다, 잠시만 기다려주세요...",

    
    
    emp_pinyin_seting:"병음을 일괄 설정 중입니다, 잠시만 기다려주세요...",
    emp_deptpath_seting:"부서장 경로를 일괄 설정 중입니다, 잠시만 기다려주세요...",
    emp_order_seting:"사용자 순서를 일괄 설정 중입니다, 잠시만 기다려주세요...",
    ace_set:"권한 설정",

    hl_config_save:"구성 정보 저장",

    push_create:"푸시 추가",
    push_edit:"푸시 수정",

    reg_success:"등록 성공",
    
    link_view:"링크 보기",
    
    pos_edit:"명찰 수정",
    pos_create:"명찰 추가",
    pos_delete:"명찰 삭제",
    pos_icon_tip:"아이콘 크기는 16px*16px입니다",
    pos_name_require:"명찰 이름을 입력해주세요",
    pos_icon_require:"명찰 아이콘을 업로드해주세요",

    client_edit:"클라이언트 수정",
    client_create:"클라이언트发布",
    client_name_require:"클라이언트 이름을 입력해주세요",
    client_version_require:"클라이언트 버전을 입력해주세요",
    client_pack_require:"클라이언트 설치 패키지를 업로드해주세요!",
    client_uploading:"설치 패키지를 업로드 중입니다, 잠시만 기다려주세요...",
    
    doc_root_create:"루트 디렉터리 추가",
    doc_root_edit:"루트 디렉터리 추가",
    doc_dir_create:"디렉터리 추가",
    doc_dir_edit:"디렉터리 수정",
    doc_dir_require:"디렉터리를 선택해주세요",
    doc_dir_delete_confirm:"{dir}을(를) 삭제하시겠습니까?",
    doc_dir_delete_fail:"문서 디렉터리 삭제 실패, 하위 디렉터리가 있을 수 있습니다",
    doc_dir_clean:"폴더 정리",
    doc_dir_warning1:"폴더 정리가 완료되었습니다!",
    doc_dir_warning:"구성원을 입력해주세요!",
    doc_public_file:"공개 문서",
    
    livechat_status_open:"열림",
    livechat_status_close:"닫힘",
    livechat_history_view:"대화 기록 보기",
    livechat_chater_create:"상담원 추가",
    livechat_chater_edit:"상담원 수정",
    livechat_user_edit:"방문자 수정",
    livechat_code_bulid:"상담 코드 생성",
    livechat_code_bulid_tip:"입력框의 코드를 웹페이지에 붙여넣어주세요!",
    livechat_serverip:"서버 주소를 입력해주세요",
    livechat_warning:"최소 1명의 상담원이 온라인이어야 합니다",
    livechat_edit:"온라인 상담",
    livechat_edit_reception_require_integer:"최대 수용량은 양의 정수여야 합니다",
    
    livechat_blackip_create:"블랙리스트 IP 기록 추가",
    livechat_blackip_edit:"블랙리스트 IP 기록 수정",
    livechat_blackip_youid_require:"방문자 ID를 입력해주세요",
    livechat_blackip_to_ip_require:"IP를 입력해주세요",
    livechat_blackip_create_ok:"블랙리스트 IP 기록이 성공적으로 추가되었습니다",
    livechat_blackip_to_type3:"1:1 채팅",
    livechat_blackip_to_type6:"그룹 채팅",
    
    livechat_chater_ro_create:"입구 추가",
    livechat_chater_ro_edit:"입구 수정",
    livechat_chater_ro_name_require:"입구 이름을 입력해주세요",
    livechat_chater_ro_order_require_integer:"순서는 양의 정수여야 합니다",
    livechat_chater_ro_warning:"구성원을 입력해주세요",
    
    livechat_user_ro_create:"방문자 태그 추가",
    livechat_user_ro_edit:"방문자 태그 수정",
    livechat_user_ro_name_require:"태그 이름을 입력해주세요",
    livechat_user_ro_order_require_integer:"순서는 양의 정수여야 합니다",
    
    livechat_chater_theme_create:"대화 주제 추가",
    livechat_chater_theme_edit:"대화 주제 수정",
    livechat_chater_theme_name_require:"대화 주제 이름을 입력해주세요",
    livechat_chater_theme_order_require_integer:"순서는 양의 정수여야 합니다",
    livechat_chater_theme_ro1:"주제 사용",
    livechat_chater_theme_ro2:"과거 주제",
    
    livechat_chater_domain_create:"리디렉션 후 도메인 추가",
    livechat_chater_domain_edit:"리디렉션 후 도메인 수정",
    livechat_chater_domain_name_require:"페이지 리디렉션 후 도메인 주소를 입력해주세요",
    livechat_chater_domain_order_require_integer:"순서는 양의 정수여야 합니다",
    livechat_chater_domain_delete_default:"사용 중인 도메인은 이 작업을 수행할 수 없습니다",
    livechat_chater_domain_ro2:"과거 주제",
    
    livechat_chater_wechat_create:"위챗 공식 계정/미니 프로그램 추가",
    livechat_chater_wechat_edit:"위챗 공식 계정/미니 프로그램 수정",
    livechat_chater_domain_name_require:"웹 권한 도메인을 입력해주세요",
    livechat_chater_wechat_delete_default:"사용 중인 위챗 공식 계정/미니 프로그램은 삭제할 수 없습니다",
    
    link_create:"링크 추가",
    link_edit:"링크 수정",
    link_name_require:"링크 이름을 입력해주세요",
    link_url_require:"링크 주소를 입력해주세요",
    
    question_create:"질문 추가",
    question_edit:"질문 수정",
    question_subject_require:"질문을 입력해주세요",
    question_usertext_require:"답변을 입력해주세요",
    question_ord_require:"순서를 입력해주세요",
    
    quicktalk_create:"자주 쓰는 말 추가",
    quicktalk_edit:"자주 쓰는 말 수정",
    quicktalk_subject_require:"제목을 입력해주세요",
    quicktalk_usertext_require:"내용을 입력해주세요",
    quicktalk_ord_require:"순서를 입력해주세요",
    
    file_create:"파일 추가",
    file_edit:"파일 수정",
    file_name_require:"파일 이름을 입력해주세요",
    file_path_require:"파일 경로를 입력해주세요",
    
    service_port_set:"포트 설정",
    service_select_tip:"작업할 서비스를 선택해주세요",
    
    config_ios_title:"iOS 푸시 설정",
    config_clear_confim:"{days}일 전 데이터를 삭제하시겠습니까!",
    config_clear_tip:"데이터 삭제 후 복구할 수 없습니다",
    config_clear_days_error:"올바른 일수를 입력해주세요",
    config_clear_doing:"삭제 중입니다",
    config_clear_success:"삭제가 완료되었습니다",
    
    skin_cancel_doing:"스킨 적용을 취소하는 중입니다...",
    skin_set_doing:"스킨 설정을 적용하는 중입니다...",
    
    status_online:"온라인",
    status_offline:"오프라인",
    status_go_away:"자리 비움",
    status_mobile_online:"모바일 온라인",
    
    software_upgrade:"소프트웨어 업그레이드",
    
    rtc_console:"데이터 디렉터리가 올바르지 않습니다",
    
    doc_clipboardData:"링크 복사 성공",
    doc_jsclipboardData:"코드 복사 성공",
    
    text_delete_config:"파일을 삭제하시겠습니까?",
    
    lv_chat_file:"[파일]",
    lv_chat_location : "[위치]",
    lv_chat_pic:"[사진]",
    lv_chat_expression : "[이모티콘]",
    lv_chat_video:"[동영상]",
    lv_chat_voice:"[음성 메시지]",
    lv_chat_link:"[링크]",
    lv_chat_card:"[명함]",
    lv_voice_call:"[음성 통화]",
    lv_video_call:"[화상 통화]",
    
    lv_ChatGPT_warning:"ChatGPT apikey 오류!",
    
    doc_set:"권한 설정",
    user_select_text:"사용자를 선택해주세요",
    user_exists:"사용자 [{user}]이(가) 이미 존재합니다",
    user_curr_userid:"사용자 [{user}]은(는) 본인일 수 없습니다",
    text_loading:"로딩 중..." ,
    btn_delete:"삭제",
    onlinefile_text:"온라인 문서는 비워둘 수 없습니다",
    
    end:""
};


var serviceState = {

    running:"실행 중",
    stop:"중지됨",
    pause:"일시 중지됨",
    error:"알 수 없는 상태",
    unknown:"서비스를 열 수 없습니다"

};


var pushDataType = {
    org:"조직",
    user:"사용자",
    dept:"부서",
    group:"그룹",
    msg:"메시지"

};