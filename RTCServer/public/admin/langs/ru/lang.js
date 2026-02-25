var errors = {
    err_0:"Неизвестная ошибка",
    err_10000:"Ошибка подключения к базе данных",
    err_10009:"{name} не может быть пустым",
    err_10008:"{name} уже существует",

    err_101001:"Нет разрешения",
    err_102001:"Аккаунт не существует",
    err_102002:"Неверный пароль",
    err_102003:"Аккаунт заблокирован",
    err_102004:"Аккаунт не администратор",
    err_102005:"Неверный код проверки",
    err_102006:"Превышено количество ошибок, вход заблокирован",
    err_102007:"Неадминистративный аккаунт, вход запрещен",

    err_102101:"Пользователь не существует",
    err_102102:"Пользователь уже существует",
    err_102103:"Пользователя нельзя удалить",
    err_102104:"Имя пользователя не может содержать китайские символы!",

    err_102201:"Отдел не существует",
    err_102202:"Отдел уже существует",
    err_102203:"Ошибка удаления отдела, возможно, есть подразделения",
    err_102204:"Член отдела уже существует",
    err_102205:"Нельзя переместить отдел в корневой узел",
    err_102206:"Нельзя переместить отдел в себя или в дочерние узлы",
    err_102211:"В системный узел нельзя добавлять людей",
    err_102212:"Нельзя помещать людей в корневой узел",
    err_102213:"Системный узел нельзя изменять или удалять",
    err_102301:"Роль уже существует",
    err_102302:"Роль не может быть пустой",
    err_102401:"Представление уже существует",
    err_102501:"Авторизация уже существует",
    err_102601:"Выберите объект для настройки",
    err_102701:"Этот отдел уже авторизован",

    err_999999:""
};


