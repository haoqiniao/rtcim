var errors = {
    err_0:"अज्ञात त्रुटि",
    err_10000:"डेटाबेस कनेक्शन त्रुटि",
    err_10009:"{name} खाली नहीं हो सकता",
    err_10008:"{name} पहले से मौजूद है",

    err_101001:"अनुमति नहीं है",
    err_102001:"खाता मौजूद नहीं है",
    err_102002:"पासवर्ड गलत है",
    err_102003:"खाता अक्षम किया गया है",
    err_102004:"खाता प्रबंधक नहीं है",
    err_102005:"सत्यापन कोड गलत है",
    err_102006:"त्रुटियों की संख्या अधिक है, आपका लॉगिन प्रतिबंधित है",
    err_102007:"गैर-प्रबंधक खाता, सिस्टम में प्रवेश की अनुमति नहीं है",

    err_102101:"उपयोगकर्ता मौजूद नहीं है",
    err_102102:"उपयोगकर्ता पहले से मौजूद है",
    err_102103:"उपयोगकर्ता को हटाया नहीं जा सकता",
    err_102104:"उपयोगकर्ता नाम में चीनी वर्ण नहीं हो सकते!",

    err_102201:"विभाग मौजूद नहीं है",
    err_102202:"विभाग पहले से मौजूद है",
    err_102203:"विभाग हटाने में विफल, संभवतः उप-विभाग हैं",
    err_102204:"विभाग का सदस्य पहले से मौजूद है",
    err_102205:"विभाग को रूट नोड में नहीं ले जा सकते",
    err_102206:"विभाग को स्वयं या संतति नोड में नहीं ले जा सकते",
    err_102211:"सिस्टम नोड में व्यक्ति नहीं जोड़ सकते",
    err_102212:"रूट नोड में व्यक्ति सेट नहीं कर सकते",
    err_102213:"सिस्टम नोड को संशोधित या हटाया नहीं जा सकता",
    err_102301:"भूमिका पहले से मौजूद है",
    err_102302:"भूमिका खाली नहीं हो सकती",
    err_102401:"दृश्य पहले से मौजूद है",
    err_102501:"अनुमति पहले से मौजूद है",
    err_102601:"सेट करने के लिए ऑब्जेक्ट का चयन करें",
    err_102701:"यह विभाग पहले से ही अधिकृत किया गया है",

    err_999999:""
};


