var errors = {
    err_0:"Erreur inconnue",
    err_10000:"Erreur de connexion à la base de données",
    err_10009:"{name} ne peut pas être vide",
    err_10008:"{name} existe déjà",

    err_101001:"Pas de permission",
    err_102001:"Compte inexistant",
    err_102002:"Mot de passe incorrect",
    err_102003:"Compte désactivé",
    err_102004:"Le compte n'est pas administrateur",
    err_102005:"Code de vérification incorrect",
    err_102006:"Nombre d'erreurs dépassé, connexion bloquée",
    err_102007:"Compte non administrateur, accès refusé",

    err_102101:"Utilisateur inexistant",
    err_102102:"Utilisateur existe déjà",
    err_102103:"Utilisateur non supprimable",
    err_102104:"Le nom d'utilisateur ne peut pas contenir de caractères chinois !",

    err_102201:"Département inexistant",
    err_102202:"Département existe déjà",
    err_102203:"Échec de suppression, sous-départements possibles",
    err_102204:"Membre du département existe déjà",
    err_102205:"Impossible de déplacer vers le nœud racine",
    err_102206:"Impossible de déplacer vers soi-même ou ses sous-nœuds",
    err_102211:"Le nœud système ne permet pas l'ajout de personnes",
    err_102212:"Impossible de placer des personnes dans le nœud racine",
    err_102213:"Le nœud système ne peut pas être modifié/supprimé",
    err_102301:"Rôle existe déjà",
    err_102302:"Rôle ne peut pas être vide",
    err_102401:"Vue existe déjà",
    err_102501:"Autorisation existe déjà",
    err_102601:"Sélectionnez l'objet à configurer",
    err_102701:"Département déjà autorisé",

    err_999999:""
};


var cmds = {
    cmd_101:"Démarrer le serveur de messages",
    cmd_102:"Redémarrer le serveur de messages",
    cmd_103:"Arrêter le serveur de messages",
    cmd_201:"Démarrer le serveur vocal",
    cmd_202:"Redémarrer le serveur vocal",
    cmd_203:"Arrêter le serveur vocal",
    cmd_301:"Démarrer le serveur de documents",
    cmd_302:"Redémarrer le serveur de documents",
    cmd_303:"Arrêter le serveur de fichiers",
    cmd_401:"Démarrer le serveur de fichiers",
    cmd_402:"Redémarrer le serveur de fichiers",
    cmd_403:"Arrêter le serveur de fichiers",
    cmd_999:""
};

