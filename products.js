// Vercel Serverless Function: GET /api/products
// Pour une production stable sur Vercel, connectez une base de données gratuite (ex: Supabase / MongoDB)
let productsMock = [
  {
    "id": 1,
    "title": "Pack LUTs Pro Cinematic (Exemple Vercel)",
    "price": 29.99,
    "file": "https://images.unsplash.com/photo-1536440136628-849c177e76a1" 
  }
];

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).json(productsMock);
};