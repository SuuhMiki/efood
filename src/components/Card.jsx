import styled from 'styled-components'

const Box = styled.article`
  background: white;
  border: 1px solid #f0d3cb;
  border-radius: 12px;
  overflow:hidden;
  box-shadow: 0 10px 18px rgba(0,0,0,.06);
  display:flex; flex-direction:column;

  img{ width:100%; height:170px; object-fit:cover; }
  .content{ padding:12px 14px 16px; display:flex; flex-direction:column; gap:10px; }
  h3{ font-size:18px; }
  p{ font-size:14px; opacity:.9; }
  button{ align-self:flex-start; border:none; background:var(--primary); color:white; padding:8px 12px; border-radius:8px; font-weight:700; }
`

export default function Card({image, title, children, actionText, onAction}){
  return (
    <Box>
      {image && <img src={image} alt={title} />}
      <div className="content">
        <h3>{title}</h3>
        <p>{children}</p>
        {actionText && <button onClick={onAction}>{actionText}</button>}
      </div>
    </Box>
  )
}
