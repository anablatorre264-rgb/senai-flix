import styled from 'styled-components'
import filme from '../../imagens/filme.png'
const lancamentos = [
{ nome: 'Como eu era antes de você', id: 1, src: filme },
{ nome: 'You', id: 2, src: filme },
{ nome: 'As Branquelas', id: 3, src: filme },
{ nome: 'Teen Wolf', id: 4, src: filme },
{ nome: 'O Diabo Veste Prada', id: 5, src: filme },
{ nome: 'A Empregada', id: 6, src: filme }
]
const LancamentosContainer = styled.section`
background-color: #ffde21;
padding: 50px 0;
text-align: center;
`
const Titulo = styled.h2`
color: #2d16db;
font-size: 32px;
`
const Filmes = styled.div`
display: flex;
justify-content: center;
gap: 30px;
flex-wrap: wrap;
`
const FilmeCard = styled.div`
background-color: #148114;
color: #eae317;
width: 180px;
padding: 20px;

border-radius: 10px;
`
const Capa = styled.img`
width: 100px;
`
function UltimosLancamentos() {
return (
<LancamentosContainer>
<Titulo>Últimos Lançamentos</Titulo>
<Filmes>
{lancamentos.map(filme => (
<FilmeCard>
<Capa src={filme.src} alt={filme.nome} />
<p>{filme.nome}</p>
</FilmeCard>
))}
</Filmes>
</LancamentosContainer>
)
}
export default UltimosLancamentos