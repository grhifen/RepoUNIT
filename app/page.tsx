import './style.css'

export default function Home() {
  return (
<body>
    <div class="login-container">
        <div class="login-content">
            <span class="portal-brand">Portal Exemplo</span>
            
            <div class="welcome-section">
                <h1>Bem-vindo ao<br></br>Zenix Education</h1>
                <p>Selecione seu perfil para acessar o sistema</p>
            </div>
            
            <div class="profile-buttons">
		<a href="/homepage">
                <button class="profile-btn">
                    <span class="icon">👤</span>
                    <span>Sou Aluno</span>
                </button>
		</a>
		<a href="/homepage">
                <button class="profile-btn">
                    <span class="icon">👥</span>
                    <span>Sou Responsável</span>
                </button>
		</a>
		<a href="/homepage">
                <button class="profile-btn">
                    <span class="icon">👔</span>
                    <span>Sou Funcionário</span>
                </button>
		</a>
            </div>
        </div>
        <div class="login-image">
          <img src="/img 1.jpeg" alt="Fachada da Instituição" fill={true}/>
        </div>
    </div>
</body>
  );
}
