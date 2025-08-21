import Celula1 from "../assets/Celula1.png";
import Celula2 from "../assets/Celula2.png";
import Celula3 from "../assets/Celula3.png";
import "./ApresentacaoBotao.css";

export default function HomeCelulas() {
  return (
    <div
    style={{
        backgroundColor: "#f6efe9",
    }}>
      <div>
         {/* Titulo */}
        <h1
          style={{
            color: "#393939",
            textAlign: "left",
            padding: "3%",
            fontFamily: "Roca",
            fontStyle: "normal",
            fontWeight: 700,
            fontSize: "4vw",
            margin:0,
          }}
        >
          O que são <br />Células?
        </h1>

        {/* Versiculo */}
        <div style={{ 
            display: "flex",
            flexDirection: "row",
            padding: "0 5% 0 5%",
            color: "#393939",
            gap: "2vw", 
            textAlign: "left",
            fontSize: "1.5vw",
            }}
        >
            <p>
          <i>"Todos os dias, unidos, se reuniam no pátio do Templo. E nas suas casas partiam o pão e participavam das refeições com alegria 
          e humildade. Louvavam a Deus por tudo e eram estimados por todos. E cada dia o Senhor juntava ao grupo as pessoas que iam sendo 
          salvas.”</i> <br />
            Atos 2:46-47  <br /><br /><br />
            Células são reuniões entre pessoas que já conhecem Jesus e quem ainda é iniciantes na fé. <br />
            Por meio das células, as pessoas se tonam mais parecidas com Jesus, estudam a Bíblia e oram umas pelas outras. 
            Um grupo como esse tem o potencial de apresentar a simplicidade do Evangelho às pessoas e é um espaço de profunda 
            transformação pelo Espírito Santo. 
            </p>
            
            {/* Botão com Imagem */}
            {/* Div Principal */}
          <div  style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            position: "relative",
            width: "fit-content",
            }}>

            {/* Sombra */}
            <div
              style={{
              position: "absolute",
              bottom: "75px",
              right: "-30px",
              width: "100%",
              height: "90%",
              backgroundColor: "#8cd0db",
              zIndex: 0,
              }}
            />

            {/* Imagem */}
            <img style={{
              zIndex: 1,
            }}
            src={Celula1}
            alt="Células - Imagem 1"
            height={"480vw"}
            />

            {/* Botão */}
            <div className='botaoTestem'>
              <button className='botaoFacaParte' onClick={() => {
              const section = document.getElementById("contato");
              section?.scrollIntoView({ behavior: "smooth" });
              }}>Faça Parte</button>
            </div>

          </div>

        </div>

            
        {/* Outro texto */}
            <div style={{ 
            display: "flex",
            flexDirection: "row",
            padding: "0 5% 0 5%",
            color: "#393939",
            gap: "2vw",
            textAlign: "left",
            fontSize: "1.5vw",
            }}
        >

          <img
            src={Celula3}
            alt="Células - Imagem 1"
            height={"240vw"}  
            style={{
              boxShadow: "-30px -30px 0 #c5d662"
            }}
            />

             <p>
                <i>Os benefícios que uma célula te traz!</i> <br></br>
          Alguém que frequenta uma célula cristã traz muitos benefícios para sua vida social, pois tem encontro com pessoas,
        cria vínculos e fortalece laços com os outros membros.<br></br>
        Além disso, o participante tem espaço para o estudo da Bíblia e a oportunidade de viver e experimentar uma vida de profunda 
        intimidade com Deus, desenvolvendo sua fé de forma prática e constante.
            </p>

            </div>

            
        {/* Outro texto */}
            <div style={{ 
            display: "flex",
            flexDirection: "row",
            padding: "2% 5% 2% 5%",
            color: "#393939",
            textAlign: "left", 
            fontSize: "1.5vw",
            gap: "2vw",
            }}
        >

        
           <p>
          Quanto à vida intrapessoal, as células são ambientes de acolhimento e descoberta, onde cada pessoa tem a oportunidade de 
          servir e desenvolver seus talentos em um espaço seguro e encorajador.<br></br>
          Por isso, a célula se torna um lugar de apoio mútuo, onde todos podem compartilhar suas experiências, crescer espiritualmente 
          e encontrar suporte na caminhada cristã com a ajuda dos demais participantes.
            </p>


             {/* Botão com Imagem */}
           <div style={{
            display: "flex",
            flexDirection:"column",
          }}>
              <img
            src={Celula2}
            alt="Células - Imagem 1"
            height={"330vw"} 
             style={{
              boxShadow: "30px 36px  #8cd0db"
            }} 
            ></img>
            <div className='botaoTestem'>
              <button className='botaoFacaParte' onClick={() => {
              const section = document.getElementById("contato");
              section?.scrollIntoView({ behavior: "smooth" });
              }}>Veja alguns testemunhos</button>
            </div>
          </div>
           
          
            </div>
        </div>
      </div>
   
  );
}

