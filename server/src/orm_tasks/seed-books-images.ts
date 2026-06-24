import { prisma } from "../db.js";

const bookImages: Record<string, string> = {
  "Pod Igoto":
    "https://hermesbooks.bg/media/catalog/product/p/o/pod-igoto-hrm_20200901160342.jpg",
  "Maica si": "https://erove.eu/media/7/391.jpg",
  "Bay Ganyo":
    "https://bookshop.bg/backend_images_core/products/thumb-400/18601-18700/181892-b.jpg",
  Geratsite:
    "https://covers.storytel.com/jpg-640/9789178752133.034f3b5f-abc6-45fd-a1d1-4b98f061e6aa?optimize=high&excl=-,bg",
  "Staroplaninski legendi":
    "https://www.ciela.com/media/catalog/product/cache/9a7ceae8a5abbd0253425b80f9ef99a5/7/3/73984.jpeg",
  "Karvava pesen":
    "https://www.evtiniknigi.com/photos/234/p8rm81eqflj0mkyy306m1wcy8bqltb.jpg",
  "Da se zavurna pak":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiaLp05cy4GTzDixVsQhLkf33Q8SFgXgvLLA&s",
  "Nemili Nedragi":
    "https://www.soft-press.com/uploads/products/book1712/Nemili_Nedragi.jpg",
  "Zimni vecher":
    "https://knizhen-pazar.net/books/446/44690/4469011.jpg?size=40552",
  Tatkovci: "https://knizhen-pazar.net/books/459/45931/4593191.jpg?size=26748",
  "Ivar i Ana":
    "https://static.dir.bg/uploads/images/2022/03/02/2317864/768x.jpg?_=1646248774",
  Tiutiun:
    "https://cdn.ozone.bg/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/t/j/1940371da707cb6bf1a3b777c9b3f9f1/tyutyun-komplekt---1-i-2-tom-30.jpg",
  "Noshtni ptici":
    "https://assets2.chitanka.info/thumb/book-cover/27/10175.max.jpg",
  "Cherniyat lebед":
    "https://assets2.chitanka.info/thumb/book-cover/0f/3882.max.jpg",
  "Legendata za Sibin":
    "https://covers.storytel.com/jpg-640/9789178659104.eded6fe1-dbd5-48c3-8e40-f8c9496e3dac?optimize=high&excl=-,bg&quality=70&width=600",
  "Izpod Yarmoto": "https://www.book.store.bg/lrgimg/51115/pod-igoto.jpg",
  "Hadji Dimitar":
    "https://www.ciela.com/media/catalog/product/cache/9a7ceae8a5abbd0253425b80f9ef99a5/_/-/_-_-_9786192600679_-_-_ciela.jpg",
  "Do Chicago i nazad":
    "https://cdn.ozone.bg/media/catalog/product/cache/1/image/400x498/a4e40ebdc3e371adff845072e1c73f37/d/o/41a2784c568d1d46ea7b3bdb1796afe3/do-chikago-i-nazad-helikon-30.jpg",
  Chichovtsi: "https://assets2.chitanka.info/thumb/book-cover/01/394.max.jpg",
  Zhnetstite:
    "https://knigizateb.com/14065-thickbox_default/%D0%BF%D0%BE-%D0%B6%D0%B8%D1%86%D0%B0%D1%82%D0%B0-%D1%80%D0%B0%D0%B7%D0%BA%D0%B0%D0%B7%D0%B8.jpg",
  "Son za schastie":
    "https://www.ciela.com/media/catalog/product/cache/9a7ceae8a5abbd0253425b80f9ef99a5/s/y/syn-za-shtastie-pencho-slaveikov-zaharii-stiyanov.jpg",
  Probuda: "https://knizhen-pazar.net/books/469/46967/4696746.jpg?size=50148",
  "Svetoslav Terter":
    "https://storage.googleapis.com/media365-live.appspot.com/b4f85bf3-c5ba-4c52-a2f6-452b1b157b8d/44f221ff-c6ee-4276-b5e5-318310a2fa45/7d5942aa-679c-4a32-95c9-35adc91a9b8e.jpeg",
  Septembri:
    "https://alba-books.com/image/cache/data/avtografi/SEPTEMWRIRIR-589x800-product_popup.jpg",
  "Obiknoveni hora":
    "https://ortograph.com/uploads/images/38728/00474111-2a5c-4401-b641-b6291774b36d",
  "Kradecot na praskovi":
    "https://cdn.ozone.bg/media/catalog/product/k/r/kradetsat-na-praskovi_1.jpg",
  Oficeri: "https://www.book.store.bg/lrgimg/113926/osydeni-dushi.jpg",
  Barrierata:
    "https://www.ciela.com/media/catalog/product/cache/9a7ceae8a5abbd0253425b80f9ef99a5/b/a/barierata.jpg",
  Inspektorat:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc_wW2VEGULFdap1o-eGa59jSzEZoZ-Ai0Ng&s",
  "Vreme razdelno": "https://www.book.store.bg/lrgimg/38092/vreme-razdelno.jpg",
  "War and peace":
    "https://m.media-amazon.com/images/I/81W6BFaJJWL._AC_UF1000,1000_QL80_.jpg",
};

async function main() {
  for (const [title, image] of Object.entries(bookImages)) {
    await prisma.book.updateMany({
      where: { title },
      data: { image },
    });
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
