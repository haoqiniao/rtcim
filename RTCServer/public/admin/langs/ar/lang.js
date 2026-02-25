var errors = {
    err_0:"خطأ غير معروف",
    err_10000:"خطأ في اتصال قاعدة البيانات",
    err_10009:"{name} لا يمكن أن يكون فارغًا",
    err_10008:"{name} موجود بالفعل",

    err_101001:"لا توجد صلاحيات",
    err_102001:"الحساب غير موجود",
    err_102002:"كلمة المرور خاطئة",
    err_102003:"الحساب معطل",
    err_102004:"الحساب ليس مسؤولًا",
    err_102005:"كود التحقق خاطئ",
    err_102006:"تجاوز عدد الأخطاء، تم حظر الدخول",
    err_102007:"لم تكن حسابات إدارة، لا يسمح بالوصول إلى النظام",

    err_102101:"المستخدم غير موجود",
    err_102102:"المستخدم موجود بالفعل",
    err_102103:"لا يمكن حذف المستخدم",
    err_102104:"لا يمكن أن يحتوي اسم المستخدم على أحرف صينية!",

    err_102201:"القسم غير موجود",
    err_102202:"القسم موجود بالفعل",
    err_102203:"فشل حذف القسم، قد يوجد قسم فرعي",
    err_102204:"عضو القسم موجود بالفعل",
    err_102205:"لا يمكن نقل القسم إلى العقدة الجذرية",
    err_102206:"لا يمكن نقل القسم إلى نفسه أو إلى عقدة الأ потом",
    err_102211:"لا يمكن إضافة أشخاص إلى عقدة النظام",
    err_102212:"لا يمكن تعيين الأشخاص إلى العقدة الجذرية",
    err_102213:"لا يمكن تعديل أو حذف عقدة النظام",
    err_102301:"الدور موجود بالفعل",
    err_102302:"الدور لا يمكن أن يكون فارغًا",
    err_102401:"العرض موجود بالفعل",
    err_102501:"الترخيص موجود بالفعل",
    err_102601:"يرجى تحديد الكائن المراد ضبطه",
    err_102701:"هذا القسم قد تم منحه الصلاحية بالفعل",

    err_999999:""
};


