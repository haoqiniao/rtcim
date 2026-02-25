var errors = {
    err_0:"Erro desconhecido",
    err_10000:"Erro de conexão com banco de dados",
    err_10009:"{name} não pode ser vazio",
    err_10008:"{name} já existe",

    err_101001:"Sem permissão",
    err_102001:"Conta não existe",
    err_102002:"Senha incorreta",
    err_102003:"Conta desativada",
    err_102004:"Conta não é administrador",
    err_102005:"Código de verificação incorreto",
    err_102006:"Número de erros excedido, login bloqueado",
    err_102007:"Conta não administrativa, acesso negado",

    err_102101:"Usuário não existe",
    err_102102:"Usuário já existe",
    err_102103:"Usuário não pode ser excluído",
    err_102104:"Nome de usuário não pode conter caracteres chineses!",

    err_102201:"Departamento não existe",
    err_102202:"Departamento já existe",
    err_102203:"Falha na exclusão, possíveis subdepartamentos",
    err_102204:"Membro do departamento já existe",
    err_102205:"Não pode mover para nó raiz",
    err_102206:"Não pode mover para si mesmo ou subnós",
    err_102211:"Nó do sistema não permite adicionar pessoas",
    err_102212:"Não pode definir pessoa no nó raiz",
    err_102213:"Nó do sistema não pode ser modificado/excluído",
    err_102301:"Função já existe",
    err_102302:"Função não pode ser vazia",
    err_102401:"Visão já existe",
    err_102501:"Autorização já existe",
    err_102601:"Selecione o objeto para configuração",
    err_102701:"Departamento já autorizado",

    err_999999:""
};


