# Pixel da Meta no GTM (GTM-TT98GKVT)

O site já instala o GTM na página de vendas (`/`) e no upsell (`/ips`), com o Consent Mode
iniciando tudo como **negado**. Quando o visitante aceita os cookies (ou já tinha aceitado antes),
o site envia ao GTM o evento **`garniplay_consent_granted`**, uma única vez por carregamento.
O Pixel deve disparar **só** nesse evento. Se o visitante recusar, o evento não acontece e o pixel não carrega.

## 1. Conferir o contêiner antes de começar
Em **Tags**, verifique se já existe alguma tag da Meta/Facebook (inclusive com o pixel antigo
`792067032993508`). Se existir, **não apague**: avise o cliente antes.

## 2. Acionador
**Acionadores → Novo → Evento personalizado**
- Nome do evento: `garniplay_consent_granted`
- Este acionador é disparado em: **Todos os eventos personalizados**
- Nome do acionador: `Consentimento de cookies aceito`

## 3. Tag
**Tags → Nova → HTML personalizado**
- Nome: `Meta Pixel - PageView (1827911844779562)`
- HTML:

```html
<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1827911844779562');
fbq('track', 'PageView');
</script>
```

- **Configurações avançadas → Opções de disparo da tag:** `Uma vez por página`
- **Acionamento:** `Consentimento de cookies aceito`

Não criar tags de `Purchase` nem `InitiateCheckout`: a Hotmart já envia esses eventos.

## 4. Testar e publicar
1. **Visualizar** (Tag Assistant) com `https://garniplay.fernandagarnizet.com.br/`.
2. Recusar os cookies → a tag **não** dispara. Usar "Preferências de cookies" no rodapé e aceitar → dispara **uma vez**.
3. Repetir em `/ips`.
4. Conferir no **Gerenciador de Eventos da Meta → Testar eventos** que chega só 1 PageView por carregamento.
5. **Enviar → Publicar.**
