async function getData() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', { cache: "no-store" });

    if (!res.ok) {
        throw new Error('Failed to fetch data.')
    }

    return res.json();
}

export default async function Page() {
    const data = await getData();

    return <main>
        <h1>Danh sách bài viết</h1>
        <ul>
            {data.map((post) => (
                <li key={post.id}>{post.title}</li>
            ))}
        </ul>
    </main>
}