var cmds = {
    cmd_101:"Iniciar servidor de mensagens",
    cmd_102:"Reiniciar servidor de mensagens",
    cmd_103:"Parar servidor de mensagens",
    cmd_201:"Iniciar servidor de voz",
    cmd_202:"Reiniciar servidor de voz",
    cmd_203:"Parar servidor de voz",
    cmd_301:"Iniciar servidor de documentos",
    cmd_302:"Reiniciar servidor de documentos",
    cmd_303:"Parar servidor de arquivos",
    cmd_401:"Iniciar servidor de arquivos",
    cmd_402:"Reiniciar servidor de arquivos",
    cmd_403:"Parar servidor de arquivos",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"Masculino",
    sex_2:"Feminino",
    yes:"Sim",
    no:"Não",

    btn_create:"Adicionar",
    btn_edit:"Editar",
    btn_delete:"Excluir",
    btn_close:"Fechar",
    btn_clear:"Limpar",
    btn_save:"Salvar",
    btn_set:"Configurar",
    btn_cancel:"Cancelar",
    
    text_loading:"Carregando..." ,
    text_uploading:"Enviando..." ,
    text_connecting:"Conectando..." ,
    text_saveing:"Salvando..." ,
    text_select_data:"Selecione dados",
    text_delete_confirm:"Confirmar exclusão?" ,
    text_clear_confirm:"Confirmar limpeza?" ,
    text_norecord:"Sem dados" ,
    text_user_count:"Total de %1 usuários",
    text_op_success:"Operação bem-sucedida",
    text_set_success:"Configuração bem-sucedida",
    text_tip:"Dica",
    text_about:"Sobre",
    text_register:"Informações de registro",
    text_status_success:"Sucesso",
    text_status_fail:"Falha",
    text_allow:"Permitir",
    text_disabled:"Desativado",
    text_no_power:"Sem permissão",
    
    pager_error_content:"Conteúdo inválido",
    pager_info:"Página {PageIndex} / Total {PageCount}, {PageSize} itens por página ",
 
    
    vaild_special_char:"Caracteres inválidos não permitidos",
    valid_integer:"Número deve ser inteiro positivo",
    valid_select_file:"Selecione o arquivo para upload",
    valid_select_pic:"Selecione arquivo de imagem",
    valid_select_file_limit:"Tipo de arquivo deve ser um dos [{FileType}]",
    
    field_loginname:"Conta",
    field_password:"Senha",
    field_username:"Nome",
    field_sex:"Gênero",
    field_deparment:"Departamento",
    field_job:"Cargo",
    field_mobile:"Celular",
    field_phone:"Telefone",
    field_expiretime:"Válido permanentemente",
    
    dept:"Departamento",
    dept_create:"Adicionar departamento",
    dept_edit:"Editar departamento",
    dept_delete:"Excluir departamento",
    dept_member:"Membros do departamento",
    dept_move:"Mover departamento",
    dept_select:"Selecionar departamento",
    dept_set:"Configurar departamento",
    dept_select_text:"Selecione departamento",
    dept_member_move:"Mover para departamento" ,
    dept_member_copy:"Copiar para departamento",
    dept_set_member:"Configurar membros",
    dept_delete_confirm:"Confirmar exclusão do departamento",
    dept_root_delete_error:"Nó raiz não pode ser excluído",
    dept_move_error:"Nó raiz não pode ser movido",
    dept_move_target_root:"Não selecione nó raiz",
    dept_move_target_self:"Não pode mover para si mesmo",
    
    user:"Usuário",
    user_create:"Adicionar pessoa",
    user_edit:"Editar pessoa",
    user_delete:"Excluir pessoa",
    user_set:"Configurar pessoa",
    user_delete_confirm:"Confirmar exclusão do usuário",
    user_select_text:"Selecione usuário",
    user_attr:"Modificar atributos em lote",
    user_exists:"Pessoa [{user}] já existe",
    user_select:"Muitos usuários selecionados, carregue por níveis",
    
    role:"Função",
    role_create:"Adicionar função",
    role_edit:"Editar função",
    role_copy:"Clonar função",
    role_delete:"Excluir função",
    role_set:"Configurar função",
    role_delete_system:"Operação não permitida para conta admin",
    role_delete_default:"Função padrão não pode ser excluída",
    role_create_batch_doing:"Criando funções em lote, aguarde...",
    
    group_create:"Adicionar grupo",
    group_edit:"Editar grupo",
    group_delete:"Excluir grupo",
    group_type_fixed:"Grupo fixo",
    group_type_temp:"Grupo pessoal",
    group_name_require:"Digite nome do grupo",
    group_order_require_integer:"Número de ordem deve ser inteiro positivo",
    group_diskspace_require_integer:"Tamanho do espaço compartilhado deve ser inteiro positivo",
    group_warning:"Grupo deve ter pelo menos 2 membros",
    
    grant_create:"Adicionar autorização",
    grant_edit:"Editar autorização",
    grant_delete:"Excluir autorização",
    
    import_user:"Importar usuários",
    import_txt:"Importar arquivo de verificação",
    import_dept:"Importar departamentos",
    import_ad:"Importar usuários de domínio",
    import_rtx:"Importar usuários rtx",
    import_plugins:"Importar plugins",
    import_doing:"Importando, aguarde...",
    import_success:"Operação bem-sucedida, atualize a página para visualizar",
    
    export_user:"Exportar usuários",
    export_dept:"Exportar departamentos",
    export_doing:"Exportando, aguarde...",
    export_fail:"Falha na exportação",
    export_user_require:"Selecione usuários para exportar",
    
    syncpush_org_success:"Envio concluído",
    syncpush_org_doing:"Enviando, aguarde...",

    
    
    emp_pinyin_seting:"Configurando pinyin em lote, aguarde...",
    emp_deptpath_seting:"Configurando caminho do chefe de departamento em lote, aguarde...",
    emp_order_seting:"Configurando ordenação de pessoas em lote, aguarde...",
    ace_set:"Configurar permissões",

    hl_config_save:"Salvar configurações",

    push_create:"Adicionar push",
    push_edit:"Editar push",

    reg_success:"Registro bem-sucedido",
    
    link_view:"Visualizar link",
    
    pos_edit:"Editar placa",
    pos_create:"Adicionar placa",
    pos_delete:"Excluir placa",
    pos_icon_tip:"Tamanho do ícone: 16px*16px",
    pos_name_require:"Digite nome da placa",
    pos_icon_require:"Faça upload do ícone da placa",

    client_edit:"Editar cliente",
    client_create:"Publicar cliente",
    client_name_require:"Digite nome do cliente",
    client_version_require:"Digite versão do cliente",
    client_pack_require:"Faça upload do pacote de instalação!",
    client_uploading:"Enviando pacote de instalação, aguarde...",
    
    doc_root_create:"Adicionar diretório raiz",
    doc_root_edit:"Adicionar diretório raiz",
    doc_dir_create:"Adicionar diretório",
    doc_dir_edit:"Editar diretório",
    doc_dir_require:"Selecione diretório",
    doc_dir_delete_confirm:"Tem certeza que deseja excluir {dir}?",
    doc_dir_delete_fail:"Falha na exclusão, possíveis subdiretórios",
    doc_dir_clean:"Limpar pasta",
    doc_dir_warning1:"Pasta limpa com sucesso!",
    doc_dir_warning:"Membros não podem ser vazios!",
    doc_public_file:"Documentos públicos",
    
    livechat_status_open:"Aberto",
    livechat_status_close:"Fechado",
    livechat_history_view:"Visualizar histórico de conversas",
    livechat_chater_create:"Adicionar atendente",
    livechat_chater_edit:"Editar atendente",
    livechat_user_edit:"Editar visitante",
    livechat_code_bulid:"Gerar código de atendimento",
    livechat_code_bulid_tip:"Cole o código na página da web!",
    livechat_serverip:"Digite endereço do servidor",
    livechat_warning:"Pelo menos 1 atendente online",
    livechat_edit:"Atendimento online",
    livechat_edit_reception_require_integer:"Capacidade máxima de atendimento deve ser inteiro positivo",
    
    livechat_blackip_create:"Adicionar IP na lista negra",
    livechat_blackip_edit:"Editar IP na lista negra",
    livechat_blackip_youid_require:"Digite ID do visitante",
    livechat_blackip_to_ip_require:"Digite IP",
    livechat_blackip_create_ok:"Registro de IP na lista negra adicionado com sucesso",
    livechat_blackip_to_type3:"Chat individual",
    livechat_blackip_to_type6:"Chat em grupo",
    
    livechat_chater_ro_create:"Adicionar entrada",
    livechat_chater_ro_edit:"Editar entrada",
    livechat_chater_ro_name_require:"Digite nome da entrada",
    livechat_chater_ro_order_require_integer:"Número de ordem deve ser inteiro positivo",
    livechat_chater_ro_warning:"Membros não podem ser vazios",
    
    livechat_user_ro_create:"Adicionar rótulo de visitante",
    livechat_user_ro_edit:"Editar rótulo de visitante",
    livechat_user_ro_name_require:"Digite nome do rótulo",
    livechat_user_ro_order_require_integer:"Número de ordem deve ser inteiro positivo",
    
    livechat_chater_theme_create:"Adicionar tema de conversa",
    livechat_chater_theme_edit:"Editar tema de conversa",
    livechat_chater_theme_name_require:"Digite nome do tema",
    livechat_chater_theme_order_require_integer:"Número de ordem deve ser inteiro positivo",
    livechat_chater_theme_ro1:"Usar tema",
    livechat_chater_theme_ro2:"Temas históricos",
    
    livechat_chater_domain_create:"Adicionar domínio de redirecionamento",
    livechat_chater_domain_edit:"Editar domínio de redirecionamento",
    livechat_chater_domain_name_require:"Digite endereço do domínio após redirecionamento",
    livechat_chater_domain_order_require_integer:"Número de ordem deve ser inteiro positivo",
    livechat_chater_domain_delete_default:"Domínio em uso não pode ser excluído",
    livechat_chater_domain_ro2:"Temas históricos",
    
    livechat_chater_wechat_create:"Adicionar conta oficial/mini programa WeChat",
    livechat_chater_wechat_edit:"Editar conta oficial/mini programa WeChat",
    livechat_chater_domain_name_require:"Digite domínio de autorização da web",
    livechat_chater_wechat_delete_default:"Conta/mini programa WeChat em uso não pode ser excluído",
    
    link_create:"Adicionar link",
    link_edit:"Editar link",
    link_name_require:"Digite nome do link",
    link_url_require:"Digite endereço do link",
    
    question_create:"Adicionar pergunta",
    question_edit:"Editar pergunta",
    question_subject_require:"Digite a pergunta",
    question_usertext_require:"Digite a resposta",
    question_ord_require:"Digite número de ordem",
    
    quicktalk_create:"Adicionar frase frequente",
    quicktalk_edit:"Editar frase frequente",
    quicktalk_subject_require:"Digite título",
    quicktalk_usertext_require:"Digite conteúdo",
    quicktalk_ord_require:"Digite número de ordem",
    
    file_create:"Adicionar arquivo",
    file_edit:"Editar arquivo",
    file_name_require:"Digite nome do arquivo",
    file_path_require:"Digite caminho do arquivo",
    
    service_port_set:"Configurar porta",
    service_select_tip:"Selecione o serviço para operar",
    
    config_ios_title:"Configuração de push iOS",
    config_clear_confim:"Tem certeza que deseja excluir dados com mais de {days} dias?",
    config_clear_tip:"Dados excluídos não podem ser recuperados",
    config_clear_days_error:"Digite número de dias válido",
    config_clear_doing:"Limpando...",
    config_clear_success:"Limpeza concluída",
    
    skin_cancel_doing:"Cancelando aplicação de tema...",
    skin_set_doing:"Aplicando configurações de tema...",
    
    status_online:"Online",
    status_offline:"Offline",
    status_go_away:"Ausente",
    status_mobile_online:"Celular online",
    
    software_upgrade:"Atualização de software",
    
    rtc_console:"Caminho de dados incorreto",
    
    doc_clipboardData:"Link copiado com sucesso",
    doc_jsclipboardData:"Código copiado com sucesso",
    
    text_delete_config:"Excluir arquivo?",
    
    lv_chat_file:"[Arquivo]",
    lv_chat_location : "[Localização]",
    lv_chat_pic:"[Imagem]",
    lv_chat_expression : "[Emoji]",
    lv_chat_video:"[Vídeo]",
    lv_chat_voice:"[Mensagem de voz]",
    lv_chat_link:"[Link]",
    lv_chat_card:"[Cartão]",
    lv_voice_call:"[Chamada de voz]",
    lv_video_call:"[Chamada de vídeo]",
    
    lv_ChatGPT_warning:"Erro na chave API do ChatGPT!",
    
    doc_set:"Configuração de permissões",
    user_select_text:"Selecione usuário",
    user_exists:"Pessoa [{user}] já existe",
    user_curr_userid:"Pessoa [{user}] não pode ser si mesmo",
    text_loading:"Carregando..." ,
    btn_delete:"Excluir",
    onlinefile_text:"Documento online não pode ser vazio",
    
    end:""
};


var serviceState = {

    running:"Em execução",
    stop:"Parado",
    pause:"Pausado",
    error:"Status desconhecido",
    unknown:"Erro ao abrir serviço"

};


var pushDataType = {
    org:"Organização",
    user:"Pessoa",
    dept:"Departamento",
    group:"Grupo",
    msg:"Mensagem"

};