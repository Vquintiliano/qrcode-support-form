# 📱 QR Code Support Form

Site responsivo para leitura de QR Code e registro de chamados de suporte técnico.

## ✨ Funcionalidades

✅ **Leitura de QR Code** - Captura de câmera em tempo real
✅ **Formulário Responsivo** - Interface amigável e intuitiva
✅ **Registro de Informações**:
  - Nome completo do usuário
  - Nome da máquina
  - Descrição do problema
  - Email (opcional)
  - Telefone (opcional)

✅ **Armazenamento Local** - Dados salvos no localStorage do navegador
✅ **Design Moderno** - Interface colorida com animações suaves
✅ **Mobile-First** - Totalmente responsivo para dispositivos móveis

## 🚀 Como Usar

1. **Abra o site** em seu navegador (ou hospede em um servidor)
2. **Clique em "Iniciar Câmera"** para começar a ler QR Codes
3. **Aponte para o QR Code** que deseja ler
4. **O formulário será carregado automaticamente**
5. **Preencha os dados solicitados**
6. **Clique em "Enviar Registro"**

### Alternativa - Entrada Manual
Se preferir, você pode colar manualmente o link do QR Code no campo "Cole o link do QR Code aqui..." e clicar em "Verificar".

## 📁 Estrutura de Arquivos

```
qrcode-support-form/
├── index.html      # Arquivo HTML principal
├── styles.css      # Estilos CSS
├── script.js       # Lógica JavaScript
└── README.md       # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura da página
- **CSS3** - Estilização responsiva
- **JavaScript** - Lógica de funcionamento
- **jsQR** - Biblioteca para leitura de QR Codes
- **localStorage** - Armazenamento de dados local

## 📊 Dados Armazenados

Os registros são salvos localmente no navegador. Para acessar os dados:

1. Abra o Developer Tools (F12)
2. Vá para a aba "Application"
3. Clique em "Local Storage"
4. Procure por "supportRecords"

## 🔧 Configurações de Servidor (Opcional)

Se deseja enviar os dados para um servidor, descomente e configure a função `sendToServer()` em `script.js`:

```javascript
async function sendToServer(data) {
    const response = await fetch('/api/support', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) {
        throw new Error('Erro ao enviar para o servidor');
    }
}
```

## 🌍 Hospedagem

Você pode hospedar este projeto em:

- **GitHub Pages** - Gratuitamente
- **Netlify** - Com CI/CD
- **Vercel** - Com deployment automático
- **Seu servidor próprio** - Com controle total

## 📝 Exemplo de Dados Registrados

```json
{
  "timestamp": "2024-01-15T10:30:45.123Z",
  "userName": "João Silva",
  "machineName": "PC-001",
  "problem": "A impressora não está funcionando",
  "email": "joao@empresa.com",
  "phone": "(11) 98765-4321",
  "qrCodeData": "https://exemplo.com/support?id=123"
}
```

## 🎨 Personalização

Você pode personalizar as cores editando as variáveis CSS em `styles.css`:

```css
:root {
    --primary-color: #3498db;        /* Azul */
    --secondary-color: #2ecc71;      /* Verde */
    --danger-color: #e74c3c;         /* Vermelho */
    --warning-color: #f39c12;        /* Laranja */
    --dark-color: #2c3e50;           /* Cinza escuro */
    --light-color: #ecf0f1;          /* Cinza claro */
}
```

## 📱 Compatibilidade

- ✅ Chrome/Chromium (Desktop e Mobile)
- ✅ Firefox
- ✅ Safari (iOS 14+)
- ✅ Edge

## ⚠️ Permissões Necessárias

O navegador solicitará permissão para:
- Acesso à câmera
- Armazenamento local de dados

## 💡 Dicas de Uso

1. Use em um ambiente bem iluminado para melhor leitura de QR Code
2. Mantenha o QR Code em um ângulo de 20-30 cm da câmera
3. Se tiver problemas com a câmera, tente recarregar a página
4. Os dados são salvos localmente e não são sincronizados entre dispositivos

## 📞 Suporte

Para reportar problemas ou sugerir melhorias, abra uma issue no repositório.

## 📄 Licença

Este projeto está disponível sob licença MIT.

---

**Desenvolvido com ❤️ para suporte técnico eficiente**