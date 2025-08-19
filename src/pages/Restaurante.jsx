import { useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import styled from 'styled-components'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Modal from '../components/Modal'
import CartSidebar from '../components/CartSidebar'
import { restaurantes } from '../data/mock'
import { useCart } from '../context/CartContext'

const Banner = styled.div`
  height: 180px; display:grid; align-items:end; color:white; padding:16px;
  background: center/cover no-repeat url('/src/assets/massa.jpg'), linear-gradient(180deg, rgba(0,0,0,.4), rgba(0,0,0,.4));
  position: relative;
`

const Grid = styled.div`
  max-width: 1024px; margin: 24px auto; padding: 0 16px;
  display:grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap:18px;
`

export default function Restaurante(){
  const { id } = useParams()
  const restaurante = useMemo(() => restaurantes.find(r => String(r.id) === id), [id])
  const [selected, setSelected] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const { addItem } = useCart()

  function addToCart(prato){
    addItem({ id: prato.id, name: prato.nome, price: prato.preco, image: prato.foto })
    setCartOpen(true)
  }

  if(!restaurante) return <div style={{padding:24}}>Restaurante não encontrado.</div>

  return (
    <>
      <Header />
      <Banner>
        <h2 style={{textShadow:'0 2px 6px rgba(0,0,0,.6)'}}>{restaurante.nome}</h2>
      </Banner>
      <Grid>
        {restaurante.pratos.map(p => (
          <div key={p.id} style={{background:'var(--card)', border:'1px solid #f0d3cb', padding:12, borderRadius:10}}>
            <img src={p.foto} alt={p.nome} style={{width:'100%', height:160, objectFit:'cover', borderRadius:8}}/>
            <div style={{display:'grid', gap:6, marginTop:10}}>
              <strong>{p.nome}</strong>
              <small style={{opacity:.8}}>{p.descricao}</small>
              <button style={{justifySelf:'start', background:'var(--primary)', color:'white', border:'none', padding:'8px 12px', borderRadius:8}}
                onClick={()=>setSelected(p)}>Mais detalhes</button>
            </div>
          </div>
        ))}
      </Grid>
      <Footer />

      <Modal open={!!selected} onClose={()=>setSelected(null)}>
        {selected && (
          <>
            <img src={selected.foto} width="120" height="120" style={{objectFit:'cover', borderRadius:10}}/>
            <div style={{display:'grid', gap:10}}>
              <h3>{selected.nome}</h3>
              <p style={{opacity:.85}}>{selected.descricao}</p>
              <div style={{display:'flex', gap:8}}>
                <button onClick={()=>{ addToCart(selected); setSelected(null) }} style={{background:'var(--primary)', color:'white', border:'none', padding:'10px 12px', borderRadius:8}}>Adicionar ao carrinho (R$ {selected.preco.toFixed(2)})</button>
                <button onClick={()=>setSelected(null)} style={{background:'transparent', border:'1px solid #ccc', padding:'10px 12px', borderRadius:8}}>Fechar</button>
              </div>
            </div>
          </>
        )}
      </Modal>

      {cartOpen && <CartSidebar onClose={()=>setCartOpen(false)} />}
    </>
  )
}
