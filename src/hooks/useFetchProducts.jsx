import { useState, useEffect } from "react";

const ALTTEXT = [
  "Navy blue foldover backpack with a small gold logo patch on the front",
  "Gray henley T-shirt with black three-quarter raglan sleeves and a button placket",
  "Tan zip-up jacket with a stand collar",
  "Blue long-sleeve V-neck shirt",
  "Silver woven chain bracelet with dragon-head ends",
  "Silver-toned thin band ring set with a row of small stones",
  "Silver halo engagement ring with a large cushion-cut stone and a double band",
  "Pair of rose gold flared tunnel ear plugs",
  "Black portable external hard drive",
  "Black SanDisk SSD PLUS solid state drive with red logo",
  "Black Silicon Power 2.5-inch SSD with teal geometric design",
  "Black portable gaming hard drive with a blue edge",
  "Computer monitor displaying a waterfall and mountain landscape",
  "Samsung curved ultrawide gaming monitor on a stand",
  "Purple women's hooded winter jacket with a zip front",
  "Black faux leather moto jacket with a hood",
  "Navy blue women's raincoat with a striped lining, worn open",
  "White loose-fit short sleeve women's top",
  "Red short sleeve women's V-neck shirt",
  "Purple women's T-shirt with a 'be kind' print, shown with white sneakers and denim",
];

export default function useFetchProducts() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("server error");
        }
        const productsData = await response.json();

        setProducts(
          productsData.map((product) => {
            return {
              ...product,
              quantity: 0,
              altText: ALTTEXT[product.id - 1],
            };
          }),
        );
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { products, setProducts, error, loading };
}