var cmds = {
    cmd_101:"بدء تشغيل خادم الرسائل",
    cmd_102:"إعادة تشغيل خادم الرسائل",
    cmd_103:"إيقاف خادم الرسائل",
    cmd_201:"بدء تشغيل خادم الصوت",
    cmd_202:"إعادة تشغيل خادم الصوت",
    cmd_203:"إيقاف خادم الصوت",
    cmd_301:"بدء تشغيل خادم المستندات",
    cmd_302:"إعادة تشغيل خادم المستندات",
    cmd_303:"إيقاف خادم الملفات",
    cmd_401:"بدء تشغيل خادم الملفات",
    cmd_402:"إعادة تشغيل خادم الملفات",
    cmd_403:"إيقاف خادم الملفات",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"ذكر",
    sex_2:"أنثى",
    yes:"نعم",
    no:"لا",

    btn_create:"إضافة جديد",
    btn_edit:"تعديل",
    btn_delete:"حذف",
    btn_close:"إغلاق",
    btn_clear:"مسح",
    btn_save:"حفظ",
    btn_set:"ضبط",
    btn_cancel:"إلغاء",
    
    text_loading:"جار التحميل..." ,
    text_uploading:"جار الرفع..." ,
    text_connecting:"جار الاتصال..." ,
    text_saveing:"جار الحفظ..." ,
    text_select_data:"يرجى تحديد البيانات",
    text_delete_confirm:"هل تريد بالتأكيد الحذف؟" ,
    text_clear_confirm:"هل تريد بالتأكيد المسح؟" ,
    text_norecord:"لا توجد بيانات" ,
    text_user_count:"إجمالي %1 مستخدم",
    text_op_success:"العملية نجحت",
    text_set_success:"الضبط نجح",
    text_tip:"تلميح",
    text_about:"حول",
    text_register:"معلومات التسجيل",
    text_status_success:"نجاح",
    text_status_fail:"فشل",
    text_allow:"السماح",
    text_disabled:"معطل",
    text_no_power:"لا توجد صلاحيات",
    
    pager_error_content:"المحتوى المدخل غير صحيح",
    pager_info:"الصفحة {PageIndex} / إجمالي {PageCount} صفحة، {PageSize} عنصر لكل صفحة ",
 
    
    vaild_special_char:"لا يسمح بادخال الأحرف الخاصة",
    valid_integer:"الرقم التسلسلي يجب أن يكون عددًا صحيحًا موجبًا",
    valid_select_file:"يرجى تحديد الملف для الرفع",
    valid_select_pic:"يرجى تحديد ملف الصورة",
    valid_select_file_limit:"يجب أن يكون نوع الملف أحد [{FileType}]",
    
    field_loginname:"الحساب",
    field_password:"كلمة المرور",
    field_username:"الاسم",
    field_sex:"الجنس",
    field_deparment:"القسم",
    field_job:"المنصب",
    field_mobile:"الهاتف المحمول",
    field_phone:"الهاتف",
    field_expiretime:"صالح دائمًا",
    
    dept:"القسم",
    dept_create:"إضافة قسم جديد",
    dept_edit:"تعديل القسم",
    dept_delete:"حذف القسم",
    dept_member:"أعضاء القسم",
    dept_move:"نقل القسم",
    dept_select:"اختر القسم",
    dept_set:"ضبط القسم",
    dept_select_text:"يرجى تحديد القسم",
    dept_member_move:"نقل إلى القسم" ,
    dept_member_copy:"نسخ إلى القسم",
    dept_set_member:"ضبط الأعضاء",
    dept_delete_confirm:"هل تريد حذف القسم",
    dept_root_delete_error:"لا يمكن حذف العقدة الجذرية",
    dept_move_error:"لا يمكن نقل العقدة الجذرية",
    dept_move_target_root:"لا يمكن تحديد العقدة الجذرية",
    dept_move_target_self:"لا يمكن نقلها إلى نفسها",
    
    user:"المستخدم",
    user_create:"إضافة مستخدم جديد",
    user_edit:"تعديل المستخدم",
    user_delete:"حذف المستخدم",
    user_set:"ضبط المستخدم",
    user_delete_confirm:"هل تريد حذف المستخدم",
    user_select_text:"يرجى تحديد المستخدم",
    user_attr:"تعديل السمات بالجملة",
    user_exists:"المستخدم [{user}] موجود بالفعل",
    user_select:"عدد المستخدمين المحددين كبير جدًا، يرجى التحميل بالتدريج",
    
    role:"الدور",
    role_create:"إضافة دور جديد",
    role_edit:"تعديل الدور",
    role_copy:"نسخ الدور",
    role_delete:"حذف الدور",
    role_set:"ضبط الدور",
    role_delete_system:"لا يسمح لحساب admin بهذه العملية",
    role_delete_default:"لا يمكن حذف الدور الافتراضي",
    role_create_batch_doing:"جار إنشاء الأدوار بالجملة، يرجى الانتظار قليلاً...",
    
    group_create:"إضافة مجموعة جديدة",
    group_edit:"تعديل المجموعة",
    group_delete:"حذف المجموعة",
    group_type_fixed:"مجموعة ثابتة",
    group_type_temp:"مجموعة شخصية",
    group_name_require:"يرجى إدخال اسم المجموعة",
    group_order_require_integer:"الرقم التسلسلي يجب أن يكون عددًا صحيحًا موجبًا",
    group_diskspace_require_integer:"حجم مساحة الت 공유 يجب أن يكون عددًا صحيحًا موجبًا",
    group_warning:"يجب أن يكون لأعضاء المجموعة 2 أشخاص على الأقل",
    
    grant_create:"إضافة صلاحية جديدة",
    grant_edit:"تعديل الصلاحية",
    grant_delete:"حذف الصلاحية",
    
    import_user:"استيراد المستخدمين",
    import_txt:"استيراد ملف التحقق",
    import_dept:"استيراد الأقسام",
    import_ad:"استيراد مستخدمي المجال",
    import_rtx:"استيراد مستخدمي rtx",
    import_plugins:"استيراد الإضافات",
    import_doing:"جار الاستيراد، يرجى الانتظار قليلاً...",
    import_success:"العملية نجحت، يرجى تحديث الصفحة لرؤية المحتوى",
    
    export_user:"تصدير المستخدمين",
    export_dept:"تصدير الأقسام",
    export_doing:"جار التصدير، يرجى الانتظار قليلاً...",
    export_fail:"فشل التصدير",
    export_user_require:"يرجى تحديد المستخدمين для التصدير",
    
    syncpush_org_success:"اكتمل الارسال",
    syncpush_org_doing:"جار الارسال، يرجى الانتظار قليلاً...",

    
    
    emp_pinyin_seting:"جار ضبط البينيين بالجملة، يرجى الانتظار قليلاً...",
    emp_deptpath_seting:"جار ضبط مسار مدير القسم بالجملة، يرجى الانتظار قليلاً...",
    emp_order_seting:"جار ضبط ترتيب الأفراد بالجملة، يرجى الانتظار قليلاً...",
    ace_set:"ضبط الصلاحيات",

    hl_config_save:"حفظ معلومات التكوين",

    push_create:"إضافة دفع جديد",
    push_edit:"تعديل الدفع",

    reg_success:"التسجيل ناجح",
    
    link_view:"عرض الرابط",
    
    pos_edit:"تعديل اللوحة",
    pos_create:"إضافة لوحة جديدة",
    pos_delete:"حذف اللوحة",
    pos_icon_tip:"حجم الأيقونة 16px*16px",
    pos_name_require:"يرجى إدخال اسم اللوحة",
    pos_icon_require:"يرجى رفع أيقونة اللوحة",

    client_edit:"تعديل العميل",
    client_create:"نشر العميل",
    client_name_require:"يرجى إدخال اسم العميل",
    client_version_require:"يرجى إدخال إصدار العميل",
    client_pack_require:"يرجى رفع حزمة تثبيت العميل!",
    client_uploading:"جار رفع حزمة التثبيت، يرجى الانتظار قليلاً...",
    
    doc_root_create:"إضافة دليل الجذر",
    doc_root_edit:"إضافة دليل الجذر",
    doc_dir_create:"إضافة دليل",
    doc_dir_edit:"تعديل الدليل",
    doc_dir_require:"يرجى تحديد الدليل",
    doc_dir_delete_confirm:"هل تريد بالتأكيد حذف {dir}؟",
    doc_dir_delete_fail:"فشل حذف دليل المستندات، قد يوجد دليل فرعي",
    doc_dir_clean:"تنظيف المجلد",
    doc_dir_warning1:"تم تنظيف المجلد بنجاح!",
    doc_dir_warning:"لا يمكن أن يكون الأعضاء فارغين!",
    doc_public_file:"المستندات العامة",
    
    livechat_status_open:"مفتوح",
    livechat_status_close:"مغلق",
    livechat_history_view:"عرض سجل المحادثة",
    livechat_chater_create:"إضافة مساعد خدمة العملاء",
    livechat_chater_edit:"تعديل مساعد خدمة العملاء",
    livechat_user_edit:"تعديل الزائر",
    livechat_code_bulid:"إنشاء كود الدعم",
    livechat_code_bulid_tip:"يرجى لصق الكود داخل مربع الإدخال على الصفحة الويب!",
    livechat_serverip:"يرجى إدخال عنوان الخادم",
    livechat_warning:"يجب أن يكون هناك على الأقل 1 مساعد خدمة العملاء متصلًا",
    livechat_edit:"الدعم المباشر",
    livechat_edit_reception_require_integer:"السعة القصوى لاستقبال العملاء يجب أن تكون عددًا صحيحًا موجبًا",
    
    livechat_blackip_create:"إضافة سجل IP إلى القائمة السوداء",
    livechat_blackip_edit:"تعديل سجل IP في القائمة السوداء",
    livechat_blackip_youid_require:"يرجى إدخال معرف الزائر",
    livechat_blackip_to_ip_require:"يرجى إدخال IP",
    livechat_blackip_create_ok:"تمت إضافة سجل IP إلى القائمة السوداء بنجاح",
    livechat_blackip_to_type3:"الدردشة الفردية",
    livechat_blackip_to_type6:"الدردشة الجماعية",
    
    livechat_chater_ro_create:"إضافة مدخل",
    livechat_chater_ro_edit:"تعديل المدخل",
    livechat_chater_ro_name_require:"يرجى إدخال اسم المدخل",
    livechat_chater_ro_order_require_integer:"الرقم التسلسلي يجب أن يكون عددًا صحيحًا موجبًا",
    livechat_chater_ro_warning:"لا يمكن أن يكون الأعضاء فارغين",
    
    livechat_user_ro_create:"إضافة علامة زائر",
    livechat_user_ro_edit:"تعديل علامة الزائر",
    livechat_user_ro_name_require:"يرجى إدخال اسم العلامة",
    livechat_user_ro_order_require_integer:"الرقم التسلسلي يجب أن يكون عددًا صحيحًا موجبًا",
    
    livechat_chater_theme_create:"إضافة موضوع المحادثة",
    livechat_chater_theme_edit:"تعديل موضوع المحادثة",
    livechat_chater_theme_name_require:"يرجى إدخال اسم موضوع المحادثة",
    livechat_chater_theme_order_require_integer:"الرقم التسلسلي يجب أن يكون عددًا صحيحًا موجبًا",
    livechat_chater_theme_ro1:"استخدام الموضوع",
    livechat_chater_theme_ro2:"الموضوعات السابقة",
    
    livechat_chater_domain_create:"إضافة النطاق بعد التحويل",
    livechat_chater_domain_edit:"تعديل النطاق بعد التحويل",
    livechat_chater_domain_name_require:"يرجى إدخال عنوان النطاق بعد تحويل الصفحة",
    livechat_chater_domain_order_require_integer:"الرقم التسلسلي يجب أن يكون عددًا صحيحًا موجبًا",
    livechat_chater_domain_delete_default:"لا يمكن إجراء هذه العملية على النطاق المستخدم",
    livechat_chater_domain_ro2:"الموضوعات السابقة",
    
    livechat_chater_wechat_create:"إضافة حساب واتساب الرسمي/تطبيق صغير",
    livechat_chater_wechat_edit:"تعديل حساب واتساب الرسمي/تطبيق صغير",
    livechat_chater_domain_name_require:"يرجى إدخال نطاق التفويض الويب",
    livechat_chater_wechat_delete_default:"لا يمكن حذف حساب واتساب الرسمي/تطبيق صغير المستخدم",
    
    link_create:"إضافة رابط",
    link_edit:"تعديل الرابط",
    link_name_require:"يرجى إدخال اسم الرابط",
    link_url_require:"يرجى إدخال عنوان الرابط",
    
    question_create:"إضافة سؤال",
    question_edit:"تعديل السؤال",
    question_subject_require:"يرجى إدخال السؤال",
    question_usertext_require:"يرجى إدخال الإجابة",
    question_ord_require:"يرجى إدخال الرقم التسلسلي",
    
    quicktalk_create:"إضافة نص متكرر الاستخدام",
    quicktalk_edit:"تعديل النص المتكرر الاستخدام",
    quicktalk_subject_require:"يرجى إدخال العنوان",
    quicktalk_usertext_require:"يرجى إدخال المحتوى",
    quicktalk_ord_require:"يرجى إدخال الرقم التسلسلي",
    
    file_create:"إضافة ملف",
    file_edit:"تعديل الملف",
    file_name_require:"يرجى إدخال اسم الملف",
    file_path_require:"يرجى إدخال مسار الملف",
    
    service_port_set:"ضبط المنفذ",
    service_select_tip:"يرجى تحديد الخدمة التي تريد العمل عليها",
    
    config_ios_title:"تكوين دفع iOS",
    config_clear_confim:"هل تريد حذف البيانات التي تزيد عن {days} يومًا!",
    config_clear_tip:"لا يمكن استعادة البيانات بعد الحذف",
    config_clear_days_error:"يرجى إدخال عدد الأيام الصحيح",
    config_clear_doing:"جار التنظيف",
    config_clear_success:"اكتمل التنظيف",
    
    skin_cancel_doing:"جار إلغاء تطبيق البشرة...",
    skin_set_doing:"جار تطبيق إعدادات البشرة...",
    
    status_online:"متصل",
    status_offline:"غير متصل",
    status_go_away:"مغادر",
    status_mobile_online:"موبايل متصل",
    
    software_upgrade:"ترقية البرنامج",
    
    rtc_console:"دليل البيانات غير صحيح",
    
    doc_clipboardData:"نسخ الرابط بنجاح",
    doc_jsclipboardData:"نسخ الكود بنجاح",
    
    text_delete_config:"هل تريد حذف الملف؟",
    
    lv_chat_file:"[ملف]",
    lv_chat_location : "[موقع]",
    lv_chat_pic:"[صورة]",
    lv_chat_expression : "[التعبيرات]",
    lv_chat_video:"[فيديو]",
    lv_chat_voice:"[رسالة صوتية]",
    lv_chat_link:"[رابط]",
    lv_chat_card:"[بطاقة]",
    lv_voice_call:"[مكالمة صوتية]",
    lv_video_call:"[مكالمة فيديو]",
    
    lv_ChatGPT_warning:"خطأ في مفتاح ChatGPT API!",
    
    doc_set:"ضبط الصلاحيات",
    user_select_text:"يرجى تحديد المستخدم",
    user_exists:"المستخدم [{user}] موجود بالفعل",
    user_curr_userid:"المستخدم [{user}] لا يمكن أن يكون نفسه",
    text_loading:"جار التحميل..." ,
    btn_delete:"حذف",
    onlinefile_text:"لا يمكن أن يكون المستندات онлайн فارغة",
    
    end:""
};


var serviceState = {

    running:"جار التشغيل",
    stop:"موقوف",
    pause:"متوقف مؤقتًا",
    error:"حالة غير معروفة",
    unknown:"خطأ في فتح الخدمة"

};


var pushDataType = {
    org:"المنظمة",
    user:"المستخدم",
    dept:"القسم",
    group:"المجموعة",
    msg:"الرسالة"

};