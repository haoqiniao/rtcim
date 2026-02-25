var errors = {
    err_0:"Unbekannter Fehler",
    err_10000:"Datenbankverbindungsfehler",
    err_10009:"{name} darf nicht leer sein",
    err_10008:"{name} existiert bereits",

    err_101001:"Keine Berechtigung",
    err_102001:"Konto existiert nicht",
    err_102002:"Falsches Passwort",
    err_102003:"Konto deaktiviert",
    err_102004:"Konto ist kein Administrator",
    err_102005:"Verifizierungscode falsch",
    err_102006:"Fehleranzahl überschritten, Login gesperrt",
    err_102007:"Nicht-Administratorkonto, Zugriff verweigert",

    err_102101:"Benutzer existiert nicht",
    err_102102:"Benutzer existiert bereits",
    err_102103:"Benutzer kann nicht gelöscht werden",
    err_102104:"Benutzername darf keine chinesischen Zeichen enthalten!",

    err_102201:"Abteilung existiert nicht",
    err_102202:"Abteilung existiert bereits",
    err_102203:"Löschung fehlgeschlagen, eventuell Unterabteilungen",
    err_102204:"Abteilungsmitglied existiert bereits",
    err_102205:"Kann nicht zur Wurzel verschoben werden",
    err_102206:"Kann nicht zu sich selbst oder Unterknoten verschoben werden",
    err_102211:"Systemknoten erlaubt keine Personenhinzufügung",
    err_102212:"Personen können nicht im Wurzelknoten platziert werden",
    err_102213:"Systemknoten kann nicht geändert/gelöscht werden",
    err_102301:"Rolle existiert bereits",
    err_102302:"Rolle darf nicht leer sein",
    err_102401:"Ansicht existiert bereits",
    err_102501:"Berechtigung existiert bereits",
    err_102601:"Wählen Sie das zu konfigurierende Objekt",
    err_102701:"Abteilung bereits autorisiert",

    err_999999:""
};


