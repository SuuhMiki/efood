import React from 'react'
import styled from 'styled-components'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Card from '../components/Card'
import { Link } from 'react-router-dom'
import { restaurantes } from '../data/mock'

const Hero = styled.section`
  background: url('/src/assets/hero-pattern.png'), var(--card);
  padding: 48px 16px;
  text-align: center;
  border-bottom: 2px solid var(--primary);
  h1 {
    color: #b45858;
    font-size: 20px;
  }
  p {
    margin-top: 10px;
    font-weight: 800;
    color: #b45858;
  }
`

const Grid = styled.div`
  max-width: 1024px;
  margin: 24px auto;
  padding: 0 16px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 18px;
`

export default function Home() {
  return (
    <>
      <Header />
      <Hero>
        <h1>Viva experiências gastronômicas no conforto da sua casa</h1>
        <p>Escolha um restaurante</p>
      </Hero>
      <Grid>
        {restaurantes.map((r) => (
          <Card key={r.id} image={r.capa} title={r.nome}>
            {r.descricao}
            <div style={{ marginTop: 8 }}>
              <Link
                to={`/restaurante/${r.id}`}
                style={{
                  fontWeight: 800,
                  color: 'var(--primary)',
                  textDecoration: 'none',
                  background: '#fff',
                  border: '1px solid var(--primary)',
                  borderRadius: 8,
                  padding: '6px 12px',
                  display: 'inline-block'
                }}
              >
                Ver cardápio
              </Link>
            </div>
          </Card>
        ))}
      </Grid>
      <Footer />
    </>
  )
}
