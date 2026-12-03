/* ============================================================
   CARDÁPIO VIRADA PRAIA 26/27  —  ÚNICO LUGAR PARA EDITAR PREÇOS
   Todos os nomes, descrições e preços da página saem daqui.
   Formato de cada item: { nome, preco, desc (opcional) }
   ============================================================ */

window.INFO = {
  // Preencha para aparecer no rodapé. Deixe '' para ocultar.
  logoPraiaClube: '',        // ex.: 'img/praia-clube.png' (coloque o arquivo na pasta img)
  dataLocal: '',             // ex.: '31/12 · Praia Hall, Uberlândia'
  instagram: ''              // ex.: '@praiaclube'
};

window.CARDAPIO = [
  { id: 'vila-fit', nome: 'Vila Fit', itens: [
    { nome: 'Box com mini pizza', preco: 'R$ 22,00' },
    { nome: 'Box com bobó de camarão e arroz', preco: 'R$ 40,00' },
    { nome: 'Box com bowl de salada tropical', preco: 'R$ 25,00' },
    { nome: 'Risoto de carne seca com cabotiá', preco: 'R$ 35,00' },
    { nome: 'Batata rústica com costela desfiada', preco: 'R$ 50,00' }
  ] },
  { id: 'food-hall', nome: 'Food Hall', itens: [
    { nome: 'Pastel', preco: 'R$ 40,00' },
    { nome: 'Peixe à Goujon', preco: 'R$ 50,00' },
    { nome: 'Tábua de frios', preco: 'R$ 60,00' },
    { nome: 'Arroz com bacalhau', preco: 'R$ 90,00' },
    { nome: 'Nhoque com ragu de bovino', preco: 'R$ 70,00' },
    { nome: 'Castanhas', preco: 'R$ 70,00' }
  ] },
  { id: 'copacabana', nome: 'Restaurante Copacabana', itens: [
    { nome: 'Filé mignon ao molho madeira e arroz com alho', preco: 'R$ 60,00' },
    { nome: 'Rondelli presunto e queijo ao molho branco', preco: 'R$ 45,00' },
    { nome: 'Salpicão com tender', preco: 'R$ 45,00' },
    { nome: 'Leitoa assada com farofa de bacon', preco: 'R$ 60,00' }
  ] },
  { id: 'supper-sushi', nome: 'Supper Sushi', itens: [
    { nome: 'Barca sushi', preco: 'R$ 110,00', desc: '35 peças' },
    { nome: 'Uramaki Filadélfia', preco: 'R$ 32,00', desc: '10 peças' },
    { nome: 'Uramaki salmão grelhado', preco: 'R$ 32,00', desc: '10 peças' },
    { nome: 'Hossomaki Filadélfia', preco: 'R$ 30,00', desc: '10 peças' },
    { nome: 'Hossomaki salmão grelhado', preco: 'R$ 30,00', desc: '10 peças' },
    { nome: 'Hot Roll', preco: 'R$ 35,00', desc: '10 peças' },
    { nome: 'Temaki', preco: 'R$ 35,00' }
  ] },
  { id: 'drinks', nome: 'Drinks', itens: [
    { nome: 'Pink Gin Lemonade', preco: 'R$ 29,00', desc: 'Gin, purê de morangos e espuma cítrica de limão siciliano' },
    { nome: 'Moscow Mule', preco: 'R$ 29,00', desc: 'Vodka, mix de gengibre, toque de limão e espuma cítrica de limão siciliano' },
    { nome: 'Floradora', preco: 'R$ 29,00', desc: 'Gin, purê de amoras, gengibre, limão e água com gás' },
    { nome: 'Amorá', preco: 'R$ 29,00', desc: 'Vodka, purê de amoras, limão taiti e água com gás' },
    { nome: 'Gin & Tônica', preco: 'R$ 29,00', desc: 'Gin, água tônica e limão taiti espremido' },
    { nome: 'Punch', preco: 'R$ 29,00', desc: 'Gin, limão siciliano, melado e limão taiti' },
    { nome: 'Marajá', preco: 'R$ 29,00', desc: 'Gin, redução artesanal de maracujá, limão taiti, água com gás e espuma' },
    { nome: 'Whisky Sour', preco: 'R$ 29,00', desc: 'Whisky Labodega, redução de limão siciliano, melado e espuma' },
    { nome: 'Aperol Spritz', preco: 'R$ 29,00', desc: 'Aperol, espumante brut e água com gás' },
    { nome: 'Negroni', preco: 'R$ 29,00', desc: 'Gin, campari e vermouth rosso' },
    { nome: 'Dose Red Label', preco: 'R$ 29,00', desc: '100 ml' },
    { nome: 'Dose Campari', preco: 'R$ 29,00', desc: '150 ml' },
    { nome: 'Caipirinhas', preco: 'R$ 25,00', desc: 'Cachaça, limão, açúcar e gelo! Também em amora, morango, maracujá, gengibre e siciliano.' }
  ] },
  { id: 'sem-alcool', nome: 'Sem Álcool', itens: [
    { nome: 'Água de coco', preco: 'R$ 10,00' },
    { nome: 'Água mineral c/ gás', preco: 'R$ 5,00' },
    { nome: 'Água mineral s/ gás', preco: 'R$ 5,00' },
    { nome: 'Refrigerante lata', preco: 'R$ 8,00' },
    { nome: 'Suco lata', preco: 'R$ 10,00' },
    { nome: 'Energético', preco: 'R$ 17,00' }
  ] },
  { id: 'cervejas', nome: 'Cervejas', itens: [
    { nome: 'Amstel lata', preco: 'R$ 9,00' },
    { nome: 'Brahma lata', preco: 'R$ 9,00' },
    { nome: 'Heineken lata', preco: 'R$ 12,00' },
    { nome: 'Heineken Zero Álcool lata', preco: 'R$ 12,00' },
    { nome: 'Stella Pure Gold lata', preco: 'R$ 12,00' }
  ] },
  { id: 'vinhos', nome: 'Vinhos', itens: [
    { nome: 'Taça vinho tinto', preco: 'R$ 25,00' },
    { nome: 'Vinho frisante lata', preco: 'R$ 20,00' }
  ] }
];
