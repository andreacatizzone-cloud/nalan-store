# NALAN Store — E-commerce Toner Originali

E-commerce professionale per la vendita di toner HP e Brother originali.  
Costruito con **Next.js 14**, **TypeScript**, **Tailwind CSS**, deploy su **Netlify**.

---

## 🚀 Setup locale (primo avvio)

### Prerequisiti
- Node.js 18+ ([scarica qui](https://nodejs.org))
- Un account [Stripe](https://stripe.com) (per i pagamenti)
- Un account [Netlify](https://netlify.com) (per il deploy)

### 1. Clona il repository
```bash
git clone https://github.com/TUO-USERNAME/nalan-store.git
cd nalan-store
```

### 2. Installa le dipendenze
```bash
npm install
```

### 3. Configura le variabili d'ambiente
```bash
cp .env.example .env.local
```
Apri `.env.local` e inserisci le tue chiavi:
- **STRIPE_SECRET_KEY** → Dashboard Stripe → API Keys → Secret key
- **NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY** → Dashboard Stripe → API Keys → Publishable key
- **NEXT_PUBLIC_URL** → `http://localhost:3000` in dev, il tuo dominio in produzione

### 4. Avvia il server di sviluppo
```bash
npm run dev
```
Apri [http://localhost:3000](http://localhost:3000) nel browser.

---

## 📁 Struttura del progetto

```
nalan-store/
├── app/                    # App Router Next.js 14
│   ├── page.tsx            # Homepage
│   ├── layout.tsx          # Layout globale
│   ├── globals.css         # CSS globale + design system
│   ├── prodotti/
│   │   ├── page.tsx        # Catalogo con filtri
│   │   └── [slug]/page.tsx # Scheda prodotto
│   ├── carrello/page.tsx   # Pagina carrello
│   ├── checkout/
│   │   ├── page.tsx        # Form checkout
│   │   └── success/page.tsx # Conferma ordine
│   ├── b2b/page.tsx        # Landing B2B
│   └── api/
│       └── checkout/route.ts # API Stripe
├── components/             # Componenti React
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── CartSidebar.tsx
│   ├── ProductCard.tsx
│   ├── PrinterSearch.tsx
│   └── AddToCartButton.tsx
├── context/
│   └── CartContext.tsx     # Stato carrello globale
├── data/
│   └── products.ts         # Catalogo prodotti (28 SKU)
├── types/
│   └── index.ts            # TypeScript types
├── netlify.toml            # Config deploy Netlify
└── .env.example            # Template variabili d'ambiente
```

---

## 🌐 Deploy su Netlify (passo dopo passo)

### Primo deploy

1. **Crea repository GitHub**
   ```bash
   git init
   git add .
   git commit -m "feat: initial nalan store"
   git branch -M main
   git remote add origin https://github.com/TUO-USERNAME/nalan-store.git
   git push -u origin main
   ```

2. **Collega Netlify a GitHub**
   - Vai su [netlify.com](https://netlify.com) → "Add new site" → "Import from Git"
   - Seleziona il repository `nalan-store`
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Installa il plugin `@netlify/plugin-nextjs` (già configurato in `netlify.toml`)

3. **Aggiungi le variabili d'ambiente su Netlify**
   - Site Settings → Environment Variables
   - Aggiungi tutte le variabili da `.env.example` con i valori reali
   - Cambia `NEXT_PUBLIC_URL` con il tuo dominio Netlify (es. `https://nalan-store.netlify.app`)

4. **Deploy automatico**  
   Da questo momento, ogni `git push` su `main` triggera un deploy automatico.

---

## 🔄 Aggiornare il catalogo prodotti

Il catalogo si trova in `data/products.ts`. Per aggiungere un prodotto:

```typescript
{
  id: 'nuovo-prodotto',
  slug: 'hp-59x-cf259x-toner-nero',        // URL della scheda prodotto
  name: 'HP 59X CF259X',
  brand: 'HP',
  series: '59',
  modelCode: 'CF259X',
  color: 'nero',                            // nero | ciano | magenta | giallo | tamburo
  capacity: 'xl',                           // standard | xl | xxl
  pages: 10000,
  price: 178.00,
  asin: 'B07S57XLCG',                       // ASIN Amazon (per riferimento)
  inStock: true,
  stockQty: 50,
  compatiblePrinters: ['HP LaserJet M404', 'HP LaserJet M406'],
  description: 'Descrizione del prodotto...',
  badge: 'Best Seller',                     // opzionale
},
```

Salva il file → Netlify fa deploy automatico in ~2 minuti.

---

## 💳 Configurare Stripe

### Test (sviluppo locale)
Usa le chiavi `sk_test_...` e `pk_test_...` dal dashboard Stripe.

Carte di test:
- ✅ Successo: `4242 4242 4242 4242`
- ❌ Rifiutata: `4000 0000 0000 0002`
- 🔐 3D Secure: `4000 0027 6000 3184`

### Produzione (go-live)
1. Attiva il tuo account Stripe (verifica identità)
2. Sostituisci le chiavi `test` con quelle `live` nelle env di Netlify
3. Configura il webhook: Stripe Dashboard → Webhooks → Add endpoint
   - URL: `https://tuodominio.it/api/webhook`
   - Events: `checkout.session.completed`

---

## 📧 Configurare le email ordini (Resend)

1. Crea account gratuito su [resend.com](https://resend.com)
2. Verifica il tuo dominio email
3. Aggiungi `RESEND_API_KEY` nelle variabili d'ambiente

---

## 🔧 Comandi utili

```bash
npm run dev          # Avvia server sviluppo
npm run build        # Build produzione
npm run start        # Avvia server produzione locale
npm run lint         # Controlla errori ESLint
```

---

## 📞 Supporto

Progetto creato per **Nalan SRL**.  
Per modifiche al sito, aggiornamenti catalogo o nuove funzionalità — 
basta modificare i file e fare `git push`.