var cmds = {
    cmd_101:"संदेश सर्वर शुरू करें",
    cmd_102:"संदेश सर्वर को रीस्टार्ट करें",
    cmd_103:"संदेश सर्वर बंद करें",
    cmd_201:"वॉयस सर्वर शुरू करें",
    cmd_202:"वॉयस सर्वर को रीस्टार्ट करें",
    cmd_203:"वॉयस सर्वर बंद करें",
    cmd_301:"डॉक्यूमेंट सर्वर शुरू करें",
    cmd_302:"डॉक्यूमेंट सर्वर को रीस्टार्ट करें",
    cmd_303:"फ़ाइल सर्वर बंद करें",
    cmd_401:"फ़ाइल सर्वर शुरू करें",
    cmd_402:"फ़ाइल सर्वर को रीस्टार्ट करें",
    cmd_403:"फ़ाइल सर्वर बंद करें",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"पुरुष",
    sex_2:"महिला",
    yes:"हाँ",
    no:"नहीं",

    btn_create:"नया जोड़ें",
    btn_edit:"संपादित करें",
    btn_delete:"हटाना",
    btn_close:"बंद करें",
    btn_clear:"साफ़ करें",
    btn_save:"सहेजें",
    btn_set:"सेट करें",
    btn_cancel:"रद्द करें",
    
    text_loading:"लोड हो रहा है..." ,
    text_uploading:"अपलोड हो रहा है..." ,
    text_connecting:"कनेक्ट हो रहा है..." ,
    text_saveing:"सहेजा जा रहा है..." ,
    text_select_data:"डेटा का चयन करें",
    text_delete_confirm:"क्या आप वास्तव में हटाना चाहते हैं?" ,
    text_clear_confirm:"क्या आप वास्तव में साफ़ करना चाहते हैं?" ,
    text_norecord:"कोई डेटा नहीं" ,
    text_user_count:"कुल %1 उपयोगकर्ता",
    text_op_success:"ऑपरेशन सफल रहा",
    text_set_success:"सेटिंग सफल रही",
    text_tip:"सुझाव",
    text_about:"के बारे में",
    text_register:"पंजीकरण जानकारी",
    text_status_success:"सफल",
    text_status_fail:"विफल",
    text_allow:"अनुमति दें",
    text_disabled:"अक्षम",
    text_no_power:"अनुमति नहीं है",
    
    pager_error_content:"इनपुट सामग्री गलत है",
    pager_info:"पृष्ठ {PageIndex} / कुल {PageCount} पृष्ठ, प्रति पृष्ठ {PageSize}条 ",
 
    
    vaild_special_char:"कृपया अवैध वर्ण न输入 करें",
    valid_integer:"क्रमांक सकारात्मक पूर्णांक होना चाहिए",
    valid_select_file:"कृपया अपलोड करने के लिए फ़ाइल का चयन करें",
    valid_select_pic:"कृपया इमेज फ़ाइल का चयन करें",
    valid_select_file_limit:"फ़ाइल प्रकार [{FileType}] में से एक होना चाहिए",
    
    field_loginname:"खाता",
    field_password:"पासवर्ड",
    field_username:"नाम",
    field_sex:"लिंग",
    field_deparment:"विभाग",
    field_job:"नौकरी",
    field_mobile:"मोबाइल",
    field_phone:"फोन",
    field_expiretime:"सदैव के लिए मान्य",
    
    dept:"विभाग",
    dept_create:"नया विभाग जोड़ें",
    dept_edit:"विभाग संपादित करें",
    dept_delete:"विभाग हटाएं",
    dept_member:"विभाग के सदस्य",
    dept_move:"विभाग को स्थानांतरित करें",
    dept_select:"विभाग का चयन करें",
    dept_set:"विभाग सेट करें",
    dept_select_text:"कृपया विभाग का चयन करें",
    dept_member_move:"विभाग में स्थानांतरित करें" ,
    dept_member_copy:"विभाग में कॉपी करें",
    dept_set_member:"सदस्य सेट करें",
    dept_delete_confirm:"क्या विभाग को हटाना चाहते हैं",
    dept_root_delete_error:"रूट नोड को हटाया नहीं जा सकता",
    dept_move_error:"रूट नोड को स्थानांतरित नहीं किया जा सकता",
    dept_move_target_root:"रूट नोड का चयन नहीं करें",
    dept_move_target_self:"स्वयं को स्वयं में स्थानांतरित नहीं कर सकते",
    
    user:"उपयोगकर्ता",
    user_create:"नया व्यक्ति जोड़ें",
    user_edit:"व्यक्ति संपादित करें",
    user_delete:"व्यक्ति हटाएं",
    user_set:"व्यक्ति सेट करें",
    user_delete_confirm:"क्या उपयोगकर्ता को हटाना चाहते हैं",
    user_select_text:"कृपया उपयोगकर्ता का चयन करें",
    user_attr:"विशेषताओं को बैच में संशोधित करें",
    user_exists:"व्यक्ति [{user}] पहले से मौजूद है",
    user_select:"बहुत अधिक उपयोगकर्ता चुने गए हैं, कृपया स्तरों में लोड करें",
    
    role:"भूमिका",
    role_create:"नई भूमिका जोड़ें",
    role_edit:"भूमिका संपादित करें",
    role_copy:"भूमिका को क्लोन करें",
    role_delete:"भूमिका हटाएं",
    role_set:"भूमिका सेट करें",
    role_delete_system:"admin खाता इस ऑपरेशन की अनुमति नहीं देता",
    role_delete_default:"डिफ़ॉल्ट भूमिका को हटाया नहीं जा सकता",
    role_create_batch_doing:"भूमिकाओं को बैच में बना रहे हैं, कृपया कुछ समय प्रतीक्षा करें...",
    
    group_create:"नया समूह जोड़ें",
    group_edit:"समूह संपादित करें",
    group_delete:"समूह हटाएं",
    group_type_fixed:"फिक्स्ड ग्रुप",
    group_type_temp:"व्यक्तिगत समूह",
    group_name_require:"कृपया समूह का नाम输入 करें",
    group_order_require_integer:"क्रम संख्या सकारात्मक पूर्णांक होनी चाहिए",
    group_diskspace_require_integer:"साझा स्थान का आकार सकारात्मक पूर्णांक होना चाहिए",
    group_warning:"समूह के सदस्य कम से कम 2 व्यक्ति होने चाहिए",
    
    grant_create:"नई अनुमति जोड़ें",
    grant_edit:"अनुमति संपादित करें",
    grant_delete:"अनुमति हटाएं",
    
    import_user:"उपयोगकर्ताओं को आयात करें",
    import_txt:"प्रमाणन फ़ाइल आयात करें",
    import_dept:"विभागों को आयात करें",
    import_ad:"डोमेन उपयोगकर्ताओं को आयात करें",
    import_rtx:"rtx उपयोगकर्ताओं को आयात करें",
    import_plugins:"प्लगइन आयात करें",
    import_doing:"आयात किया जा रहा है, कृपया कुछ समय प्रतीक्षा करें...",
    import_success:"ऑपरेशन सफल रहा, कृपया पृष्ठ को रिफ्रेश करके सामग्री देखें",
    
    export_user:"उपयोगकर्ताओं को निर्यात करें",
    export_dept:"विभागों को निर्यात करें",
    export_doing:"निर्यात किया जा रहा है, कृपया कुछ समय प्रतीक्षा करें...",
    export_fail:"निर्यात विफल",
    export_user_require:"कृपया निर्यात करने के लिए उपयोगकर्ताओं का चयन करें",
    
    syncpush_org_success:"पुश पूरा हो गया",
    syncpush_org_doing:"पुश किया जा रहा है, कृपया कुछ समय प्रतीक्षा करें...",

    
    
    emp_pinyin_seting:"पिनयिन को बैच में सेट किया जा रहा है, कृपया कुछ समय प्रतीक्षा करें...",
    emp_deptpath_seting:"विभाग पथ को बैच में सेट किया जा रहा है, कृपया कुछ समय प्रतीक्षा करें...",
    emp_order_seting:"व्यक्तियों के क्रम को बैच में सेट किया जा रहा है, कृपया कुछ समय प्रतीक्षा करें...",
    ace_set:"अनुमति सेट करें",

    hl_config_save:"कॉन्फ़िगरेशन जानकारी सहेजें",

    push_create:"नया पुश जोड़ें",
    push_edit:"पुश संपादित करें",

    reg_success:"पंजीकरण सफल रहा",
    
    link_view:"लिंक देखें",
    
    pos_edit:"नामपट्टी संपादित करें",
    pos_create:"नामपट्टी जोड़ें",
    pos_delete:"नामपट्टी हटाएं",
    pos_icon_tip:"आइकन का आकार 16px*16px है",
    pos_name_require:"कृपया नामपट्टी का नाम输入 करें",
    pos_icon_require:"कृपया नामपट्टी आइकन अपलोड करें",

    client_edit:"क्लाइंट संपादित करें",
    client_create:"क्लाइंट प्रकाशित करें",
    client_name_require:"कृपया क्लाइंट का नाम输入 करें",
    client_version_require:"कृपया क्लाइंट संस्करण输入 करें",
    client_pack_require:"कृपया क्लाइंट इंस्टॉलेशन पैकेज अपलोड करें!",
    client_uploading:"इंस्टॉलेशन पैकेज अपलोड किया जा रहा है, कृपया कुछ समय प्रतीक्षा करें...",
    
    doc_root_create:"रूट डायरेक्टरी जोड़ें",
    doc_root_edit:"रूट डायरेक्टरी जोड़ें",
    doc_dir_create:"डायरेक्टरी जोड़ें",
    doc_dir_edit:"डायरेक्टरी संपादित करें",
    doc_dir_require:"कृपया डायरेक्टरी का चयन करें",
    doc_dir_delete_confirm:"क्या आप वास्तव में {dir} को हटाना चाहते हैं?",
    doc_dir_delete_fail:"डॉक्यूमेंट डायरेक्टरी हटाने में विफल, संभवतः उप-डायरेक्टरी हैं",
    doc_dir_clean:"फ़ोल्डर साफ़ करें",
    doc_dir_warning1:"फ़ोल्डर सफलतापूर्वक साफ़ हो गया!",
    doc_dir_warning:"सदस्य खाली नहीं हो सकते!",
    doc_public_file:"सार्वजनिक दस्तावेज़",
    
    livechat_status_open:"खुला",
    livechat_status_close:"बंद",
    livechat_history_view:"चैट इतिहास देखें",
    livechat_chater_create:"सेवाकार्यकर्ता जोड़ें",
    livechat_chater_edit:"सेवाकार्यकर्ता संपादित करें",
    livechat_user_edit:"मेहमान संपादित करें",
    livechat_code_bulid:"सपोर्ट कोड जनरेट करें",
    livechat_code_bulid_tip:"कृपया इनपुट बॉक्स के भीतर कोड को वेबपेज में पेस्ट करें!",
    livechat_serverip:"कृपया सर्वर पता输入 करें",
    livechat_warning:"ऑनलाइन सपोर्ट में कम से कम 1 व्यक्ति होना चाहिए",
    livechat_edit:"ऑनलाइन सपोर्ट",
    livechat_edit_reception_require_integer:"अधिकतम स्वागत क्षमता सकारात्मक पूर्णांक होनी चाहिए",
    
    livechat_blackip_create:"ब्लैकलिस्ट आईपी रिकॉर्ड जोड़ें",
    livechat_blackip_edit:"ब्लैकलिस्ट आईपी रिकॉर्ड संपादित करें",
    livechat_blackip_youid_require:"कृपया मेहमान आईडी输入 करें",
    livechat_blackip_to_ip_require:"कृपया आईपी输入 करें",
    livechat_blackip_create_ok:"ब्लैकलिस्ट आईपी रिकॉर्ड सफलतापूर्वक जोड़ा गया",
    livechat_blackip_to_type3:"सिंगल चैट",
    livechat_blackip_to_type6:"ग्रुप चैट",
    
    livechat_chater_ro_create:"प्रवेश जोड़ें",
    livechat_chater_ro_edit:"प्रवेश संपादित करें",
    livechat_chater_ro_name_require:"कृपया प्रवेश का नाम输入 करें",
    livechat_chater_ro_order_require_integer:"क्रम संख्या सकारात्मक पूर्णांक होनी चाहिए",
    livechat_chater_ro_warning:"सदस्य खाली नहीं हो सकते",
    
    livechat_user_ro_create:"मेहमान टैग जोड़ें",
    livechat_user_ro_edit:"मेहमान टैग संपादित करें",
    livechat_user_ro_name_require:"कृपया टैग नाम输入 करें",
    livechat_user_ro_order_require_integer:"क्रम संख्या सकारात्मक पूर्णांक होनी चाहिए",
    
    livechat_chater_theme_create:"चैट थीम जोड़ें",
    livechat_chater_theme_edit:"चैट थीम संपादित करें",
    livechat_chater_theme_name_require:"कृपया चैट थीम नाम输入 करें",
    livechat_chater_theme_order_require_integer:"क्रम संख्या सकारात्मक पूर्णांक होनी चाहिए",
    livechat_chater_theme_ro1:"थीम का उपयोग करें",
    livechat_chater_theme_ro2:"ऐतिहासिक थीम",
    
    livechat_chater_domain_create:"रीडायरेक्शन के बाद डोमेन जोड़ें",
    livechat_chater_domain_edit:"रीडायरेक्शन के बाद डोमेन संपादित करें",
    livechat_chater_domain_name_require:"कृपया पेज रीडायरेक्शन के बाद डोमेन पता输入 करें",
    livechat_chater_domain_order_require_integer:"क्रम संख्या सकारात्मक पूर्णांक होनी चाहिए",
    livechat_chater_domain_delete_default:"उपयोग में डोमेन को हटाया नहीं जा सकता",
    livechat_chater_domain_ro2:"ऐतिहासिक थीम",
    
    livechat_chater_wechat_create:"वीकैट आधिकारिक खाता/मिनी प्रोग्राम जोड़ें",
    livechat_chater_wechat_edit:"वीकैट आधिकारिक खाता/मिनी प्रोग्राम संपादित करें",
    livechat_chater_domain_name_require:"कृपया वेब प्राधिकरण डोमेन输入 करें",
    livechat_chater_wechat_delete_default:"उपयोग में वीकैट आधिकारिक खाता/मिनी प्रोग्राम को हटाया नहीं जा सकता",
    
    link_create:"लिंक जोड़ें",
    link_edit:"लिंक संपादित करें",
    link_name_require:"कृपया लिंक नाम输入 करें",
    link_url_require:"कृपया लिंक पता输入 करें",
    
    question_create:"प्रश्न जोड़ें",
    question_edit:"प्रश्न संपादित करें",
    question_subject_require:"कृपया प्रश्न输入 करें",
    question_usertext_require:"कृपया उत्तर输入 करें",
    question_ord_require:"कृपया क्रम संख्या输入 करें",
    
    quicktalk_create:"आमतौर पर उपयोग किए जाने वाले पाठ जोड़ें",
    quicktalk_edit:"आमतौर पर उपयोग किए जाने वाले पाठ को संपादित करें",
    quicktalk_subject_require:"कृपया शीर्षक输入 करें",
    quicktalk_usertext_require:"कृपया सामग्री输入 करें",
    quicktalk_ord_require:"कृपया क्रम संख्या输入 करें",
    
    file_create:"फ़ाइल जोड़ें",
    file_edit:"फ़ाइल संपादित करें",
    file_name_require:"कृपया फ़ाइल नाम输入 करें",
    file_path_require:"कृपया फ़ाइल पथ输入 करें",
    
    service_port_set:"पोर्ट सेट करें",
    service_select_tip:"कृपया ऑपरेशन करने वाली सेवा का चयन करें",
    
    config_ios_title:"iOS पुश कॉन्फ़िगरेशन",
    config_clear_confim:"क्या आप {days} दिन पहले के डेटा को हटाना चाहते हैं!",
    config_clear_tip:"डेटा हटाने के बाद इसे पुनर्स्थापित नहीं किया जा सकता",
    config_clear_days_error:"कृपया सही दिन数输入 करें",
    config_clear_doing:"सफाई की जा रही है",
    config_clear_success:"सफाई पूरी हो गई",
    
    skin_cancel_doing:"स्किन एप्लिकेशन को रद्द किया जा रहा है...",
    skin_set_doing:"स्किन सेटिंग्स लागू की जा रही हैं...",
    
    status_online:"ऑनलाइन",
    status_offline:"ऑफ़लाइन",
    status_go_away:"छोड़कर गया",
    status_mobile_online:"मोबाइल ऑनलाइन",
    
    software_upgrade:"सॉफ्टवेयर अपग्रेड",
    
    rtc_console:"डेटा डायरेक्टरी सही नहीं है",
    
    doc_clipboardData:"लिंक कॉपी सफल",
    doc_jsclipboardData:"कोड कॉपी सफल",
    
    text_delete_config:"क्या फ़ाइल को हटाना है?",
    
    lv_chat_file:"[फ़ाइल]",
    lv_chat_location : "[स्थान]",
    lv_chat_pic:"[चित्र]",
    lv_chat_expression : "[अभिव्यक्ति]",
    lv_chat_video:"[वीडियो]",
    lv_chat_voice:"[वॉयस मैसेज]",
    lv_chat_link:"[लिंक]",
    lv_chat_card:"[कार्ड]",
    lv_voice_call:"[वॉयस कॉल]",
    lv_video_call:"[वीडियो कॉल]",
    
    lv_ChatGPT_warning:"ChatGPT apikey त्रुटि!",
    
    doc_set:"अनुमति सेटिंग",
    user_select_text:"कृपया उपयोगकर्ता का चयन करें",
    user_exists:"व्यक्ति [{user}] पहले से मौजूद है",
    user_curr_userid:"व्यक्ति [{user}] स्वयं नहीं हो सकता",
    text_loading:"लोड हो रहा है..." ,
    btn_delete:"हटाना",
    onlinefile_text:"ऑनलाइन दस्तावेज़ खाली नहीं हो सकता",
    
    end:""
};


var serviceState = {

    running:"चल रहा है",
    stop:"रुका हुआ है",
    pause:"रुका हुआ है",
    error:"अज्ञात स्थिति",
    unknown:"सेवा खोलने में त्रुटि"

};


var pushDataType = {
    org:"संगठन",
    user:"व्यक्ति",
    dept:"विभाग",
    group:"समूह",
    msg:"संदेश"

};