var cmds = {
    cmd_101:"Запустить сервер сообщений",
    cmd_102:"Перезапустить сервер сообщений",
    cmd_103:"Остановить сервер сообщений",
    cmd_201:"Запустить голосовой сервер",
    cmd_202:"Перезапустить голосовой сервер",
    cmd_203:"Остановить голосовой сервер",
    cmd_301:"Запустить сервер документов",
    cmd_302:"Перезапустить сервер документов",
    cmd_303:"Остановить файловый сервер",
    cmd_401:"Запустить файловый сервер",
    cmd_402:"Перезапустить файловый сервер",
    cmd_403:"Остановить файловый сервер",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"Мужской",
    sex_2:"Женский",
    yes:"Да",
    no:"Нет",

    btn_create:"Добавить",
    btn_edit:"Редактировать",
    btn_delete:"Удалить",
    btn_close:"Закрыть",
    btn_clear:"Очистить",
    btn_save:"Сохранить",
    btn_set:"Настроить",
    btn_cancel:"Отменить",
    
    text_loading:"Загрузка..." ,
    text_uploading:"Загрузка..." ,
    text_connecting:"Подключение..." ,
    text_saveing:"Сохранение..." ,
    text_select_data:"Выберите данные",
    text_delete_confirm:"Подтвердить удаление?" ,
    text_clear_confirm:"Подтвердить очистку?" ,
    text_norecord:"Нет данных" ,
    text_user_count:"Всего %1 пользователей",
    text_op_success:"Операция успешна",
    text_set_success:"Настройка успешна",
    text_tip:"Подсказка",
    text_about:"О программе",
    text_register:"Регистрационные данные",
    text_status_success:"Успех",
    text_status_fail:"Ошибка",
    text_allow:"Разрешить",
    text_disabled:"Отключено",
    text_no_power:"Нет разрешения",
    
    pager_error_content:"Неверный контент",
    pager_info:"Страница {PageIndex} / Всего {PageCount}, {PageSize} элементов на странице ",
 
    
    vaild_special_char:"Запрещены специальные символы",
    valid_integer:"Номер должен быть положительным целым числом",
    valid_select_file:"Выберите файл для загрузки",
    valid_select_pic:"Выберите изображение",
    valid_select_file_limit:"Тип файла должен быть одним из [{FileType}]",
    
    field_loginname:"Аккаунт",
    field_password:"Пароль",
    field_username:"Имя",
    field_sex:"Пол",
    field_deparment:"Отдел",
    field_job:"Должность",
    field_mobile:"Мобильный телефон",
    field_phone:"Телефон",
    field_expiretime:"Действителен постоянно",
    
    dept:"Отдел",
    dept_create:"Добавить отдел",
    dept_edit:"Редактировать отдел",
    dept_delete:"Удалить отдел",
    dept_member:"Члены отдела",
    dept_move:"Переместить отдел",
    dept_select:"Выбрать отдел",
    dept_set:"Настроить отдел",
    dept_select_text:"Выберите отдел",
    dept_member_move:"Переместить в отдел" ,
    dept_member_copy:"Копировать в отдел",
    dept_set_member:"Настроить членов",
    dept_delete_confirm:"Подтвердить удаление отдела",
    dept_root_delete_error:"Корневой узел нельзя удалить",
    dept_move_error:"Корневой узел нельзя переместить",
    dept_move_target_root:"Не выбирайте корневой узел",
    dept_move_target_self:"Нельзя переместить в себя",
    
    user:"Пользователь",
    user_create:"Добавить человека",
    user_edit:"Редактировать человека",
    user_delete:"Удалить человека",
    user_set:"Настроить человека",
    user_delete_confirm:"Подтвердить удаление пользователя",
    user_select_text:"Выберите пользователя",
    user_attr:"Массовое изменение атрибутов",
    user_exists:"Человек [{user}] уже существует",
    user_select:"Слишком много выбранных пользователей, загружайте по уровням",
    
    role:"Роль",
    role_create:"Добавить роль",
    role_edit:"Редактировать роль",
    role_copy:"Клонировать роль",
    role_delete:"Удалить роль",
    role_set:"Настроить роль",
    role_delete_system:"Операция не разрешена для аккаунта admin",
    role_delete_default:"Стандартную роль нельзя удалить",
    role_create_batch_doing:"Создание ролей пакетно, пожалуйста, подождите...",
    
    group_create:"Добавить группу",
    group_edit:"Редактировать группу",
    group_delete:"Удалить группу",
    group_type_fixed:"Фиксированная группа",
    group_type_temp:"Персональная группа",
    group_name_require:"Введите название группы",
    group_order_require_integer:"Порядковый номер должен быть положительным целым числом",
    group_diskspace_require_integer:"Размер общего пространства должен быть положительным целым числом",
    group_warning:"Группа должна иметь не менее 2 членов",
    
    grant_create:"Добавить авторизацию",
    grant_edit:"Редактировать авторизацию",
    grant_delete:"Удалить авторизацию",
    
    import_user:"Импортировать пользователей",
    import_txt:"Импортировать проверочный файл",
    import_dept:"Импортировать отделы",
    import_ad:"Импортировать доменные пользователи",
    import_rtx:"Импортировать пользователей rtx",
    import_plugins:"Импортировать плагины",
    import_doing:"Импорт выполняется, пожалуйста, подождите...",
    import_success:"Операция успешна, обновите страницу для просмотра",
    
    export_user:"Экспортировать пользователей",
    export_dept:"Экспортировать отделы",
    export_doing:"Экспорт выполняется, пожалуйста, подождите...",
    export_fail:"Экспорт не удался",
    export_user_require:"Выберите пользователей для экспорта",
    
    syncpush_org_success:"Отправка завершена",
    syncpush_org_doing:"Отправка выполняется, пожалуйста, подождите...",

    
    
    emp_pinyin_seting:"Массовая настройка пиньина, пожалуйста, подождите...",
    emp_deptpath_seting:"Массовая настройка пути начальника отдела, пожалуйста, подождите...",
    emp_order_seting:"Массовая настройка сортировки людей, пожалуйста, подождите...",
    ace_set:"Настроить разрешения",

    hl_config_save:"Сохранить настройки",

    push_create:"Добавить пуш",
    push_edit:"Редактировать пуш",

    reg_success:"Регистрация прошла успешно",
    
    link_view:"Просмотреть ссылку",
    
    pos_edit:"Редактировать значок",
    pos_create:"Добавить значок",
    pos_delete:"Удалить значок",
    pos_icon_tip:"Размер иконки: 16px*16px",
    pos_name_require:"Введите название значка",
    pos_icon_require:"Загрузите иконку значка",

    client_edit:"Редактировать клиент",
    client_create:"Опубликовать клиент",
    client_name_require:"Введите название клиента",
    client_version_require:"Введите версию клиента",
    client_pack_require:"Загрузите установочный пакет!",
    client_uploading:"Загрузка установочного пакета, пожалуйста, подождите...",
    
    doc_root_create:"Добавить корневой каталог",
    doc_root_edit:"Добавить корневой каталог",
    doc_dir_create:"Добавить каталог",
    doc_dir_edit:"Редактировать каталог",
    doc_dir_require:"Выберите каталог",
    doc_dir_delete_confirm:"Вы действительно хотите удалить {dir}?",
    doc_dir_delete_fail:"Ошибка удаления каталога, возможно, есть подкаталоги",
    doc_dir_clean:"Очистить папку",
    doc_dir_warning1:"Папка успешно очищена!",
    doc_dir_warning:"Члены не могут быть пустыми!",
    doc_public_file:"Общие документы",
    
    livechat_status_open:"Открыто",
    livechat_status_close:"Закрыто",
    livechat_history_view:"Просмотреть историю чата",
    livechat_chater_create:"Добавить оператора",
    livechat_chater_edit:"Редактировать оператора",
    livechat_user_edit:"Редактировать посетителя",
    livechat_code_bulid:"Сгенерировать код поддержки",
    livechat_code_bulid_tip:"Вставьте код на веб-страницу!",
    livechat_serverip:"Введите адрес сервера",
    livechat_warning:"По крайней мере 1 оператор онлайн",
    livechat_edit:"Онлайн-поддержка",
    livechat_edit_reception_require_integer:"Максимальная вместимость должна быть положительным целым числом",
    
    livechat_blackip_create:"Добавить IP в черный список",
    livechat_blackip_edit:"Редактировать IP в черном списке",
    livechat_blackip_youid_require:"Введите ID посетителя",
    livechat_blackip_to_ip_require:"Введите IP",
    livechat_blackip_create_ok:"Запись IP в черном списке успешно добавлена",
    livechat_blackip_to_type3:"Личный чат",
    livechat_blackip_to_type6:"Групповой чат",
    
    livechat_chater_ro_create:"Добавить вход",
    livechat_chater_ro_edit:"Редактировать вход",
    livechat_chater_ro_name_require:"Введите название входа",
    livechat_chater_ro_order_require_integer:"Порядковый номер должен быть положительным целым числом",
    livechat_chater_ro_warning:"Члены не могут быть пустыми",
    
    livechat_user_ro_create:"Добавить тег посетителя",
    livechat_user_ro_edit:"Редактировать тег посетителя",
    livechat_user_ro_name_require:"Введите название тега",
    livechat_user_ro_order_require_integer:"Порядковый номер должен быть положительным целым числом",
    
    livechat_chater_theme_create:"Добавить тему чата",
    livechat_chater_theme_edit:"Редактировать тему чата",
    livechat_chater_theme_name_require:"Введите название темы",
    livechat_chater_theme_order_require_integer:"Порядковый номер должен быть положительным целым числом",
    livechat_chater_theme_ro1:"Использовать тему",
    livechat_chater_theme_ro2:"Исторические темы",
    
    livechat_chater_domain_create:"Добавить домен перенаправления",
    livechat_chater_domain_edit:"Редактировать домен перенаправления",
    livechat_chater_domain_name_require:"Введите адрес домена после перенаправления",
    livechat_chater_domain_order_require_integer:"Порядковый номер должен быть положительным целым числом",
    livechat_chater_domain_delete_default:"Активный домен не может быть удален",
    livechat_chater_domain_ro2:"Исторические темы",
    
    livechat_chater_wechat_create:"Добавить официальный аккаунт/мини-приложение WeChat",
    livechat_chater_wechat_edit:"Редактировать официальный аккаунт/мини-приложение WeChat",
    livechat_chater_domain_name_require:"Введите домен веб-авторизации",
    livechat_chater_wechat_delete_default:"Активный официальный аккаунт/мини-приложение WeChat не может быть удален",
    
    link_create:"Добавить ссылку",
    link_edit:"Редактировать ссылку",
    link_name_require:"Введите название ссылки",
    link_url_require:"Введите адрес ссылки",
    
    question_create:"Добавить вопрос",
    question_edit:"Редактировать вопрос",
    question_subject_require:"Введите вопрос",
    question_usertext_require:"Введите ответ",
    question_ord_require:"Введите порядковый номер",
    
    quicktalk_create:"Добавить часто используемый текст",
    quicktalk_edit:"Редактировать часто используемый текст",
    quicktalk_subject_require:"Введите заголовок",
    quicktalk_usertext_require:"Введите содержимое",
    quicktalk_ord_require:"Введите порядковый номер",
    
    file_create:"Добавить файл",
    file_edit:"Редактировать файл",
    file_name_require:"Введите название файла",
    file_path_require:"Введите путь к файлу",
    
    service_port_set:"Настроить порт",
    service_select_tip:"Выберите службу для операции",
    
    config_ios_title:"Настройка пуша iOS",
    config_clear_confim:"Вы действительно хотите удалить данные старше {days} дней?",
    config_clear_tip:"Удаленные данные не могут быть восстановлены",
    config_clear_days_error:"Введите правильное количество дней",
    config_clear_doing:"Очистка выполняется...",
    config_clear_success:"Очистка завершена",
    
    skin_cancel_doing:"Отмена применения скина...",
    skin_set_doing:"Применение настроек скина...",
    
    status_online:"Онлайн",
    status_offline:"Оффлайн",
    status_go_away:"Отсутствует",
    status_mobile_online:"Мобильный онлайн",
    
    software_upgrade:"Обновление программного обеспечения",
    
    rtc_console:"Неверный путь к данным",
    
    doc_clipboardData:"Ссылка скопирована успешно",
    doc_jsclipboardData:"Код скопирован успешно",
    
    text_delete_config:"Удалить файл?",
    
    lv_chat_file:"[Файл]",
    lv_chat_location : "[Местоположение]",
    lv_chat_pic:"[Изображение]",
    lv_chat_expression : "[Эмодзи]",
    lv_chat_video:"[Видео]",
    lv_chat_voice:"[Голосовое сообщение]",
    lv_chat_link:"[Ссылка]",
    lv_chat_card:"[Карточка]",
    lv_voice_call:"[Голсовой звонок]",
    lv_video_call:"[Видеозвонок]",
    
    lv_ChatGPT_warning:"Ошибка API-ключа ChatGPT!",
    
    doc_set:"Настройка разрешений",
    user_select_text:"Выберите пользователя",
    user_exists:"Человек [{user}] уже существует",
    user_curr_userid:"Человек [{user}] не может быть самим собой",
    text_loading:"Загрузка..." ,
    btn_delete:"Удалить",
    onlinefile_text:"Онлайн-документ не может быть пустым",
    
    end:""
};


var serviceState = {

    running:"Работает",
    stop:"Остановлен",
    pause:"Приостановлен",
    error:"Неизвестный статус",
    unknown:"Ошибка при открытии службы"

};


var pushDataType = {
    org:"Организация",
    user:"Человек",
    dept:"Отдел",
    group:"Группа",
    msg:"Сообщение"

};