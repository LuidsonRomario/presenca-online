import { useEffect, useRef, useState } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { supabase } from './services/supabase'
import jsPDF from 'jspdf'

function App() {
  const sigRef = useRef()

  const [nome, setNome] = useState('')
  const [presencas, setPresencas] = useState([])

  async function carregarPresencas() {
    const { data } = await supabase
      .from('presencas')
      .select('*')
      .order('created_at', { ascending: false })

    setPresencas(data || [])
  }

  useEffect(() => {
    carregarPresencas()
  }, [])

  async function salvarPresenca() {
    if (!nome) {
      alert('Digite o nome')
      return
    }

    if (sigRef.current.isEmpty()) {
      alert('Faça a assinatura')
      return
    }

    const assinatura = sigRef.current
      .getCanvas()
      .toDataURL('image/png')

    const { data, error } = await supabase
  .from('presencas')
  .insert([
    {
      nome,
      assinatura,
    },
  ])

console.log(data)
console.log(error)

if (error) {
  alert(error.message)
  return
}
    

    alert('Presença salva com sucesso!')

    setNome('')
    sigRef.current.clear()

    carregarPresencas()
  }

  function limparAssinatura() {
    sigRef.current.clear()
  }

  function gerarPDF() {
    const pdf = new jsPDF()

    pdf.setFontSize(20)
    pdf.text('Lista de Presença', 20, 20)

    let y = 40

    presencas.forEach((item) => {
      pdf.setFontSize(12)
      pdf.text(`Nome: ${item.nome}`, 20, y)

      pdf.addImage(item.assinatura, 'PNG', 120, y - 10, 50, 20)

      y += 35

      if (y > 250) {
        pdf.addPage()
        y = 20
      }
    })

    pdf.save('presencas.pdf')
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Registro de Presença</h1>

        <input
          type="text"
          placeholder="Digite seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <div className="signature-box">
          <SignatureCanvas
            ref={sigRef}
            penColor="black"
            canvasProps={{
              width: 800,
              height: 250,
              className: 'signatureCanvas',
            }}
          />
        </div>

        <div style={{ marginTop: 20 }}>
          <button className="save" onClick={salvarPresenca}>
            Salvar Presença
          </button>

          <button className="clear" onClick={limparAssinatura}>
            Limpar
          </button>
        </div>

        <button className="pdf" onClick={gerarPDF}>
          Gerar PDF
        </button>

        <h2 style={{ marginTop: 30 }}>Presenças Registradas</h2>

        {presencas.map((item) => (
          <div className="presenca" key={item.id}>
            <strong>{item.nome}</strong>

            <div>
              <img
                src={item.assinatura}
                alt="assinatura"
                style={{ height: 70 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App