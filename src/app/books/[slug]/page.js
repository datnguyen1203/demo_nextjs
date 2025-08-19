export async function generateStaticParams() {
    const books = [
        { slug: 'one-pieces' },
        { slug: 'naruto' },
        { slug: 'bleach' }
    ];

    return books.map((book) => ({
        slug: book.slug
    }))
}

export default function Book({ params }) {
    return <div>
        <h1>Bạn đang xem sách: {params.slug}</h1>
    </div>
}