var cmds = {
    cmd_101:"Nachrichtenserver starten",
    cmd_102:"Nachrichtenserver neu starten",
    cmd_103:"Nachrichtenserver beenden",
    cmd_201:"Sprachserver starten",
    cmd_202:"Sprachserver neu starten",
    cmd_203:"Sprachserver beenden",
    cmd_301:"Dokumentserver starten",
    cmd_302:"Dokumentserver neu starten",
    cmd_303:"Dateiserver beenden",
    cmd_401:"Dateiserver starten",
    cmd_402:"Dateiserver neu starten",
    cmd_403:"Dateiserver beenden",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"Männlich",
    sex_2:"Weiblich",
    yes:"Ja",
    no:"Nein",

    btn_create:"Hinzufügen",
    btn_edit:"Bearbeiten",
    btn_delete:"Löschen",
    btn_close:"Schließen",
    btn_clear:"Löschen",
    btn_save:"Speichern",
    btn_set:"Einrichten",
    btn_cancel:"Abbrechen",
    
    text_loading:"Lädt..." ,
    text_uploading:"Lädt hoch..." ,
    text_connecting:"Verbinden..." ,
    text_saveing:"Speichert..." ,
    text_select_data:"Daten auswählen",
    text_delete_confirm:"Löschen bestätigen?" ,
    text_clear_confirm:"Löschen bestätigen?" ,
    text_norecord:"Keine Daten" ,
    text_user_count:"Gesamt %1 Benutzer",
    text_op_success:"Operation erfolgreich",
    text_set_success:"Einrichtung erfolgreich",
    text_tip:"Hinweis",
    text_about:"Über",
    text_register:"Registrierungsinformationen",
    text_status_success:"Erfolg",
    text_status_fail:"Fehler",
    text_allow:"Erlauben",
    text_disabled:"Deaktiviert",
    text_no_power:"Keine Berechtigung",
    
    pager_error_content:"Ungültiger Inhalt",
    pager_info:"Seite {PageIndex} / Gesamt {PageCount}, {PageSize} Einträge pro Seite ",
 
    
    vaild_special_char:"Ungültige Zeichen nicht erlaubt",
    valid_integer:"Nummer muss positive ganze Zahl sein",
    valid_select_file:"Wählen Sie die hochzuladende Datei",
    valid_select_pic:"Wählen Sie Bilddatei",
    valid_select_file_limit:"Dateityp muss einer der [{FileType}] sein",
    
    field_loginname:"Konto",
    field_password:"Passwort",
    field_username:"Name",
    field_sex:"Geschlecht",
    field_deparment:"Abteilung",
    field_job:"Position",
    field_mobile:"Mobiltelefon",
    field_phone:"Telefon",
    field_expiretime:"Dauerhaft gültig",
    
    dept:"Abteilung",
    dept_create:"Abteilung hinzufügen",
    dept_edit:"Abteilung bearbeiten",
    dept_delete:"Abteilung löschen",
    dept_member:"Abteilungsmitglieder",
    dept_move:"Abteilung verschieben",
    dept_select:"Abteilung auswählen",
    dept_set:"Abteilung einrichten",
    dept_select_text:"Abteilung auswählen",
    dept_member_move:"Zu Abteilung verschieben" ,
    dept_member_copy:"Zu Abteilung kopieren",
    dept_set_member:"Mitglieder einrichten",
    dept_delete_confirm:"Abteilung löschen bestätigen",
    dept_root_delete_error:"Wurzelknoten kann nicht gelöscht werden",
    dept_move_error:"Wurzelknoten kann nicht verschoben werden",
    dept_move_target_root:"Wurzelknoten nicht auswählen",
    dept_move_target_self:"Kann nicht zu sich selbst verschoben werden",
    
    user:"Benutzer",
    user_create:"Person hinzufügen",
    user_edit:"Person bearbeiten",
    user_delete:"Person löschen",
    user_set:"Person einrichten",
    user_delete_confirm:"Benutzer löschen bestätigen",
    user_select_text:"Benutzer auswählen",
    user_attr:"Attribute in Batch ändern",
    user_exists:"Person [{user}] existiert bereits",
    user_select:"Zu viele ausgewählte Benutzer, stufenweise laden",
    
    role:"Rolle",
    role_create:"Rolle hinzufügen",
    role_edit:"Rolle bearbeiten",
    role_copy:"Rolle klonen",
    role_delete:"Rolle löschen",
    role_set:"Rolle einrichten",
    role_delete_system:"Operation für admin-Konto nicht erlaubt",
    role_delete_default:"Standardrolle kann nicht gelöscht werden",
    role_create_batch_doing:"Rollen werden im Batch erstellt, bitte warten...",
    
    group_create:"Gruppe hinzufügen",
    group_edit:"Gruppe bearbeiten",
    group_delete:"Gruppe löschen",
    group_type_fixed:"Feste Gruppe",
    group_type_temp:"Persönliche Gruppe",
    group_name_require:"Geben Sie Gruppenname ein",
    group_order_require_integer:"Reihennummer muss positive ganze Zahl sein",
    group_diskspace_require_integer:"Freigabegröße muss positive ganze Zahl sein",
    group_warning:"Gruppe muss mindestens 2 Mitglieder haben",
    
    grant_create:"Berechtigung hinzufügen",
    grant_edit:"Berechtigung bearbeiten",
    grant_delete:"Berechtigung löschen",
    
    import_user:"Benutzer importieren",
    import_txt:"Überprüfungsdatei importieren",
    import_dept:"Abteilungen importieren",
    import_ad:"Domänenbenutzer importieren",
    import_rtx:"RTX-Benutzer importieren",
    import_plugins:"Plugins importieren",
    import_doing:"Importiert, bitte warten...",
    import_success:"Operation erfolgreich, Seite aktualisieren zum Anzeigen",
    
    export_user:"Benutzer exportieren",
    export_dept:"Abteilungen exportieren",
    export_doing:"Exportiert, bitte warten...",
    export_fail:"Export fehlgeschlagen",
    export_user_require:"Wählen Sie zu exportierende Benutzer",
    
    syncpush_org_success:"Push abgeschlossen",
    syncpush_org_doing:"Push wird durchgeführt, bitte warten...",

    
    
    emp_pinyin_seting:"Pinyin wird im Batch eingerichtet, bitte warten...",
    emp_deptpath_seting:"Abteilungsleiterpfad wird im Batch eingerichtet, bitte warten...",
    emp_order_seting:"Personenreihenfolge wird im Batch eingerichtet, bitte warten...",
    ace_set:"Berechtigungen einrichten",

    hl_config_save:"Konfiguration speichern",

    push_create:"Push hinzufügen",
    push_edit:"Push bearbeiten",

    reg_success:"Registrierung erfolgreich",
    
    link_view:"Link anzeigen",
    
    pos_edit:"Plakette bearbeiten",
    pos_create:"Plakette hinzufügen",
    pos_delete:"Plakette löschen",
    pos_icon_tip:"Icon-Größe: 16px*16px",
    pos_name_require:"Geben Sie Plakettennamen ein",
    pos_icon_require:"Laden Sie Icon hoch",

    client_edit:"Client bearbeiten",
    client_create:"Client veröffentlichen",
    client_name_require:"Geben Sie Clientnamen ein",
    client_version_require:"Geben Sie Clientversion ein",
    client_pack_require:"Laden Sie Installationspaket hoch!",
    client_uploading:"Installationspaket wird hochgeladen, bitte warten...",
    
    doc_root_create:"Wurzelverzeichnis hinzufügen",
    doc_root_edit:"Wurzelverzeichnis hinzufügen",
    doc_dir_create:"Verzeichnis hinzufügen",
    doc_dir_edit:"Verzeichnis bearbeiten",
    doc_dir_require:"Verzeichnis auswählen",
    doc_dir_delete_confirm:"Möchten Sie {dir} wirklich löschen?",
    doc_dir_delete_fail:"Löschung fehlgeschlagen, eventuell Unterverzeichnisse",
    doc_dir_clean:"Ordner bereinigen",
    doc_dir_warning1:"Ordner erfolgreich bereinigt!",
    doc_dir_warning:"Mitglieder dürfen nicht leer sein!",
    doc_public_file:"Öffentliche Dokumente",
    
    livechat_status_open:"Offen",
    livechat_status_close:"Geschlossen",
    livechat_history_view:"Chatverlauf anzeigen",
    livechat_chater_create:"Kundenberater hinzufügen",
    livechat_chater_edit:"Kundenberater bearbeiten",
    livechat_user_edit:"Besucher bearbeiten",
    livechat_code_bulid:"Kundenberater-Code generieren",
    livechat_code_bulid_tip:"Fügen Sie den Code in die Webseite ein!",
    livechat_serverip:"Geben Sie Serveradresse ein",
    livechat_warning:"Mindestens 1 online-Kundenberater",
    livechat_edit:"Online-Kundenberatung",
    livechat_edit_reception_require_integer:"Maximale Empfangskapazität muss positive ganze Zahl sein",
    
    livechat_blackip_create:"IP zur Blacklist hinzufügen",
    livechat_blackip_edit:"Blacklist-IP bearbeiten",
    livechat_blackip_youid_require:"Geben Sie Besucher-ID ein",
    livechat_blackip_to_ip_require:"Geben Sie IP ein",
    livechat_blackip_create_ok:"Blacklist-IP-Eintrag erfolgreich hinzugefügt",
    livechat_blackip_to_type3:"Einzelchat",
    livechat_blackip_to_type6:"Gruppenchat",
    
    livechat_chater_ro_create:"Eingang hinzufügen",
    livechat_chater_ro_edit:"Eingang bearbeiten",
    livechat_chater_ro_name_require:"Geben Sie Eingangsnamen ein",
    livechat_chater_ro_order_require_integer:"Reihennummer muss positive ganze Zahl sein",
    livechat_chater_ro_warning:"Mitglieder dürfen nicht leer sein",
    
    livechat_user_ro_create:"Besucher-Tag hinzufügen",
    livechat_user_ro_edit:"Besucher-Tag bearbeiten",
    livechat_user_ro_name_require:"Geben Sie Tag-Namen ein",
    livechat_user_ro_order_require_integer:"Reihennummer muss positive ganze Zahl sein",
    
    livechat_chater_theme_create:"Chat-Theme hinzufügen",
    livechat_chater_theme_edit:"Chat-Theme bearbeiten",
    livechat_chater_theme_name_require:"Geben Sie Theme-Namen ein",
    livechat_chater_theme_order_require_integer:"Reihennummer muss positive ganze Zahl sein",
    livechat_chater_theme_ro1:"Theme verwenden",
    livechat_chater_theme_ro2:"Historische Themes",
    
    livechat_chater_domain_create:"Weiterleitungsdomäne hinzufügen",
    livechat_chater_domain_edit:"Weiterleitungsdomäne bearbeiten",
    livechat_chater_domain_name_require:"Geben Sie Domänenadresse nach Weiterleitung ein",
    livechat_chater_domain_order_require_integer:"Reihennummer muss positive ganze Zahl sein",
    livechat_chater_domain_delete_default:"Aktive Domäne kann nicht gelöscht werden",
    livechat_chater_domain_ro2:"Historische Themes",
    
    livechat_chater_wechat_create:"WeChat-Offizielles Konto/Mini-Programm hinzufügen",
    livechat_chater_wechat_edit:"WeChat-Offizielles Konto/Mini-Programm bearbeiten",
    livechat_chater_domain_name_require:"Geben Sie Web-Autorisierungsdomäne ein",
    livechat_chater_wechat_delete_default:"Aktives WeChat-Konto/Mini-Programm kann nicht gelöscht werden",
    
    link_create:"Link hinzufügen",
    link_edit:"Link bearbeiten",
    link_name_require:"Geben Sie Linknamen ein",
    link_url_require:"Geben Sie Linkadresse ein",
    
    question_create:"Frage hinzufügen",
    question_edit:"Frage bearbeiten",
    question_subject_require:"Geben Sie die Frage ein",
    question_usertext_require:"Geben Sie die Antwort ein",
    question_ord_require:"Geben Sie Reihennummer ein",
    
    quicktalk_create:"Häufig verwendeter Text hinzufügen",
    quicktalk_edit:"Häufig verwendeter Text bearbeiten",
    quicktalk_subject_require:"Geben Sie Titel ein",
    quicktalk_usertext_require:"Geben Sie Inhalt ein",
    quicktalk_ord_require:"Geben Sie Reihennummer ein",
    
    file_create:"Datei hinzufügen",
    file_edit:"Datei bearbeiten",
    file_name_require:"Geben Sie Dateinamen ein",
    file_path_require:"Geben Sie Dateipfad ein",
    
    service_port_set:"Port einrichten",
    service_select_tip:"Wählen Sie den auszuführenden Dienst",
    
    config_ios_title:"iOS-Push-Konfiguration",
    config_clear_confim:"Möchten Sie Daten älter als {days} Tage wirklich löschen?",
    config_clear_tip:"Gelöschte Daten können nicht wiederhergestellt werden",
    config_clear_days_error:"Geben Sie gültige Anzahl Tage ein",
    config_clear_doing:"Bereinigt...",
    config_clear_success:"Bereinigung abgeschlossen",
    
    skin_cancel_doing:"Skin-Anwendung wird abgebrochen...",
    skin_set_doing:"Skin-Einstellungen werden angewendet...",
    
    status_online:"Online",
    status_offline:"Offline",
    status_go_away:"Abwesend",
    status_mobile_online:"Mobil online",
    
    software_upgrade:"Software-Upgrade",
    
    rtc_console:"Datenpfad ungültig",
    
    doc_clipboardData:"Link erfolgreich kopiert",
    doc_jsclipboardData:"Code erfolgreich kopiert",
    
    text_delete_config:"Datei löschen?",
    
    lv_chat_file:"[Datei]",
    lv_chat_location : "[Standort]",
    lv_chat_pic:"[Bild]",
    lv_chat_expression : "[Emoji]",
    lv_chat_video:"[Video]",
    lv_chat_voice:"[Sprachbotschaft]",
    lv_chat_link:"[Link]",
    lv_chat_card:"[Karte]",
    lv_voice_call:"[Sprachruf]",
    lv_video_call:"[Videoruf]",
    
    lv_ChatGPT_warning:"ChatGPT-API-Schlüssel fehlerhaft!",
    
    doc_set:"Berechtigungs Einrichtung",
    user_select_text:"Benutzer auswählen",
    user_exists:"Person [{user}] existiert bereits",
    user_curr_userid:"Person [{user}] kann nicht sich selbst sein",
    text_loading:"Lädt..." ,
    btn_delete:"Löschen",
    onlinefile_text:"Online-Dokument darf nicht leer sein",
    
    end:""
};


var serviceState = {

    running:"Aktiv",
    stop:"Gestoppt",
    pause:"Pausiert",
    error:"Unbekannter Status",
    unknown:"Fehler beim Öffnen des Dienstes"

};


var pushDataType = {
    org:"Organisation",
    user:"Person",
    dept:"Abteilung",
    group:"Gruppe",
    msg:"Nachricht"

};