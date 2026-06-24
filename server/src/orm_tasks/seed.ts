import {prisma} from "../db.js"

/*
await prisma.user.createMany({
  data: [
    { name: "Stanislav Trendafilov", email: "sslav2005@gmail.com" },
    { name: "Ivan Petrov", email: "ivan.petrov@gmail.com" },
    { name: "Maria Georgieva", email: "maria.georgieva@gmail.com" },
    { name: "Georgi Dimitrov", email: "georgi.dimitrov@gmail.com" },
    { name: "Elena Todorova", email: "elena.todorova@gmail.com" },
    { name: "Nikolay Ivanov", email: "nikolay.ivanov@gmail.com" },
    { name: "Petra Stoyanova", email: "petra.stoyanova@gmail.com" },
    { name: "Dimitar Kolev", email: "dimitar.kolev@gmail.com" },
    { name: "Silvia Markova", email: "silvia.markova@gmail.com" },
    { name: "Alexander Boev", email: "alexander.boev@gmail.com" },
    { name: "Katerina Vaseva", email: "katerina.vaseva@gmail.com" },
    { name: "Hristo Angelov", email: "hristo.angelov@gmail.com" },
    { name: "Yana Metodieva", email: "yana.metodieva@gmail.com" },
    { name: "Teodor Rusev", email: "teodor.rusev@gmail.com" },
    { name: "Desislava Hristova", email: "desislava.hristova@gmail.com" },
  ],
  skipDuplicates: true,
});

await prisma.book.createMany({
  data: [
    { userId: 1, author: "Ivan Vazov", title: "Pod Igoto" },
    { userId: 2, author: "Hristo Botev", title: "Maica si" },
    { userId: 3, author: "Aleko Konstantinov", title: "Bay Ganyo" },
    { userId: 4, author: "Elin Pelin", title: "Geratsite" },
    { userId: 5, author: "Yordan Yovkov", title: "Staroplaninski legendi" },
    { userId: 6, author: "Pencho Slaveykov", title: "Karvava pesen" },
    { userId: 7, author: "Dimcho Debelyanov", title: "Da se zavurna pak" },
    { userId: 8, author: "Ivan Vazov", title: "Nemili Nedragi" },
    { userId: 9, author: "Hristo Smirnenski", title: "Zimni vecher" },
    { userId: 10, author: "Georgi Karaslavov", title: "Tatkovci" },
    { userId: 11, author: "Emilian Stanev", title: "Ivar i Ana" },
    { userId: 12, author: "Dimitar Dimov", title: "Tiutiun" },
    { userId: 13, author: "Pavel Vezhinov", title: "Noshtni ptici" },
    { userId: 14, author: "Bogomil Rainov", title: "Cherniyat lebед" },
    { userId: 15, author: "Lyudmil Staikov", title: "Legendata za Sibin" },
    { author: "Ivan Vazov", title: "Izpod Yarmoto" },
    { author: "Hristo Botev", title: "Hadji Dimitar" },
    { author: "Aleko Konstantinov", title: "Do Chicago i nazad" },
    { author: "Elin Pelin", title: "Chichovtsi" },
    { author: "Yordan Yovkov", title: "Zhnetstite" },
    { author: "Pencho Slaveykov", title: "Son za schastie" },
    { author: "Dimcho Debelyanov", title: "Probuda" },
    { author: "Ivan Vazov", title: "Svetoslav Terter" },
    { author: "Hristo Smirnenski", title: "Septembri" },
    { author: "Georgi Karaslavov", title: "Obiknoveni hora" },
    { userId: 11, author: "Emilian Stanev", title: "Kradecot na praskovi" },
    { userId: 12, author: "Dimitar Dimov", title: "Oficeri" },
    { userId: 13, author: "Pavel Vezhinov", title: "Barrierata" },
    { userId: 14, author: "Bogomil Rainov", title: "Inspektorat" },
    { userId: 15, author: "Lyudmil Staikov", title: "Vreme razdelno" },
  ],
  skipDuplicates: true,
});

await prisma.genre.createMany({
  data: [
    { name: "Fiction" },
    { name: "Non-Fiction" },
    { name: "Fantasy" },
    { name: "Mystery" },
    { name: "Romance" },
    { name: "Horror" },
    { name: "Biography" },
    { name: "Autobiography" },
    { name: "Poetry" },
    { name: "Drama" },
    { name: "Crime" },
    { name: "Humor" },
    { name: "Philosophy" },
    { name: "Psychology" },
    { name: "Science" },
    { name: "Travel" },
    { name: "Cooking" },
    { name: "Art" },
    { name: "Technology" },
    { name: "Business" },
    { name: "Economics" },
    { name: "Education" },
    { name: "Classic Literature" },
  ],
  skipDuplicates: true,
});

await prisma.bookGenre.createMany({
  data: [
    { bookId: 1, genreId: 9 },
    { bookId: 2, genreId: 8 },
    { bookId: 3, genreId: 11 },
    { bookId: 4, genreId: 10 },
    { bookId: 5, genreId: 1 },
    { bookId: 6, genreId: 8 },
    { bookId: 7, genreId: 8 },
    { bookId: 8, genreId: 9 },
    { bookId: 9, genreId: 8 },
    { bookId: 10, genreId: 1 },
    { bookId: 11, genreId: 5 },
    { bookId: 12, genreId: 9 },
    { bookId: 13, genreId: 4 },
    { bookId: 14, genreId: 6 },
    { bookId: 15, genreId: 9 },
    { bookId: 16, genreId: 1 },
    { bookId: 17, genreId: 8 },
    { bookId: 18, genreId: 15 },
    { bookId: 19, genreId: 11 },
    { bookId: 20, genreId: 9 },
    //some books with two genres
    { bookId: 21, genreId: 8 },
    { bookId: 21, genreId: 5 },
    { bookId: 22, genreId: 8 },
    { bookId: 22, genreId: 10 },
    { bookId: 23, genreId: 9 },
    { bookId: 23, genreId: 10 },
    { bookId: 24, genreId: 8 },
    { bookId: 24, genreId: 10 },
    { bookId: 25, genreId: 1 },
    { bookId: 25, genreId: 10 },
    { bookId: 26, genreId: 1 },
    { bookId: 26, genreId: 5 },
    { bookId: 27, genreId: 1 },
    { bookId: 27, genreId: 9 },
    { bookId: 28, genreId: 3 },
    { bookId: 28, genreId: 1 },
    { bookId: 29, genreId: 4 },
    { bookId: 29, genreId: 6 },
    { bookId: 30, genreId: 9 },
    { bookId: 30, genreId: 10 },
  ],
  skipDuplicates: true,
});

await prisma.comment.createMany({
    data: [
        { bookId: 1, userId: 3,  text: 'An incredible book, reads like a breath of fresh air!' },
        { bookId: 1, userId: 7,  text: 'A classic that everyone must read.' },
        { bookId: 1, userId: 12, text: 'Very powerful description of the era.' },

        { bookId: 3, userId: 1,  text: 'Laughed until I cried, Bay Ganyo is an immortal character.' },
        { bookId: 3, userId: 9,  text: 'Satire that is just as relevant today.' },

        { bookId: 12, userId: 2,  text: 'One of the best Bulgarian novels ever written.' },
        { bookId: 12, userId: 5,  text: 'Deep and heavy, but absolutely essential reading.' },
        { bookId: 12, userId: 8,  text: 'Dimov is a genius.' },
        { bookId: 12, userId: 14, text: 'I have read it twice, each time I discover something new.' },

        { bookId: 26, userId: 4,  text: 'Romantic and sad at the same time.' },
        { bookId: 26, userId: 11, text: 'Emilian Stanev writes like a god.' },

        { bookId: 30, userId: 6,  text: 'A devastating story that cannot be forgotten.' },
        { bookId: 30, userId: 10, text: 'Read it in one sitting.' },
        { bookId: 30, userId: 15, text: 'The most powerful Bulgarian book about this era.' },

        { bookId: 13, userId: 3,  text: 'The mystery keeps you hooked until the last page.' },

        { bookId: 18, userId: 7,  text: 'Funny and clever at the same time.' },
        { bookId: 18, userId: 13, text: 'Aleko is a perfect observer of people.' },

        { bookId: 17, userId: 2,  text: 'These verses give you goosebumps.' },

        { bookId: 11, userId: 9,  text: 'A sad love story, very well written.' },
        { bookId: 11, userId: 14, text: 'Stanev knows how to touch the soul.' },

        { bookId: 14, userId: 5,  text: 'A detective story of the highest caliber.' },

        { bookId: 28, userId: 1,  text: 'Vezhinov is an underrated author.' },
        { bookId: 28, userId: 6,  text: 'His sci-fi is unlike anything else out there.' },
    ],
    skipDuplicates: true,
});
*/

await prisma.$disconnect();
