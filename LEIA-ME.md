# Site we4b

Site em HTML, CSS e JavaScript puros. Não precisa instalar nem compilar nada.

- **Ver no computador:** nesta pasta, rode `python3 -m http.server 8080` e abra http://localhost:8080
- **Mudar textos:** `index.html`
- **Mudar cores:** primeiras linhas de `css/site.css`
- **Ativar o formulário de contato:** em https://web3forms.com, crie uma chave com o e-mail que vai receber as mensagens e cole em `CHAVE`, no início de `js/site.js`. O endereço não aparece no site. Sem a chave, o formulário mostra um aviso de erro
- **Mudar o telefone:** aparece em `index.html` e no aviso de erro do formulário, em `js/site.js`
- **Logos originais:** em `img/`. O site usa uma versão em vetor, dentro dos HTML

Antes de publicar em we4b.com.br, apague a linha `noindex` de `index.html`. Ela impede o Google de listar esta versão de teste.
