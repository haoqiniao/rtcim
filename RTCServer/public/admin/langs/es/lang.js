var errors = {
    err_0:"Error desconocido",
    err_10000:"Error de conexión a la base de datos",
    err_10009:"{name} no puede estar vacío",
    err_10008:"{name} ya existe",

    err_101001:"Sin permiso",
    err_102001:"Cuenta no existe",
    err_102002:"Contraseña incorrecta",
    err_102003:"Cuenta deshabilitada",
    err_102004:"La cuenta no es de administrador",
    err_102005:"Código de verificación incorrecto",
    err_102006:"Número de errores excedido, ha sido bloqueado para iniciar sesión",
    err_102007:"Cuenta no administrativa, no se permite acceder al sistema",

    err_102101:"Usuario no existe",
    err_102102:"Usuario ya existe",
    err_102103:"Usuario no se puede eliminar",
    err_102104:"El nombre de usuario no puede contener caracteres chinos!",

    err_102201:"Departamento no existe",
    err_102202:"Departamento ya existe",
    err_102203:"Error al eliminar el departamento, puede tener subdepartamentos",
    err_102204:"Miembro del departamento ya existe",
    err_102205:"No se puede mover el departamento bajo el nodo raíz",
    err_102206:"No se puede mover el departamento bajo sí mismo o un nodo descendiente",
    err_102211:"No se pueden agregar personas al nodo del sistema",
    err_102212:"No se puede configurar a las personas bajo el nodo raíz",
    err_102213:"No se puede modificar o eliminar el nodo del sistema",
    err_102301:"Rol ya existe",
    err_102302:"Rol no puede estar vacío",
    err_102401:"Vista ya existe",
    err_102501:"Autorización ya existe",
    err_102601:"Por favor, seleccione el objeto a configurar",
    err_102701:"Este departamento ya ha sido autorizado",

    err_999999:""
};


