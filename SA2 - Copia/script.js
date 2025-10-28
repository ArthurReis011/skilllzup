document.addEventListener('DOMContentLoaded', () => {
    // 1. Configurações e Referências
    // Certifique-se de que seu HTML principal tem um elemento com este ID
    const userAreaContainer = document.getElementById('user-area-container');
    
    // Chaves e URLs (Ajuste se necessário)
    const USER_STORAGE_KEY = 'loggedInUser';
    const LOGIN_PAGE_URL = 'index_4.php';
    const HOME_PAGE_URL = 'index.php';

    /**
     * 2. Função de Logout
     * Responsável por limpar o estado de login.
     * O uso de sessionStorage garante o LOGOUT AUTOMÁTICO ao fechar a aba/navegador.
     */
    function handleLogout() {
        // Remove o nome de usuário do sessionStorage
        sessionStorage.removeItem(USER_STORAGE_KEY); 
        
        // Atualiza a interface para mostrar o botão Entrar/Cadastrar
        updateLoginUI();
        
        // Redireciona para a página inicial (ajustar se quiser um comportamento diferente)
        if (window.location.pathname.includes(HOME_PAGE_URL) === false) {
             window.location.href = HOME_PAGE_URL; 
        }
    }
    
    /**
     * 3. Função de Atualização da Interface (UI)
     * Verifica o estado do login e renderiza o conteúdo apropriado.
     */
    function updateLoginUI() {
        const username = sessionStorage.getItem(USER_STORAGE_KEY);
        
        // Limpa o container antes de renderizar
        userAreaContainer.innerHTML = '';

        if (username) {
            // --- ESTADO LOGADO: Mostrar Nome e Botão Sair ---
            
            // Elemento de Nome de Usuário (Você deve ter o CSS para 'username-display')
            const userDisplay = document.createElement('span');
            userDisplay.className = 'username-display'; 
            userDisplay.textContent = `Olá, ${username}`;
            userAreaContainer.appendChild(userDisplay);
            
            // Botão de Logout (Você deve ter o CSS para 'logout-btn')
            const logoutBtn = document.createElement('button');
            logoutBtn.className = 'logout-btn'; 
            logoutBtn.textContent = 'Sair';
            // Associa a função de logout ao clique
            logoutBtn.onclick = handleLogout;
            userAreaContainer.appendChild(logoutBtn);
            
        } else {
            // --- ESTADO DESLOGADO: Mostrar Botão Entrar/Cadastrar ---
            
            const loginBtn = document.createElement('button');
            loginBtn.className = 'login-btn';
            loginBtn.textContent = 'Entrar/Cadastrar';
            loginBtn.onclick = () => {
                // Redireciona para a página de login
                window.location.href = LOGIN_PAGE_URL; 
            };
            userAreaContainer.appendChild(loginBtn);
        }
    }

    /**
     * 4. Função de Login Bem-Sucedido (Exposta para uso na index_4.php)
     * Esta função DEVE ser chamada via PHP/JavaScript na sua página de login
     * após a autenticação ser validada pelo servidor.
     * * Exemplo de como chamar na sua index_4.php após autenticação:
     * <script>simulateSuccessfulLogin('Nome do Usuário');</script>
     * * @param {string} userName - O nome do usuário logado.
     */
    window.simulateSuccessfulLogin = (userName) => {
        sessionStorage.setItem(USER_STORAGE_KEY, userName);
        updateLoginUI();
        // Redireciona o usuário para a Home após o login
        window.location.href = HOME_PAGE_URL; 
    };

    // 5. Inicialização: Configura a interface quando a página carrega
    updateLoginUI();
});