/**
 * CONEXÕES DO CURSO — edite este arquivo antes de gerar os pacotes do Moodle.
 *
 * Em connections, cole a URL de cada recurso Arquivo (mod/resource/view.php?id=...).
 * Use a URL pública do recurso, sem o fragmento #; o curso acrescenta a página.
 * No desenvolvimento, campos vazios apontam para os projetos locais. Nos pacotes
 * publicados, conexões vazias ficam desativadas sem impedir a leitura da unidade.
 * Após editar, gere novamente e substitua os pacotes que utilizam essas conexões.
 */
export const connections = Object.freeze({
    home: 'https://docenciaimpar.com.br/mod/resource/view.php?id=10',
    introducao: 'https://docenciaimpar.com.br/mod/resource/view.php?id=17',
    'boas-vindas': 'https://docenciaimpar.com.br/mod/resource/view.php?id=18',
    'unidade-1': 'https://docenciaimpar.com.br/mod/resource/view.php?id=19',
    'unidade-2': 'https://docenciaimpar.com.br/mod/resource/view.php?id=20',
    'unidade-3': 'https://docenciaimpar.com.br/mod/resource/view.php?id=21',
    'unidade-4': 'https://docenciaimpar.com.br/mod/resource/view.php?id=22',
    conclusao: 'https://docenciaimpar.com.br/mod/resource/view.php?id=23',
    biblioteca: 'https://docenciaimpar.com.br/mod/resource/view.php?id=24',
});

export const projectIds = Object.freeze(Object.keys(connections));

// Atividades e mídias hospedadas fora dos pacotes HTML.
export const activities = Object.freeze({
    forumUrl: 'https://docenciaimpar.com.br/mod/forum/view.php?id=6',
    unitOneAssessmentUrl: 'https://docenciaimpar.com.br/mod/quiz/view.php?id=2',
    unitTwoForumUrl: 'https://docenciaimpar.com.br/mod/forum/view.php?id=7',
    unitThreeForumUrl: 'https://docenciaimpar.com.br/mod/forum/view.php?id=8',
    unitThreeMeditationAudioUrl: '',
    unitFourForumUrl: 'https://docenciaimpar.com.br/mod/forum/view.php?id=9',
    unitFourVideoUrl: '',
    selfAssessmentUrl: 'https://docenciaimpar.com.br/mod/feedback/view.php?id=16',
    moduleAssessmentUrl: 'https://docenciaimpar.com.br/mod/feedback/view.php?id=15',
    welcomeFormUrl: 'https://docenciaimpar.com.br/mod/feedback/view.php?id=11',
});

export const settings = Object.freeze({
    storageKey: 'pics-spa:v1:progress',
    instanceId: '', // Defina um valor único ao reutilizar o curso em outro contexto.
});