var cmds = {
    cmd_101:"Iniciar servidor de mensajes",
    cmd_102:"Reiniciar servidor de mensajes",
    cmd_103:"Cerrar servidor de mensajes",
    cmd_201:"Iniciar servidor de voz",
    cmd_202:"Reiniciar servidor de voz",
    cmd_203:"Cerrar servidor de voz",
    cmd_301:"Iniciar servidor de documentos",
    cmd_302:"Reiniciar servidor de documentos",
    cmd_303:"Cerrar servidor de archivos",
    cmd_401:"Iniciar servidor de archivos",
    cmd_402:"Reiniciar servidor de archivos",
    cmd_403:"Cerrar servidor de archivos",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"Hombre",
    sex_2:"Mujer",
    yes:"Sí",
    no:"No",
    

    btn_create:"Nuevo",
    btn_edit:"Modificar",
    btn_delete:"Eliminar",
    btn_close:"Cerrar",
    btn_clear:"Limpiar",
    btn_save:"Guardar", 
    btn_set:"Configurar",
    btn_cancel:"Cancelar",
    
    text_loading:"Cargando..." ,
    text_uploading:"Subiendo...",
    text_connecting:"Conectando..." ,
    text_saveing:"Guardando...",
    text_select_data:"Por favor, seleccione los datos",
    text_delete_confirm:"¿Está seguro de eliminar?" ,
    text_clear_confirm:"¿Está seguro de limpiar?" ,
    text_norecord:"No hay datos" ,
    text_user_count:"Total de %1 usuarios",
    text_op_success:"Operación exitosa",
    text_set_success:"Configuración exitosa",
    text_tip:"Sugerencia",
    text_about:"Acerca de",
    text_register:"Información de registro",
    text_status_success:"Éxito",
    text_status_fail:"Fallo",
    text_allow:"Permitir",
    text_disabled:"Deshabilitar",
    text_no_power:"Sin permiso",
    
    pager_error_content:"El contenido ingresado es incorrecto",
    pager_info:"Página {PageIndex} / Total {PageCount} páginas, {PageSize} registros por página  ",
 
    
    vaild_special_char:"No ingrese caracteres ilegales",
    valid_integer:"El número de secuencia debe ser un entero positivo",
    valid_select_file:"Por favor, seleccione el archivo a subir",
    valid_select_pic:"Por favor, seleccione el archivo de imagen",
    valid_select_file_limit:"El tipo de archivo debe ser uno de [{FileType}]",
    
    field_loginname:"Cuenta",
    field_password:"Contraseña",
    field_username:"Nombre",
    field_sex:"Género",
    field_deparment:"Departamento",
    field_job:"Cargo",
    field_mobile:"Móvil",
    field_phone:"Teléfono",
    field_expiretime:"Válido indefinidamente",
    
    dept:"Departamento",
    dept_create:"Nuevo departamento",
    dept_edit:"Editar departamento",
    dept_delete:"Eliminar departamento",
    dept_member:"Miembros del departamento",
    dept_move:"Mover departamento",
    dept_select:"Seleccionar departamento",
    dept_set:"Configurar departamento",
    dept_select_text:"Por favor, seleccione el departamento",
    dept_member_move:"Mover al departamento" ,
    dept_member_copy:"Copiar al departamento",
    dept_set_member:"Configurar miembros",
    dept_delete_confirm:"¿Está seguro de eliminar el departamento?",
    dept_root_delete_error:"No se puede eliminar el nodo raíz",
    dept_move_error:"No se puede mover el nodo raíz",
    dept_move_target_root:"No se puede seleccionar el nodo raíz",
    dept_move_target_self:"No se puede mover a sí mismo",
    
    user:"Usuario",
    user_create:"Nuevo usuario",
    user_edit:"Editar usuario",
    user_delete:"Eliminar usuario",
    user_set:"Configurar usuario",
    user_delete_confirm:"¿Está seguro de eliminar el usuario?",
    user_select_text:"Por favor, seleccione el usuario",
    user_attr:"Modificar atributos en lote",
     user_exists:"El usuario [{user}] ya existe",
    user_select:"Demasiados usuarios seleccionados, por favor cargue por niveles",
    
    role:"Rol",
    role_create:"Nuevo rol",
    role_edit:"Editar rol",
    role_copy:"Clonar rol",
    role_delete:"Eliminar rol",
    role_set:"Configurar rol",
    role_delete_system:"La cuenta admin no permite esta operación",
    role_delete_default:"El rol predeterminado no permite esta operación",
    role_create_batch_doing:"Creando roles en lote, por favor espere...",
    
    group_create:"Nuevo grupo",
    group_edit:"Editar grupo",
    group_delete:"Eliminar grupo",
    group_type_fixed:"Grupo fijo",
    group_type_temp:"Grupo personal",
    group_name_require:"Por favor, ingrese el nombre del grupo",
    group_order_require_integer:"El número de secuencia debe ser un entero positivo",
    group_diskspace_require_integer:"El tamaño del espacio compartido debe ser un entero positivo",
    group_warning:"El grupo debe tener más de 2 miembros",
    
    grant_create:"Nueva autorización",
    grant_edit:"Editar autorización",
    grant_delete:"Eliminar autorización",
    
    import_user:"Importar usuario",
    import_txt:"Importar archivo de verificación",
    import_dept:"Importar departamento",
    import_ad:"Importar usuario de dominio",
    import_rtx:"Importar usuario rtx",
    import_plugins:"Importar complemento",
    import_doing:"Importando, por favor espere...",
    import_success:"Operación exitosa, actualice la página para ver el contenido",
    
    export_user:"Exportar usuario",
    export_dept:"Exportar departamento",
    export_doing:"Exportando, por favor espere...",
    export_fail:"Error al exportar",
    export_user_require:"Por favor, seleccione el usuario a exportar",
    
    syncpush_org_success:"Envío completado",
    syncpush_org_doing:"Enviando, por favor espere...",

    
    
    emp_pinyin_seting:"Estableciendo pinyin en lote, por favor espere...",
    emp_deptpath_seting:"Estableciendo ruta de jefe de departamento en lote, por favor espere...",
    emp_order_seting:"Estableciendo orden de usuario en lote, por favor espere...",
    ace_set:"Configurar permisos",

    hl_config_save:"Guardar información de configuración",

    push_create:"Nuevo envío",
    push_edit:"Modificar envío",

    reg_success:"Registro exitoso",
    
    link_view:"Ver enlace",
    
    pos_edit:"Editar placa",
    pos_create:"Nueva placa",
    pos_delete:"Eliminar placa",
    pos_icon_tip:"El tamaño del icono es 16px*16px",
    pos_name_require:"Por favor, ingrese el nombre de la placa",
    pos_icon_require:"Por favor, suba el icono de la placa",

    client_edit:"Editar cliente",
    client_create:"Publicar cliente",
    client_name_require:"Por favor, ingrese el nombre del cliente",
    client_version_require:"Por favor, ingrese la versión del cliente",
    client_pack_require:"Por favor, suba el paquete de instalación del cliente!",
    client_uploading:"Subiendo paquete de instalación, por favor espere...",
    
    doc_root_create:"Nuevo directorio raíz",
    doc_root_edit:"Nuevo directorio raíz",
    doc_dir_create:"Nuevo directorio",
    doc_dir_edit:"Modificar directorio",
    doc_dir_require:"Por favor, seleccione el directorio",
    doc_dir_delete_confirm:"¿Está seguro de eliminar {dir}?",
    doc_dir_delete_fail:"Error al eliminar el directorio de documentos, puede tener subdirectorios",
    doc_dir_clean:"Limpiar carpeta",
    doc_dir_warning1:"¡Carpeta limpiada con éxito!",
    doc_dir_warning:"Los miembros no pueden estar vacíos!",
    doc_public_file:"Documentos públicos",
    
    livechat_status_open:"Abrir",
    livechat_status_close:"Cerrar",
    livechat_history_view:"Ver historial de conversación",
    livechat_chater_create:"Nuevo servicio al cliente",
    livechat_chater_edit:"Editar servicio al cliente",
    livechat_user_edit:"Editar visitante",
    livechat_code_bulid:"Generar código de servicio al cliente",
    livechat_code_bulid_tip:"¡Por favor, pegue el código en el cuadro de entrada en la página web!",
    livechat_serverip:"Por favor, ingrese la dirección del servidor",
    livechat_warning:"El servicio al cliente en línea debe tener al menos 1 persona",
    livechat_edit:"Servicio al cliente en línea",
    livechat_edit_reception_require_integer:"El máximo de recepción debe ser un entero positivo",
    
    livechat_blackip_create:"Nuevo registro de IP en lista negra",
    livechat_blackip_edit:"Editar registro de IP en lista negra",
    livechat_blackip_youid_require:"Por favor, ingrese el ID del visitante",
    livechat_blackip_to_ip_require:"Por favor, ingrese la IP",
    livechat_blackip_create_ok:"Registro de IP en lista negra creado con éxito",
    livechat_blackip_to_type3:"Chat individual",
    livechat_blackip_to_type6:"Chat grupal",
    
    livechat_chater_ro_create:"Nuevo acceso",
    livechat_chater_ro_edit:"Editar acceso",
    livechat_chater_ro_name_require:"Por favor, ingrese el nombre del acceso",
    livechat_chater_ro_order_require_integer:"El número de secuencia debe ser un entero positivo",
    livechat_chater_ro_warning:"Los miembros no pueden estar vacíos",
    
    livechat_user_ro_create:"Nueva etiqueta de visitante",
    livechat_user_ro_edit:"Editar etiqueta de visitante",
    livechat_user_ro_name_require:"Por favor, ingrese el nombre de la etiqueta",
    livechat_user_ro_order_require_integer:"El número de secuencia debe ser un entero positivo",
    
    livechat_chater_theme_create:"Nuevo tema de conversación",
    livechat_chater_theme_edit:"Editar tema de conversación",
    livechat_chater_theme_name_require:"Por favor, ingrese el nombre del tema de conversación",
    livechat_chater_theme_order_require_integer:"El número de secuencia debe ser un entero positivo",
    livechat_chater_theme_ro1:"Usar tema",
    livechat_chater_theme_ro2:"Tema histórico",
    
    livechat_chater_domain_create:"Nuevo dominio después de redireccionamiento",
    livechat_chater_domain_edit:"Editar dominio después de redireccionamiento",
    livechat_chater_domain_name_require:"Por favor, ingrese la dirección del dominio después de redireccionamiento de la página",
    livechat_chater_domain_order_require_integer:"El número de secuencia debe ser un entero positivo",
    livechat_chater_domain_delete_default:"El dominio en uso no permite esta operación",
    livechat_chater_domain_ro2:"Tema histórico",
    
    livechat_chater_wechat_create:"Nuevo cuenta oficial/mini programa de WeChat",
    livechat_chater_wechat_edit:"Editar cuenta oficial/mini programa de WeChat",
    livechat_chater_domain_name_require:"Por favor, ingrese el dominio de autorización de la página web",
    livechat_chater_wechat_delete_default:"La cuenta oficial/mini programa de WeChat en uso no permite esta operación",
    
    link_create:"Nuevo enlace",
    link_edit:"Modificar enlace",
    link_name_require:"Por favor, ingrese el nombre del enlace",
    link_url_require:"Por favor, ingrese la dirección del enlace",
    
    question_create:"Nueva pregunta",
    question_edit:"Modificar pregunta",
    question_subject_require:"Por favor, ingrese la pregunta",
    question_usertext_require:"Por favor, ingrese la respuesta",
    question_ord_require:"Por favor, ingrese el número de secuencia",
    
    quicktalk_create:"Nuevo lenguaje común",
    quicktalk_edit:"Modificar lenguaje común",
    quicktalk_subject_require:"Por favor, ingrese el título",
    quicktalk_usertext_require:"Por favor, ingrese el contenido",
    quicktalk_ord_require:"Por favor, ingrese el número de secuencia",
    
    file_create:"Nuevo archivo",
    file_edit:"Modificar archivo",
    file_name_require:"Por favor, ingrese el nombre del archivo",
    file_path_require:"Por favor, ingrese la dirección del archivo",
    
    service_port_set:"Configurar puerto",
    service_select_tip:"Por favor, seleccione el servicio a operar",
    
    config_ios_title:"Configuración de envío push iOS",
    config_clear_confim:"¿Está seguro de eliminar los datos de hace {days} días?",
    config_clear_tip:"Los datos no se pueden recuperar después de eliminados",
    config_clear_days_error:"Por favor, ingrese el número de días correcto",
    config_clear_doing:"Eliminando, por favor espere...",
    config_clear_success:"Eliminación completada",
    
    skin_cancel_doing:"Cancelando aplicación de skin, por favor espere...",
    skin_set_doing:"Aplicando configuración de skin, por favor espere...",
    
    status_online:"En línea",
    status_offline:"Fuera de línea",
    status_go_away:"Ausente",
    status_mobile_online:"Móvil en línea",
    
    software_upgrade:"Actualización de software",
    
    rtc_console:"Directorio de datos incorrecto",
    
    doc_clipboardData:"Código de enlace copiado con éxito",
    doc_jsclipboardData:"Código copiado con éxito",
    
    text_delete_config:"¿Está seguro de eliminar el archivo?",
    
    lv_chat_file:"[Archivo]",
    lv_chat_location : "[Ubicación]",
    lv_chat_pic:"[Imagen]",
    lv_chat_expression : "[Expresión]",
    lv_chat_video:"[Video]",
    lv_chat_voice:"[Mensaje de voz]",
    lv_chat_link:"[Enlace]",
    lv_chat_card:"[Tarjeta]",
    lv_voice_call:"[Llamada de voz]",
    lv_video_call:"[Llamada de video]",
    
    lv_ChatGPT_warning:"¡Error en la clave API de ChatGPT!",
    
    doc_set:"Configuración de permisos",
    user_select_text:"Por favor, seleccione el usuario",
     user_exists:"El usuario [{user}] ya existe",
    user_curr_userid:"El usuario [{user}] no puede ser usted mismo",
    text_loading:"Cargando..." ,
    btn_delete:"Eliminar",
    onlinefile_text:"Los documentos en línea no pueden estar vacíos",
    
    end:""
};


var serviceState = {

    running:"En ejecución",
    stop:"Detenido",
    pause:"Pausado",
    error:"Estado desconocido",
    unknown:"Error al abrir el servicio"

};


var pushDataType = {
    org:"Organización",
    user:"Usuario",
    dept:"Departamento",
    group:"Grupo",
    msg:"Mensaje"

};