var langs = {

    sex_0:"--",
    sex_1:"Masculin",
    sex_2:"Féminin",
    yes:"Oui",
    no:"Non",

    btn_create:"Ajouter",
    btn_edit:"Modifier",
    btn_delete:"Supprimer",
    btn_close:"Fermer",
    btn_clear:"Effacer",
    btn_save:"Enregistrer",
    btn_set:"Configurer",
    btn_cancel:"Annuler",
    
    text_loading:"Chargement..." ,
    text_uploading:"Téléchargement..." ,
    text_connecting:"Connexion..." ,
    text_saveing:"Enregistrement..." ,
    text_select_data:"Sélectionner des données",
    text_delete_confirm:"Confirmer la suppression ?" ,
    text_clear_confirm:"Confirmer l'effacement ?" ,
    text_norecord:"Aucune donnée" ,
    text_user_count:"Total %1 utilisateurs",
    text_op_success:"Opération réussie",
    text_set_success:"Configuration réussie",
    text_tip:"Conseil",
    text_about:"À propos",
    text_register:"Informations d'inscription",
    text_status_success:"Succès",
    text_status_fail:"Échec",
    text_allow:"Autoriser",
    text_disabled:"Désactivé",
    text_no_power:"Pas de permission",
    
    pager_error_content:"Contenu invalide",
    pager_info:"Page {PageIndex} / Total {PageCount}, {PageSize} éléments par page ",
 
    
    vaild_special_char:"Caractères spéciaux non autorisés",
    valid_integer:"Le numéro doit être un entier positif",
    valid_select_file:"Sélectionnez le fichier à télécharger",
    valid_select_pic:"Sélectionnez un fichier image",
    valid_select_file_limit:"Le type de fichier doit être l'un des [{FileType}]",
    
    field_loginname:"Compte",
    field_password:"Mot de passe",
    field_username:"Nom",
    field_sex:"Genre",
    field_deparment:"Département",
    field_job:"Poste",
    field_mobile:"Téléphone mobile",
    field_phone:"Téléphone",
    field_expiretime:"Valide indéfiniment",
    

    dept:"Département",
    dept_create:"Ajouter un département",
    dept_edit:"Modifier le département",
    dept_delete:"Supprimer le département",
    dept_member:"Membres du département",
    dept_move:"Déplacer le département",
    dept_select:"Sélectionner le département",
    dept_set:"Configurer le département",
    dept_select_text:"Sélectionner le département",
    dept_member_move:"Déplacer vers le département" ,
    dept_member_copy:"Copier vers le département",
    dept_set_member:"Configurer les membres",
    dept_delete_confirm:"Confirmer la suppression du département",
    dept_root_delete_error:"Le nœud racine ne peut pas être supprimé",
    dept_move_error:"Le nœud racine ne peut pas être déplacé",
    dept_move_target_root:"Ne sélectionnez pas le nœud racine",
    dept_move_target_self:"Impossible de déplacer vers soi-même",
    
    user:"Utilisateur",
    user_create:"Ajouter une personne",
    user_edit:"Modifier la personne",
    user_delete:"Supprimer la personne",
    user_set:"Configurer la personne",
    user_delete_confirm:"Confirmer la suppression de l'utilisateur",
    user_select_text:"Sélectionner l'utilisateur",
    user_attr:"Modifier les attributs en masse",
    user_exists:"La personne [{user}] existe déjà",
    user_select:"Trop d'utilisateurs sélectionnés, chargez par niveaux",
    
    role:"Rôle",
    role_create:"Ajouter un rôle",
    role_edit:"Modifier le rôle",
    role_copy:"Cloner le rôle",
    role_delete:"Supprimer le rôle",
    role_set:"Configurer le rôle",
    role_delete_system:"Opération non autorisée pour le compte admin",
    role_delete_default:"Le rôle par défaut ne peut pas être supprimé",
    role_create_batch_doing:"Création de rôles en masse, veuillez patienter...",
    
    group_create:"Ajouter un groupe",
    group_edit:"Modifier le groupe",
    group_delete:"Supprimer le groupe",
    group_type_fixed:"Groupe fixe",
    group_type_temp:"Groupe personnel",
    group_name_require:"Entrez le nom du groupe",
    group_order_require_integer:"Le numéro d'ordre doit être un entier positif",
    group_diskspace_require_integer:"La taille de l'espace partagé doit être un entier positif",
    group_warning:"Le groupe doit avoir au moins 2 membres",
    
    grant_create:"Ajouter une autorisation",
    grant_edit:"Modifier l'autorisation",
    grant_delete:"Supprimer l'autorisation",
    
    import_user:"Importer des utilisateurs",
    import_txt:"Importer le fichier de vérification",
    import_dept:"Importer des départements",
    import_ad:"Importer des utilisateurs de domaine",
    import_rtx:"Importer des utilisateurs rtx",
    import_plugins:"Importer des plugins",
    import_doing:"Importation en cours, veuillez patienter...",
    import_success:"Opération réussie, actualisez la page pour afficher",
    
    export_user:"Exporter des utilisateurs",
    export_dept:"Exporter des départements",
    export_doing:"Exportation en cours, veuillez patienter...",
    export_fail:"Échec de l'exportation",
    export_user_require:"Sélectionnez les utilisateurs à exporter",
    
    syncpush_org_success:"Push terminé",
    syncpush_org_doing:"Push en cours, veuillez patienter...",

    
    
    emp_pinyin_seting:"Configuration du pinyin en masse, veuillez patienter...",
    emp_deptpath_seting:"Configuration du chemin du chef de département en masse, veuillez patienter...",
    emp_order_seting:"Configuration de l'ordre des personnes en masse, veuillez patienter...",
    ace_set:"Configurer les permissions",

    hl_config_save:"Enregistrer la configuration",

    push_create:"Ajouter un push",
    push_edit:"Modifier le push",

    reg_success:"Inscription réussie",
    
    link_view:"Voir le lien",
    
    pos_edit:"Modifier la plaque",
    pos_create:"Ajouter une plaque",
    pos_delete:"Supprimer la plaque",
    pos_icon_tip:"Taille de l'icône : 16px*16px",
    pos_name_require:"Entrez le nom de la plaque",
    pos_icon_require:"Téléchargez l'icône de la plaque",

    client_edit:"Modifier le client",
    client_create:"Publier le client",
    client_name_require:"Entrez le nom du client",
    client_version_require:"Entrez la version du client",
    client_pack_require:"Téléchargez le package d'installation !",
    client_uploading:"Téléchargement du package d'installation, veuillez patienter...",
    
    doc_root_create:"Ajouter un répertoire racine",
    doc_root_edit:"Ajouter un répertoire racine",
    doc_dir_create:"Ajouter un répertoire",
    doc_dir_edit:"Modifier le répertoire",
    doc_dir_require:"Sélectionner le répertoire",
    doc_dir_delete_confirm:"Voulez-vous vraiment supprimer {dir} ?",
    doc_dir_delete_fail:"Échec de la suppression, sous-répertoires possibles",
    doc_dir_clean:"Nettoyer le dossier",
    doc_dir_warning1:"Dossier nettoyé avec succès !",
    doc_dir_warning:"Les membres ne peuvent pas être vides !",
    doc_public_file:"Documents publics",
    
    livechat_status_open:"Ouvert",
    livechat_status_close:"Fermé",
    livechat_history_view:"Voir l'historique de chat",
    livechat_chater_create:"Ajouter un agent",
    livechat_chater_edit:"Modifier l'agent",
    livechat_user_edit:"Modifier le visiteur",
    livechat_code_bulid:"Générer le code de support",
    livechat_code_bulid_tip:"Collez le code dans la page web !",
    livechat_serverip:"Entrez l'adresse du serveur",
    livechat_warning:"Au moins 1 agent en ligne",
    livechat_edit:"Support en ligne",
    livechat_edit_reception_require_integer:"La capacité de réception maximale doit être un entier positif",
    
    livechat_blackip_create:"Ajouter une IP à la liste noire",
    livechat_blackip_edit:"Modifier l'IP de la liste noire",
    livechat_blackip_youid_require:"Entrez l'ID du visiteur",
    livechat_blackip_to_ip_require:"Entrez l'IP",
    livechat_blackip_create_ok:"Enregistrement IP de liste noire ajouté avec succès",
    livechat_blackip_to_type3:"Chat individuel",
    livechat_blackip_to_type6:"Chat de groupe",
    
    livechat_chater_ro_create:"Ajouter une entrée",
    livechat_chater_ro_edit:"Modifier l'entrée",
    livechat_chater_ro_name_require:"Entrez le nom de l'entrée",
    livechat_chater_ro_order_require_integer:"Le numéro d'ordre doit être un entier positif",
    livechat_chater_ro_warning:"Les membres ne peuvent pas être vides",
    
    livechat_user_ro_create:"Ajouter un tag de visiteur",
    livechat_user_ro_edit:"Modifier le tag de visiteur",
    livechat_user_ro_name_require:"Entrez le nom du tag",
    livechat_user_ro_order_require_integer:"Le numéro d'ordre doit être un entier positif",
    
    livechat_chater_theme_create:"Ajouter un thème de chat",
    livechat_chater_theme_edit:"Modifier le thème de chat",
    livechat_chater_theme_name_require:"Entrez le nom du thème",
    livechat_chater_theme_order_require_integer:"Le numéro d'ordre doit être un entier positif",
    livechat_chater_theme_ro1:"Utiliser le thème",
    livechat_chater_theme_ro2:"Thèmes historiques",
    
    livechat_chater_domain_create:"Ajouter un domaine de redirection",
    livechat_chater_domain_edit:"Modifier le domaine de redirection",
    livechat_chater_domain_name_require:"Entrez l'adresse du domaine après redirection",
    livechat_chater_domain_order_require_integer:"Le numéro d'ordre doit être un entier positif",
    livechat_chater_domain_delete_default:"Le domaine actif ne peut pas être supprimé",
    livechat_chater_domain_ro2:"Thèmes historiques",
    
    livechat_chater_wechat_create:"Ajouter un compte officiel/miniprogramme WeChat",
    livechat_chater_wechat_edit:"Modifier le compte officiel/miniprogramme WeChat",
    livechat_chater_domain_name_require:"Entrez le domaine d'autorisation web",
    livechat_chater_wechat_delete_default:"Le compte/miniprogramme WeChat actif ne peut pas être supprimé",
    
    link_create:"Ajouter un lien",
    link_edit:"Modifier le lien",
    link_name_require:"Entrez le nom du lien",
    link_url_require:"Entrez l'adresse du lien",
    
    question_create:"Ajouter une question",
    question_edit:"Modifier la question",
    question_subject_require:"Entrez la question",
    question_usertext_require:"Entrez la réponse",
    question_ord_require:"Entrez le numéro d'ordre",
    
    quicktalk_create:"Ajouter un texte fréquent",
    quicktalk_edit:"Modifier le texte fréquent",
    quicktalk_subject_require:"Entrez le titre",
    quicktalk_usertext_require:"Entrez le contenu",
    quicktalk_ord_require:"Entrez le numéro d'ordre",
    
    file_create:"Ajouter un fichier",
    file_edit:"Modifier le fichier",
    file_name_require:"Entrez le nom du fichier",
    file_path_require:"Entrez le chemin du fichier",
    
    service_port_set:"Configurer le port",
    service_select_tip:"Sélectionnez le service à opérer",
    
    config_ios_title:"Configuration de push iOS",
    config_clear_confim:"Voulez-vous vraiment supprimer les données de plus de {days} jours ?",
    config_clear_tip:"Les données supprimées ne peuvent pas être restaurées",
    config_clear_days_error:"Entrez un nombre de jours valide",
    config_clear_doing:"Nettoyage en cours...",
    config_clear_success:"Nettoyage terminé",
    
    skin_cancel_doing:"Annulation de l'application du skin...",
    skin_set_doing:"Application des paramètres de skin...",
    
    status_online:"En ligne",
    status_offline:"Hors ligne",
    status_go_away:"Absent",
    status_mobile_online:"Mobile en ligne",
    
    software_upgrade:"Mise à niveau du logiciel",
    
    rtc_console:"Chemin de données invalide",
    
    doc_clipboardData:"Lien copié avec succès",
    doc_jsclipboardData:"Code copié avec succès",
    
    text_delete_config:"Supprimer le fichier ?",
    
    lv_chat_file:"[Fichier]",
    lv_chat_location : "[Emplacement]",
    lv_chat_pic:"[Image]",
    lv_chat_expression : "[Emoji]",
    lv_chat_video:"[Vidéo]",
    lv_chat_voice:"[Message vocal]",
    lv_chat_link:"[Lien]",
    lv_chat_card:"[Carte]",
    lv_voice_call:"[Appel vocal]",
    lv_video_call:"[Appel vidéo]",
    
    lv_ChatGPT_warning:"Clé API ChatGPT invalide !",
    
    doc_set:"Configuration des permissions",
    user_select_text:"Sélectionner l'utilisateur",
    user_exists:"La personne [{user}] existe déjà",
    user_curr_userid:"La personne [{user}] ne peut pas être soi-même",
    text_loading:"Chargement..." ,
    btn_delete:"Supprimer",
    onlinefile_text:"Le document en ligne ne peut pas être vide",
    
    end:""
};


var serviceState = {

    running:"En cours d'exécution",
    stop:"Arrêté",
    pause:"En pause",
    error:"Statut inconnu",
    unknown:"Erreur lors de l'ouverture du service"

};


var pushDataType = {
    org:"Organisation",
    user:"Personne",
    dept:"Département",
    group:"Groupe",
    msg:"Message"

};