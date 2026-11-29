import './style.css'
import Image from 'next/image'

export default function Home() {
  return (
<>
    <div className="login-container">
        <div className="login-content">
            <span className="portal-brand">Portal Exemplo</span>
            
            <div className="welcome-section">
                <h1>Bem-vindo ao<br></br>Zenix Education</h1>
                <p>Selecione seu perfil para acessar o sistema</p>
            </div>
            
            <div className="profile-buttons">
		<a href="/homepage">
                <button className="profile-btn">
                    <span className="icon">👤</span>
                    <span>Sou Aluno</span>
                </button>
		</a>
		<a href="/homepage-responsavel">
                <button className="profile-btn">
                    <span className="icon">👥</span>
                    <span>Sou Responsável</span>
                </button>
		</a>
		<a href="/homepage-professor">
                <button className="profile-btn">
                    <span className="icon">👔</span>
                    <span>Sou Funcionário</span>
                </button>
		</a>
            </div>
        </div>
        <div className="login-image ">
          <img src="/assets/image1.jpg" alt="Fachada da Instituição"/>
        </div>
    </div>
</>
  );
}
